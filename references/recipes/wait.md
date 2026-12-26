# 等待與進度

骨架、上傳按鈕、雷達參考 @e1genqq 的示範影片（沒有原始碼，時間逐格估計）；點陣球參考 Libraries.dev 的 thinking-orbs（Jakub Antalik，MIT，讀原始碼）。

## 等待閘門（每個 loader 都先套這個）

兩個數字解決大部分「一閃一閃」：**300 ms 後才出現**，**出現了至少停 500 ms**。快的時候完全看不到 loader，慢的時候不會閃一下就消失。閘門只管 loader 出不出現；結果要等 loader 收掉才換上，不然兩個會疊在一起。

### Web

```js
/** 晚一點才出現、出現了就至少停一下。show/hide 由你接到畫面上。 */
function loadingGate({ show, hide, showAfter = 300, minVisible = 500 }) {
  let timer = 0, shownAt = 0;
  return {
    start() { clearTimeout(timer); if (!shownAt) timer = setTimeout(() => { shownAt = performance.now(); show(); }, showAfter); },
    /** 回傳的 promise 完成後才換上結果；沒顯示過 loader 就立刻完成。 */
    async done() {
      clearTimeout(timer);
      if (!shownAt) return;
      await new Promise(r => setTimeout(r, Math.max(0, minVisible - (performance.now() - shownAt))));
      shownAt = 0; hide();
    },
  };
}
```

### Compose

```kotlin
/** 等待提示的閘門：晚一點才出現、出現了就至少停一下，避免「閃一下」。 */
@Composable
fun rememberLoadingGate(loading: Boolean, showAfterMs: Long = 300, minVisibleMs: Long = 500): Boolean {
    var visible by remember { mutableStateOf(false) }
    var shownAt by remember { mutableLongStateOf(0L) }
    LaunchedEffect(loading) {
        if (loading) {
            if (visible) return@LaunchedEffect
            delay(showAfterMs)
            shownAt = SystemClock.uptimeMillis()
            visible = true
        } else if (visible) {
            delay((minVisibleMs - (SystemClock.uptimeMillis() - shownAt)).coerceAtLeast(0))
            visible = false
        }
    }
    return visible
}
// 用法：when { gate -> Loader(); !loading -> Result(); else -> 維持上一個畫面 }
```

## 骨架

拆解（估計）：一條很寬、很柔的亮帶，從左掃到右約 2.0 – 2.3 s，然後休息，一輪約 4.4 s。重點是**休息**和**很淡**：一直掃會變成警示燈。灰塊的大小要接近真的內容，否則換上時會跳。

整組骨架只包一次效果，亮帶才會是同一道光；每塊各做一個，光會各走各的，也比較耗。

### Web

這個版本是讓亮帶經過的地方變淡，深色淺色底都能用。

```css
.bone{border-radius:10px;background:var(--muted)}
.skeleton{position:relative;display:grid;gap:12px;mask:linear-gradient(100deg,#000 40%,rgb(0 0 0/.45) 50%,#000 60%) 100% 0/300% 100%;animation:shine 2.2s linear infinite}
@keyframes shine{65%,to{mask-position:0 0}}
@media (prefers-reduced-motion:reduce){.skeleton{animation:none;mask:none}}
```

### Compose

`CompositingStrategy.Offscreen` 一定要排在 `drawWithContent` **前面**，`SrcAtop` 才只會畫在灰塊上；順序反了，光會連縫隙一起塗。

```kotlin
/** 骨架的反光：掃 1.4 秒、停 0.8 秒。包在整個骨架外面一次就好，只有灰塊會亮。 */
@Composable
fun Modifier.shimmer(highlight: Color = Color.White.copy(alpha = .35f)): Modifier {
    val x by rememberInfiniteTransition(label = "shimmer").animateFloat(
        -.5f, 1.5f, infiniteRepeatable(keyframes { durationMillis = 2200; -.5f at 0 using LinearEasing; 1.5f at 1400 }), label = "x",
    )
    return graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }.drawWithContent {
        drawContent()
        val w = size.width
        drawRect(
            Brush.linearGradient(listOf(Color.Transparent, highlight, Color.Transparent), Offset(w * (x - .4f), 0f), Offset(w * (x + .4f), w * .2f)),
            blendMode = BlendMode.SrcAtop,
        )
    }
}
```

## 按鈕 → 進度 → 打勾

拆解（估計）：膠囊縮成圓 450 ms → 圓環跑進度（影片裡 1.7 s，實際應該跟著真的進度）→ 圓環換成勾 250 ms，同時換色 → 停 850 ms → 展開回膠囊 500 ms。

全程是同一個元件在變形，所以不用解釋「剛剛按的那個東西去哪了」。三個注意：進度要是真的；失敗時要有對應的樣子（展開回按鈕＋旁邊寫原因）；如果完成後就換頁，勾停 400 ms 就夠。

### Compose

```kotlin
enum class Work { Idle, Busy, Done }

/** 按鈕 → 進度圈 → 打勾，全程是同一個東西。progress 是真的進度；不知道進度就改用不定長的弧。 */
@Composable
fun SubmitButton(label: String, work: Work, progress: () -> Float, onClick: () -> Unit, fill: Color, done: Color, ink: Color) {
    val w by animateDpAsState(if (work == Work.Idle) 260.dp else 88.dp, tween(450, easing = Ease.InOut), label = "w")
    val text by animateFloatAsState(if (work == Work.Idle) 1f else 0f, tween(160), label = "text")
    val ok by animateFloatAsState(if (work == Work.Done) 1f else 0f, tween(250, easing = Ease.Out), label = "ok")
    Box(Modifier.size(260.dp, 88.dp), Alignment.Center) {
        Box(
            Modifier.width(w).height(88.dp).clip(CircleShape).drawWithContent {
                drawRect(lerp(fill, done, ok)); drawContent()
                val r = size.height * .28f
                if (work == Work.Busy) drawArc(ink, -90f, 360f * progress(), false, center - Offset(r, r), Size(r * 2, r * 2), style = Stroke(6.dp.toPx(), cap = StrokeCap.Round))
                if (ok > 0f) trim(Path().apply { moveTo(center.x - r * .7f, center.y); lineTo(center.x - r * .15f, center.y + r * .5f); lineTo(center.x + r * .75f, center.y - r * .5f) }, ok, ink, 7.dp.toPx())
            }.clickable(null, null, enabled = work == Work.Idle, onClick = onClick),
            Alignment.Center,
        ) { BasicText(label, Modifier.graphicsLayer { alpha = text }, TextStyle(color = ink, fontSize = 26.sp), maxLines = 1, softWrap = false) }
    }
}
```

### Web

用同一個做法：外層固定寬度，內層 `transition: width .45s`，圓環用 SVG `stroke-dashoffset` 接真的進度，勾的畫法見 [scan.md](scan.md) 的 `.tick`。

## 點陣球（在搜尋、在想）

拆解（源，`searching` 狀態、64 px）：一顆經緯點陣球慢慢轉（一圈約 6.2 s），一條經線掃過去（約 0.58 s 一圈），離經線越近的點越亮越大：`exp(-d² / 0.18)`，d 是角度差。沒被掃到的點維持約 0.45 倍亮度，所以整顆球一直看得見。離開畫面會暫停，減少動態時停在一格。

原作的掃描很快，小尺寸放在文字旁剛好；放大之後會顯得急，這裡預設放慢到 1.6 s。

### Web

```js
/** 做法參考 thinking-orbs（MIT，Jakub Antalik）的 searching，重新寫過。回傳停止函式。 */
function dotGlobe(canvas, { color = '#0f766e', scan = 1.6, spin = 6.2 } = {}) {
  const c = canvas.getContext('2d'), S = canvas.width, R = S / 2 * .82, T = Math.PI * 2;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let id = 0;
  const draw = ms => {
    const t = ms / 1000, tilt = .4;
    c.clearRect(0, 0, S, S); c.fillStyle = color;
    for (let i = 0; i <= 10; i++) {
      const lat = -Math.PI / 2 + Math.PI * i / 10, n = Math.max(1, Math.round(Math.abs(Math.cos(lat)) * 20));
      for (let j = 0; j < n; j++) {
        const lon = T * j / n + t / spin * T, y0 = Math.sin(lat), z0 = Math.cos(lat) * Math.sin(lon);
        const x = Math.cos(lat) * Math.cos(lon), y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt), z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
        const d = Math.atan2(Math.sin(lon - t / scan * T), Math.cos(lon - t / scan * T));
        const hit = Math.exp(-d * d / .18) * Math.max(0, z), depth = (z + 1) / 2;
        c.globalAlpha = Math.min(1, .12 + .33 * depth + .55 * hit);
        c.beginPath(); c.arc(S / 2 + x * R, S / 2 + y * R, R * (.018 + .03 * depth + .022 * hit), 0, T); c.fill();
      }
    }
    if (!still) id = requestAnimationFrame(draw);
  };
  draw(400);
  return () => cancelAnimationFrame(id);
}
```

### Compose

```kotlin
/**
 * 點陣球，一道經線掃過去。做法參考 thinking-orbs（MIT，Jakub Antalik）的 searching 狀態，重新寫過。
 * scanMs 原作約 580 ms，這裡預設放慢。
 */
@Composable
fun DotGlobe(modifier: Modifier = Modifier, color: Color = Color.White, scanMs: Int = 1600, spinMs: Int = 6200) {
    val loop = rememberInfiniteTransition(label = "globe")
    val scan by loop.animateFloat(0f, 1f, infiniteRepeatable(tween(scanMs, easing = LinearEasing)), label = "scan")
    val spin by loop.animateFloat(0f, 1f, infiniteRepeatable(tween(spinMs, easing = LinearEasing)), label = "spin")
    Canvas(modifier) {
        val R = size.minDimension / 2 * .82f
        val tilt = .4f
        val rows = 10
        for (i in 0..rows) {
            val lat = -PI.toFloat() / 2 + PI.toFloat() * i / rows
            val n = max(1, (abs(cos(lat)) * 20).roundToInt())
            for (j in 0 until n) {
                val lon = 2 * PI.toFloat() * j / n + spin * 2 * PI.toFloat()
                val x = cos(lat) * cos(lon); val y0 = sin(lat); val z0 = cos(lat) * sin(lon)
                val y = y0 * cos(tilt) - z0 * sin(tilt); val z = y0 * sin(tilt) + z0 * cos(tilt)
                val d = angleDelta(lon, scan * 2 * PI.toFloat())
                val hit = exp(-d * d / .18f) * max(0f, z)
                val depth = (z + 1) / 2
                drawCircle(color, R * (.018f + .030f * depth + .022f * hit), center + Offset(x * R, y * R), alpha = (.12f + .33f * depth + .55f * hit).coerceAtMost(1f))
            }
        }
    }
}

private fun angleDelta(a: Float, b: Float): Float {
    val t = 2 * PI.toFloat()
    val d = ((a - b) % t + t) % t
    return if (d > PI) d - t else d
}
```

## 小型循環圖形

影片裡的參考值（估計）：雷達一圈 4.7 – 4.8 s、雙軌道 5.2 s、呼吸圈每 1.7 s 送出一圈。共同點是**慢**：越快越像在催人。旁邊一定要有文字說在等什麼。
