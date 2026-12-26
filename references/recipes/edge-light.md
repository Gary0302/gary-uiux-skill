# 邊緣流光

參考 Libraries.dev 的 `border-beam`（Jakub Antalik，MIT，讀原始碼）。

## 拆解（源，函式庫預設值）

| 參數 | 值 |
|---|---|
| 一圈 | `md` 1.96 s、`line` 3.1 s、`pulse` 2.3 s，都是等速 |
| 進場／退場 | 0.6 s／0.5 s 淡入淡出 |
| 亮的範圍 | 一圈裡約 30% – 95% 有光，兩頭淡出 |
| 圖層 | 1 px 亮邊＋內側柔光＋模糊 8 px 的外暈 |
| 色相 | 12 s 慢慢漂移 |

影片實測一圈約 1.9 – 2.0 s，和原始碼相符。原作的旋轉款沒有處理減少動態，留給使用的人；下面兩個版本都補上了。

## 用的時候

- 同一個畫面只有一個元件會亮，它代表「這一塊正在工作」。
- 光和底色要有對比：綠色的光放在綠色的面板上等於沒有。
- 顏色 2 – 3 個就好，彩虹漸層會直接讓人想到 AI 產品。
- 超過 10 秒要加文字說明。
- 一定要接等待閘門，否則 100 ms 的工作也會閃一道光。

## Web

用 `@property` 讓角度可以動，邊框用 `mask` 挖空。不支援 `@property` 的舊瀏覽器會看到不動的漸層邊；`mask` 簡寫裡的 `exclude` 也要較新的瀏覽器，要支援舊版 Safari 就另外加 `-webkit-mask-composite: xor`。

```css
@property --turn{syntax:"<angle>";inherits:false;initial-value:0deg}
.edge{position:relative}
.edge::after{
  content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;pointer-events:none;
  background:conic-gradient(from var(--turn),transparent 50%,color-mix(in oklab,var(--primary) 60%,transparent) 60%,var(--primary) 75%,var(--foreground) 90%,transparent);
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);
  opacity:0;transition:opacity .5s;
}
.edge[data-busy]::after{opacity:1;transition-duration:.6s;animation:turn 1.96s linear infinite}
@keyframes turn{to{--turn:360deg}}
@media (prefers-reduced-motion:reduce){.edge[data-busy]::after{animation:none;background:var(--primary)}}
```

用法：`<div class="edge" data-busy>`，做完把 `data-busy` 拿掉。

## Compose（API 31 可用，不需要 AGSL）

旋轉的是漸層的矩陣，不是元件；只重畫、不重組。柔光用八層半透明的線疊出來，沒有用模糊。

```kotlin
/** 沿著邊框走的光。只重畫、不重組，也不用 blur，API 31 以下也能跑。 */
fun Modifier.edgeLight(
    active: Boolean, colors: List<Color>, radius: Dp, stroke: Dp = 4.dp, periodMs: Int = 1960,
): Modifier = composed {
    val shown by animateFloatAsState(if (active) 1f else 0f, tween(if (active) 600 else 500), label = "shown")
    val still = remember { !ValueAnimator.areAnimatorsEnabled() }   // 系統關掉動畫：改成一圈不動的亮邊
    val turn = if (!active && shown == 0f) null else rememberInfiniteTransition(label = "edge")
        .animateFloat(0f, 360f, infiniteRepeatable(tween(periodMs, easing = LinearEasing)), label = "turn")
    drawWithCache {
        val c = Offset(size.width / 2, size.height / 2)
        val clear = colors.first().copy(alpha = 0f)
        // 光占約 45% 圈，兩頭淡出；其餘是空的
        val shader = SweepGradientShader(c, listOf(clear, clear) + colors + listOf(clear), listOf(0f, .5f) + List(colors.size) { .6f + .3f * it / max(1, colors.size - 1) } + listOf(1f))
        val brush = if (still) SolidColor(colors[colors.size / 2]) else ShaderBrush(shader)
        val m = Matrix()
        onDrawWithContent {
            drawContent()
            if (turn != null && shown > 0f) {
                m.setRotate(turn.value, c.x, c.y)
                shader.setLocalMatrix(m)
                fun ring(s: Float, a: Float) = drawRoundRect(
                    brush, Offset(s / 2, s / 2), Size(size.width - s, size.height - s),
                    CornerRadius(radius.toPx() - s / 2), alpha = a * shown, style = Stroke(s),
                )
                for (i in 8 downTo 1) ring(stroke.toPx() * (1 + i * .9f), .055f)   // 一層層疊出柔邊，不用 blur
                ring(stroke.toPx(), 1f)
            }
        }
    }
}
```
