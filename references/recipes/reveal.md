# 液態融合、展開、反光

液態融合、扭曲波、金屬、馬賽克參考 Libraries.dev（Jakub Antalik，MIT，讀原始碼）；玻璃導覽列從公開的示範影片觀察（沒有原始碼）。

## 液態融合

原理只有兩步：把一群色塊**一起**模糊，再把透明度的對比拉陡。靠近的色塊糊在一起的地方超過門檻，就連成一塊。

| 參數（源） | 值 |
|---|---|
| 模糊 | σ 6 |
| 透明度 | `alpha × 18 − 7` |
| 彈簧 | snappy 480/34（ζ .78）、smooth 190/26（ζ .94）、bouncy 320/17（ζ .48），mass 1 |
| 錯開 | 每顆 40 ms |
| 影片實測（估計） | 展開約 0.3 s、穩定約 0.45 s、收回 0.2 – 0.25 s |

**文字和圖示絕對不要放進濾鏡**，會變成黏糊的一團。放在上面另一層，用同樣的位移跟著走。

### Web

```html
<svg width="0" height="0"><filter id="goo" color-interpolation-filters="sRGB">
  <feGaussianBlur stdDeviation="6"/>
  <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/>
</filter></svg>
<div class="goo"><div class="liquid"><i></i><i></i><i></i><i></i></div>
  <span class="label">A</span><span class="label">B</span><span class="label">C</span></div>
```

```css
.goo{position:relative;filter:none}
.goo .liquid{position:absolute;inset:0;filter:url(#goo)}       /* 只有色塊進濾鏡 */
.goo .liquid i,.goo .label{position:absolute;left:50%;top:60%;width:56px;height:56px;margin:-28px;border-radius:50%;transition:transform .5s cubic-bezier(.34,1.4,.5,1)}
.goo .liquid i{background:var(--card)}
.goo .label{display:grid;place-items:center;color:var(--card-foreground);opacity:0;transition:transform .5s cubic-bezier(.34,1.4,.5,1),opacity .2s .15s}
.goo[data-open] :is(.liquid i,.label):nth-of-type(1){transform:translate(-80px,-30px)}
.goo[data-open] :is(.liquid i,.label):nth-of-type(2){transform:translate(0,-84px);transition-delay:.04s}
.goo[data-open] :is(.liquid i,.label):nth-of-type(3){transform:translate(80px,-30px);transition-delay:.08s}
.goo[data-open] .label{opacity:1}
```

### Compose

API 31 的 `RenderEffect` 就能做。**一個會踩到的地方**：在 API 31 模擬器上，`renderEffect` 如果一直是同一個物件，底下的內容會停在第一格，不管內容是直接畫的、放在子元件、還是用 `translationX` 移動。每格重新建立效果就正常，所以下面用 `tick` 讓這一層跟著重算。實機和更新的 Android 版本沒有測過；任何「模糊一個會動的東西」都先檢查這件事。

```kotlin
/**
 * 液態融合：先糊再把透明度拉陡。API 31 起 RenderEffect 就能做，不需要 AGSL。文字放在另一層，不要進來。
 * tick 要回傳正在動的那個值：在 API 31 模擬器上，RenderEffect 物件不換，底下的內容就會停在第一格。
 */
@Composable
fun GooLayer(tick: () -> Float, modifier: Modifier = Modifier, blur: Dp = 10.dp, draw: DrawScope.() -> Unit) = Canvas(
    modifier.graphicsLayer {
        tick()
        val px = blur.toPx()
        val soft = RenderEffect.createBlurEffect(px, px, Shader.TileMode.DECAL)
        renderEffect = RenderEffect.createColorFilterEffect(ColorMatrixColorFilter(Sharpen), soft).asComposeRenderEffect()
    },
    draw,
)

private val Sharpen = ColorMatrix(floatArrayOf(1f, 0f, 0f, 0f, 0f, 0f, 1f, 0f, 0f, 0f, 0f, 0f, 1f, 0f, 0f, 0f, 0f, 0f, 18f, -7f * 255f))
```

## 從手指展開（扭曲波的日常版）

保留扭曲波好的部分——「變化從你碰的地方開始」——去掉模糊、折射和三秒的等待。

### Web（View Transitions，不支援的瀏覽器直接換）

```js
/** 從按下的位置展開新畫面。不支援時直接換。 */
function openFrom(event, update) {
  if (!document.startViewTransition) return update();
  const s = document.documentElement.style;
  s.setProperty('--px', event.clientX + 'px'); s.setProperty('--py', event.clientY + 'px');
  document.startViewTransition(update);
}
```

```css
::view-transition-old(root){animation:none}
::view-transition-new(root){animation:open .42s var(--ease-out-ui)}
@keyframes open{from{clip-path:circle(0 at var(--px) var(--py))}to{clip-path:circle(150vmax at var(--px) var(--py))}}
@media (prefers-reduced-motion:reduce){::view-transition-new(root){animation:fade .2s}@keyframes fade{from{opacity:0}}}
```

### Compose

```kotlin
/** 從手指的位置圓形展開。用來代替 distortion wave：不糊字、不用截圖、300–450 ms 就結束。 */
fun Modifier.circleReveal(origin: Offset, progress: () -> Float) = drawWithContent {
    val p = progress()
    if (p >= 1f) return@drawWithContent drawContent()
    val far = hypot(max(origin.x, size.width - origin.x), max(origin.y, size.height - origin.y))
    clipPath(Path().apply { addOval(Rect(origin, far * p)) }) { this@drawWithContent.drawContent() }
}
```

`progress` 用 `tween(420, easing = Ease.Out)`。元素大、裝置大時可以到 600 ms。

## 扭曲波拆解（源）

| 參數 | 直向 | 中心擴散 |
|---|---|---|
| 蓄力 | 0.5 s | 0.25 s |
| 波前行進 | 2.28 s | 3.43 s |
| 全長（算出來的） | 約 3.62 s | 約 4.18 s |
| 模糊 | 18 | 10.8 |
| 其他 | 色差 0.78，曲線 `(.22,1,.36,1)` | 另有 89 顆粒子 |

- WebGL2；不支援時退回 300 ms 淡入淡出。
- 對象是畫面的**截圖**，所以影片、相機、正在打的字都會停住。
- 淺色底要把顏色降到 0.6、模糊降到 0.35，不然黑字會糊成灰霧（原作 README 的說明）。
- 影片裡文字有半秒以上讀不到。

結論：發表會開場可以；工具、表單、公共機器不要。要用就直接裝原套件，不要自己重寫。

## 反光（代替流動金屬）

真的液態金屬要 WebGL2 著色器（原作的著色器來自 Paper Shaders，Apache-2.0），而且倒影只在深色模式有。想要一點質感，一道偶爾掃過的反光就夠：平常不動，隔 6 – 7 秒掃一次，一次 1.4 s。只用在一個字標或徽章。

```css
.glint{color:transparent;background:linear-gradient(100deg,transparent 42%,#fff 50%,transparent 58%) 100% 0/300% 100% no-repeat,#b1b5ad;background-clip:text;animation:glint 7s linear infinite}
@keyframes glint{0%,80%{background-position:100% 0,0 0}to{background-position:0 0,0 0}}
@media (prefers-reduced-motion:reduce){.glint{animation:none}}
```

```kotlin
/** 金屬字的一道反光。平常不動，偶爾掃一次；只有字的形狀會亮。 */
fun Modifier.glint(progress: () -> Float) = graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }
    .drawWithContent {
        drawContent()
        val p = progress()
        if (p > 0f && p < 1f) {
            val band = size.height * 1.2f
            val x = lerp(-band, size.width + band, p)
            drawRect(
                Brush.linearGradient(0f to Color.Transparent, .5f to Color.White.copy(alpha = .9f), 1f to Color.Transparent, start = Offset(x - band, 0f), end = Offset(x + band, band)),
                blendMode = BlendMode.SrcAtop,
            )
        }
    }

@Composable
fun rememberGlint(everyMs: Long = 6000, sweepMs: Int = 1400): () -> Float {
    val p = remember { Animatable(0f) }
    LaunchedEffect(Unit) { while (true) { delay(everyMs); p.snapTo(0f); p.animateTo(1f, tween(sweepMs, easing = LinearEasing)) } }
    return { p.value }
}
```

## 馬賽克浮現

原作（源）：整段 3 s、格子消散 2.65 s，刻意壓在 10 fps，用 WebGL 和 three.js。**只有圖真的是剛生成的才用。**下面是簡化版，用底色格子蓋住再退場，建議 900 ms 以內。

```kotlin
/** 圖片用格子浮現。內容先畫好，再用底色格子一塊塊退場；資料已經在手上時不要用。 */
fun Modifier.mosaicReveal(cover: Color, cell: Dp = 22.dp, progress: () -> Float) = drawWithContent {
    drawContent()
    val p = progress()
    if (p >= 1f) return@drawWithContent
    val s = cell.toPx()
    for (iy in 0..(size.height / s).toInt()) for (ix in 0..(size.width / s).toInt()) {
        val h = sin(ix * 127.1f + iy * 311.7f) * 43758.547f
        val order = h - kotlin.math.floor(h)
        val a = 1f - ((p * 1.35f - order) / .35f).coerceIn(0f, 1f)
        val at = Offset(ix * s, iy * s)
        if (a > 0f) drawRect(cover, at, Size(minOf(s + 1, size.width - at.x), minOf(s + 1, size.height - at.y)), alpha = a)
    }
}
```

## 霧面玻璃

常見的做法：半透明膠囊、背景模糊、上緣一道亮線，游標附近有網點狀的光。游標光只對滑鼠有意義。

- Web：`backdrop-filter: blur(16px) saturate(1.4)`，加一層夠濃的底色（約 60 – 75%）讓字的對比不受底下影響，並準備不支援時的不透明底色。
- Compose：`Modifier.blur` 模糊的是**自己**，不是背後。要背景模糊得另外擷取底層再模糊（例如 Haze 這類函式庫），在相機或影片上很貴。大多數情況不透明的圓角底色更清楚也更便宜。
