# 觸控、切換、狀態

選取塊、展開、通知、呼吸圈的時間從公開的示範影片逐格估計（沒有原始碼）；按壓的數值參考 emilkowalski/skills（MIT）。

## 按壓

手指放上去的**那一格**就要有反應，不是放開才有。觸控螢幕沒有 hover，公共機器通常也沒有震動，所以縮放之外再加變色，能有聲音更好。放開才觸發動作，手指滑出去就取消。

`graphicsLayer` 要放在傳進來的 `modifier` **前面**，不然只有字在縮、底色不動。

```css
.press{transition:transform .2s var(--ease-out-ui)}
.press:active{transform:scale(.97);transition-duration:.1s}
```

```kotlin
/** 按下去立刻縮，放開彈回。沒有 hover、沒有震動的地方再加一層變色。 */
@Composable
fun PressBox(onClick: () -> Unit, modifier: Modifier = Modifier, content: @Composable BoxScope.() -> Unit) {
    val source = remember { MutableInteractionSource() }
    val down by source.collectIsPressedAsState()
    val s by animateFloatAsState(if (down) .97f else 1f, if (down) tween(100, easing = Ease.Out) else spring(.6f, 520f), label = "press")
    Box(
        // 縮放要放在 modifier 前面，傳進來的 background 才會一起縮
        Modifier.graphicsLayer { scaleX = s; scaleY = s }.then(modifier).clickable(source, null, onClick = onClick),
        Alignment.Center, content = content,
    )
}
```

## 滑動選取塊

拆解（估計）：白色膠囊約 400 – 450 ms 滑到新位置；字的顏色不是淡入淡出，而是**被膠囊的邊緣切過去**，所以底和字永遠對得上。做法是把字畫兩份，選取色的那份只在膠囊範圍內露出來。

選項數量不變、都在同一行才適合。下面的 `button` 要自己清掉預設樣式。

```html
<div class="seg" style="--i:0;--n:3">
  <div><button>今天</button><button>本週</button><button>本月</button></div>
  <div class="on" aria-hidden="true"><span>今天</span><span>本週</span><span>本月</span></div>
</div>
```

```css
.seg{--i:0;--n:3;position:relative;display:grid;width:270px;height:52px;border-radius:99px;background:var(--muted);overflow:hidden}
.seg>div{grid-area:1/1;display:grid;grid-template-columns:repeat(var(--n),1fr);place-items:center}
.seg>.on{background:var(--primary);color:var(--primary-foreground);pointer-events:none;
  clip-path:inset(0 calc((var(--n) - 1 - var(--i))*100%/var(--n)) 0 calc(var(--i)*100%/var(--n)) round 99px);transition:clip-path .32s var(--ease-out-ui)}
```

```kotlin
/** 滑動的選取塊。字畫兩份，選取色那份只在滑塊範圍內露出來，所以字和底同時變色。 */
@Composable
fun Segmented(items: List<String>, selected: Int, onSelect: (Int) -> Unit, cell: Dp, height: Dp, base: Color, thumb: Color, off: Color, on: Color) {
    val x by animateDpAsState(cell * selected, spring(.8f, 380f), label = "x")
    @Composable
    fun Labels(color: Color, tap: Boolean) = Row {
        items.forEachIndexed { i, t ->
            Box(Modifier.size(cell, height).then(if (tap) Modifier.clickable(null, null) { onSelect(i) } else Modifier), Alignment.Center) {
                BasicText(t, style = TextStyle(color = color, fontSize = 24.sp))
            }
        }
    }
    Box(Modifier.size(cell * items.size, height).clip(CircleShape).background(base)) {
        Labels(off, tap = true)
        Box(Modifier.drawWithContent {
            val l = x.toPx()
            clipPath(Path().apply { addRoundRect(androidx.compose.ui.geometry.RoundRect(l, 0f, l + cell.toPx(), size.height, CornerRadius(size.height / 2))) }) {
                drawRect(thumb); this@drawWithContent.drawContent()
            }
        }) { Labels(on, tap = false) }
    }
}
```

## 展開（共用元素）

拆解（估計）：只有封面的小卡長成完整播放器，700 – 800 ms；封面留在原位，右邊的字是被卡片邊緣**裁出來**的，不是另外飛進來。所以看起來像同一個東西變大，不是換了一頁。

- 建議 350 – 450 ms，或彈簧 ζ .82 k 260。
- 內容的字不要跟著放大縮小，會糊；讓容器變形、字用裁切或淡入。
- Web：`view-transition-name`，或 Motion 的 `layoutId`。Compose：`SharedTransitionLayout` 搭 `sharedBounds`／`sharedElement`，容器用 `RemeasureToBounds`，字才不會被拉伸。

## Toast

拆解（估計）：淡入加一點點上移 350 – 450 ms、停約 2.8 s、淡出 350 ms。字多就停久一點（每個字約 0.25 s，至少 2.8 s）。需要使用者處理的事不要用 toast。

```kotlin
@Composable
fun ToastHost(message: String?, modifier: Modifier = Modifier) {
    var last by remember { mutableStateOf("") }
    if (message != null) last = message                    // 退場時還看得到字
    AnimatedVisibility(
        message != null, modifier,
        enter = fadeIn(tween(300)) + slideInVertically(tween(400, easing = Ease.Out)) { it / 3 },
        exit = fadeOut(tween(200)),
    ) {
        BasicText(last, Modifier.background(Color(0xFF0F172A), CircleShape).padding(horizontal = 36.dp, vertical = 20.dp), TextStyle(color = Color.White, fontSize = 26.sp))
    }
}
```

Web 直接用 sonner（MIT）這類成熟套件，堆疊、滑掉、報讀都處理好了。

## 呼吸圈

原片（估計）每 1.7 s 送出一圈、同時看得到三圈，放大之後會太忙。這裡改成一次一圈，送完休息 0.6 s。

```css
.breath{position:relative;width:26px;height:26px;border-radius:50%;background:var(--primary)}
.breath::after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid var(--primary);animation:breath 3s var(--ease-out-ui) infinite}
@keyframes breath{80%,to{transform:scale(3);opacity:0}}
@media (prefers-reduced-motion:reduce){.breath::after{animation:none;opacity:0}}
```

```kotlin
/** 「碰這裡」的呼吸圈。一次只送出一圈，送完休息。 */
@Composable
fun BreathRing(color: Color, modifier: Modifier = Modifier) {
    val p by rememberInfiniteTransition(label = "breath").animateFloat(
        0f, 1f, infiniteRepeatable(keyframes { durationMillis = 3000; 0f at 0 using Ease.Out; 1f at 2400 }), label = "p",
    )
    Canvas(modifier) {
        val r = size.minDimension / 2
        drawCircle(color, r * .34f)
        drawCircle(color, r * lerp(.34f, 1f, p), alpha = 1f - p, style = Stroke(5.dp.toPx()))
    }
}
```

## 靠 hover 的效果

Dock 放大（估計，約 0.5 s）、磁吸按鈕、3D 傾斜、跟著游標的光：觸控裝置上沒有 hover，只會在按下去的瞬間跳一下。桌機要用，放在行銷頁或作品集的**一個**重點上，並且包在 `@media (hover: hover) and (pointer: fine)` 裡。目標會移動的（Dock、磁吸）不要用在常用操作，會變難按。
