# 掃描與確認

參考 @e1genqq 的掃描卡示範影片（沒有原始碼，逐格估計）。

## 拆解（估計，30 fps，±1 格）

| 時間 | 發生什麼 |
|---|---|
| 0 | 四個角框一直在、不動；掃描線從上緣出發，前後有柔光 |
| 0 – 2.8 s | 線以 ease-in-out 走到下緣，接著往回 |
| 約 3.9 s | 辨識完成：線和圖示淡出，勾淡入，約 0.3 s；文字在淡出淡入的中間換掉 |
| 重來 | 勾淡回掃描，0.4 – 0.6 s |

好的地方：**框是同一個**，從頭到尾沒有換畫面，只有裡面的東西變。這是要學的重點，不是那條光。

## 掃描線，還是跟著走的框？

- 辨識器會給座標（ML Kit、ZXing 的角點）→ 用**跟著目標走的框**。它同時說明「我看到了」和「在哪裡」，掃描線就多餘了。
- 沒有座標，或目標永遠在固定位置 → 用掃描線，一趟約 1.9 s。
- 兩個都不要在沒有真的辨識時假裝。

## 確認的節奏

讀到 → 框用彈簧扣住（ζ .82 k 520，約 250 ms）→ 80 ms 後畫勾（240 ms）＋聲音＋一句話 → 整段 450 – 600 ms 內往下走。

- 讀到就**立刻**有反應，不要等查詢結果。但「讀到了」和「查得到」是兩件事：如果查詢是即時的，先查完再決定要不要慶祝，免得先歡呼再說找不到。
- 追丟目標時先停在原地約 500 ms，不要馬上彈回去。
- 提示文字要過濾抖動：新提示要穩定 300 ms 才換，換了至少停到讀得完。成功可以立刻插隊。

## Web

`data-found` 加上去就扣住並打勾。`--dx`、`--dy` 是每個角要移動的距離，由目標座標算出來。

```html
<div class="scan" id="scan">
  <div class="beam"></div>
  <svg viewBox="0 0 300 220">
    <path class="corner" style="--dx:80px;--dy:46px" d="M42 77V65Q42 53 54 53H66"/>
    <path class="corner" style="--dx:-16px;--dy:46px" d="M234 53H246Q258 53 258 65V77"/>
    <path class="corner" style="--dx:-16px;--dy:0px" d="M258 143V155Q258 167 246 167H234"/>
    <path class="corner" style="--dx:80px;--dy:0px" d="M66 167H54Q42 167 42 155V143"/>
    <circle class="dot" cx="182" cy="133" r="26"/>
    <path class="tick" pathLength="1" d="M171 134L179 142L194 125"/>
  </svg>
</div>
```

```css
.scan{position:relative;overflow:hidden}
.scan svg{position:absolute;inset:0;width:100%;height:100%}
.scan .corner{fill:none;stroke:var(--foreground);stroke-width:6;stroke-linecap:round;transition:transform .32s var(--ease-out-ui),stroke .16s}
.scan .beam{position:absolute;left:17%;right:17%;top:31%;height:38%;transition:opacity .12s}
.scan .beam::before{content:"";position:absolute;inset:-22px 0 auto;height:44px;
  background:linear-gradient(var(--primary),var(--primary)) center/100% 4px no-repeat,linear-gradient(transparent,color-mix(in oklab,var(--primary) 40%,transparent),transparent)}
.scan .beam{animation:beam 1.9s var(--ease-in-out-ui) infinite alternate}
@keyframes beam{from{transform:translateY(0)}to{transform:translateY(100%)}}
.scan .tick{fill:none;stroke:var(--primary-foreground);stroke-width:8;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}
.scan .dot{fill:var(--primary);opacity:0;transform:scale(.9);transform-box:fill-box;transform-origin:center;transition:.16s var(--ease-out-ui)}
.scan[data-found] .beam{opacity:0}
.scan[data-found] .corner{stroke:var(--primary);transform:translate(var(--dx),var(--dy))}
.scan[data-found] .dot{opacity:1;transform:none;transition-delay:.08s}
.scan[data-found] .tick{stroke-dashoffset:0;transition:stroke-dashoffset .24s .12s var(--ease-out-ui)}
@media (prefers-reduced-motion:reduce){.scan .beam{animation:none;transform:translateY(50%)}.scan *{transition-duration:.01s!important}}
```

## Compose

角框有一層深色襯底，放在很亮的相機畫面上也看得到。`trim` 可以拿去畫任何「一筆畫出來」的線。

```kotlin
object Ease {
    val Out = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)       // 進場、回應操作
    val InOut = CubicBezierEasing(0.65f, 0f, 0.35f, 1f)     // 在畫面上移動、來回掃描
    fun <T> snap() = spring<T>(dampingRatio = 0.82f, stiffness = 520f) // 扣住、對齊：約 250 ms，幾乎不回彈
}

/**
 * 掃描框。target = null 時是大框加一條來回的光；有值時四個角扣到目標上，光收掉。
 * target 是這個元件裡的 px 座標。confirmed 變 true 才畫勾。
 */
@Composable
fun ScanFrame(
    target: Rect?, confirmed: Boolean, modifier: Modifier = Modifier,
    idle: Color = Color.White, locked: Color = Color(0xFF5EEAD4), ink: Color = Color(0xFF0F172A),
) = BoxWithConstraints(modifier) {
    val w = constraints.maxWidth.toFloat()
    val h = constraints.maxHeight.toFloat()
    val home = Rect(w * .14f, h * .24f, w * .86f, h * .76f)
    val frame by animateRectAsState(target ?: home, Ease.snap(), label = "frame")
    val on by animateFloatAsState(if (target != null) 1f else 0f, tween(160), label = "on")
    val beam by animateFloatAsState(if (target == null) 1f else 0f, tween(120), label = "beam")
    val check by animateFloatAsState(if (confirmed) 1f else 0f, if (confirmed) tween(240, 80, Ease.Out) else tween(0), label = "check")
    val loop = rememberInfiniteTransition(label = "scan")
    val sweep by loop.animateFloat(0f, 1f, infiniteRepeatable(tween(1900, easing = Ease.InOut), RepeatMode.Reverse), label = "y")
    val still = remember { !ValueAnimator.areAnimatorsEnabled() }

    Canvas(Modifier.fillMaxSize()) {
        if (beam > 0f) {
            val pad = 20.dp.toPx()
            val ly = lerp(frame.top + pad, frame.bottom - pad, if (still) .5f else sweep)   // 系統關掉動畫：線停在中間
            val glow = 44.dp.toPx()
            drawRect(
                Brush.verticalGradient(0f to Color.Transparent, .5f to locked.copy(alpha = .35f), 1f to Color.Transparent, startY = ly - glow, endY = ly + glow),
                Offset(frame.left + pad, ly - glow), Size(frame.width - pad * 2, glow * 2), alpha = beam,
            )
            drawLine(locked, Offset(frame.left + pad, ly), Offset(frame.right - pad, ly), 4.dp.toPx(), StrokeCap.Round, alpha = beam)
        }
        val grow = lerp(8f, 12f, on).dp.toPx()
        corners(frame, ink.copy(alpha = .45f), grow + 5.dp.toPx())      // 深色襯底：亮的畫面上也看得到
        corners(frame, lerp(idle, locked, on), grow)
        if (check > 0f) {
            val r = 52.dp.toPx()
            drawCircle(locked, r * lerp(.9f, 1f, check), frame.center, alpha = check)
            val tick = Path().apply {
                moveTo(frame.center.x - r * .42f, frame.center.y + r * .02f)
                lineTo(frame.center.x - r * .10f, frame.center.y + r * .34f)
                lineTo(frame.center.x + r * .46f, frame.center.y - r * .30f)
            }
            trim(tick, check, ink, 11.dp.toPx())
        }
    }
}

private fun DrawScope.corners(r: Rect, color: Color, stroke: Float) {
    val arm = minOf(r.width, r.height) * .24f
    val c = arm * .45f
    val p = Path()
    fun corner(x: Float, y: Float, sx: Int, sy: Int) {
        p.moveTo(x, y + sy * arm); p.lineTo(x, y + sy * c)
        p.quadraticTo(x, y, x + sx * c, y); p.lineTo(x + sx * arm, y)
    }
    corner(r.left, r.top, 1, 1); corner(r.right, r.top, -1, 1)
    corner(r.right, r.bottom, -1, -1); corner(r.left, r.bottom, 1, -1)
    drawPath(p, color, style = Stroke(stroke, cap = StrokeCap.Round, join = StrokeJoin.Round))
}

/** 把一條線從頭畫到 progress。打勾、簽名、路線都用這個。 */
fun DrawScope.trim(path: Path, progress: Float, color: Color, stroke: Float) {
    val m = PathMeasure().apply { setPath(path, false) }
    val part = Path()
    m.getSegment(0f, m.length * progress, part, true)
    drawPath(part, color, style = Stroke(stroke, cap = StrokeCap.Round, join = StrokeJoin.Round))
}
```

## 相機畫面上的動畫（Android）

- `PreviewView` 要會縮放、裁圓角、做轉場，必須用 `ImplementationMode.COMPATIBLE`（TextureView）。預設的 `PERFORMANCE` 是 SurfaceView，不跟著 View 的變形走（CameraX 官方文件）。
- 等 `previewStreamState == STREAMING` 再打開蓋子，不要用固定秒數。
- 鏡像預覽時，辨識器給的座標是沒鏡像的，x 要翻過來，框才會落在對的位置。
- 不要在相機畫面上疊全幅模糊或需要擷取畫面的效果（扭曲波）：預覽會停住或掉格。
