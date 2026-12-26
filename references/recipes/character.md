# 小角色

參考 Libraries.dev 的 `bot-avatars`（Jakub Antalik，MIT，讀 `engine.ts`）。原作是毛絨質感的立體角色；這裡只借時間和規則，用平面重新畫。

## 角色要做事

它放在畫面上是為了回答「現在順不順利」和「我該看哪裡」：

- **視線**指向要看的地方：鏡頭、鍵盤、剛出現的結果。這是角色最有用的一招。
- **表情**對應狀態：平靜、開心、看不清楚、抱歉。三到四種就夠，要遠遠一眼分得出來。
- **提示都由它說**：一個對話框，使用者只要看一個地方。

不要放在：需要認真讀的內容旁邊還一直動；壞消息旁邊賣萌；每一頁都出來講話。表情不能是唯一的訊號，一定要有文字。

## 時間（源）

| 動作 | 值 |
|---|---|
| 眨眼 | 一次 170 ms，間隔 2.2 – 4.8 s 隨機，偶爾 280 ms 內連眨兩次 |
| 呼吸 | 一輪 3.6 s，睡著時變深、變慢到 4.8 s，幅度都很小 |
| 視線 | 停在一處 2.6 – 4.4 s 才換；左右最多 35°、上下 14° |
| 跳 | 一次 0.68 s；落地壓扁 0.37 s，最深那一下停 0.11 s，0.33 s 彈回來 |
| 工作中（`working`） | 一直跳，每三下轉一圈，笑得很開 —— 公共機器不要學，成功時跳一下就好 |
| 睡著 | 頭低 16°、歪 6°，慢慢呼吸 |

讓它像活的，靠的是**隨機的眨眼**和**視線先動、身體後動**，不是一直動。間隔固定的眨眼會像機器。

## 做法

臉上每個部位（眼睛開合、彎不彎、歪頭、視線）各自是一個彈簧，狀態只改目標值，所以任何表情之間都能接得上，也隨時可以打斷。

### Web

`--x`、`--y`（-1 到 1）是視線；`data-mood="happy"` 跳一下，`unsure` 歪頭。CSS 版的眨眼間隔是固定的，在意的話用 JS 隨機觸發。

```html
<div class="buddy"><div class="eyes"><i></i><i></i></div></div>
```

```css
.buddy{width:150px;aspect-ratio:1.12;border-radius:27%/30%;background:var(--primary);position:relative;transform-origin:50% 100%;animation:breathe 3.6s ease-in-out infinite;transition:rotate .35s cubic-bezier(.34,1.5,.6,1)}
.buddy .eyes{position:absolute;inset:0;transition:translate .5s var(--ease-out-ui);translate:calc(var(--x,0)*12%) calc(var(--y,0)*12%)}
.buddy i{position:absolute;top:28%;width:17%;height:24%;border-radius:50%;background:var(--primary-foreground);left:24%;animation:blink 3.9s infinite}
.buddy i+i{left:59%}
.buddy[data-mood=unsure]{rotate:7deg}
.buddy[data-mood=happy]{animation:hop .86s ease-in-out}
.buddy[data-mood=happy] i{height:17%;background:none;box-sizing:border-box;border:solid var(--primary-foreground);border-width:7px 7px 0;border-radius:50% 50% 0 0/100% 100% 0 0;animation:none}   /* 瞇成兩道彎 */
@keyframes breathe{50%{transform:scaleY(1.018)}}
@keyframes blink{0%,95.6%,to{transform:none}97.4%{transform:scaleY(.08)}}
@keyframes hop{13%{transform:scale(1.08,.9)}38%{transform:translateY(-24%)}63%{transform:none}74%{transform:scale(1.07,.91)}88%{transform:scale(.99,1.02)}}
@media (prefers-reduced-motion:reduce){.buddy,.buddy i{animation:none!important}}
```

### Compose

```kotlin
enum class Mood { Calm, Happy, Unsure }

/**
 * 扁平小角色：圓角身體加兩顆眼睛。平常只眨眼和呼吸，look（-1..1）讓它看向某個方向。
 * 眨眼、視線、跳躍的時間參考 bot-avatars（MIT，Jakub Antalik），畫法重新寫過。
 */
@Composable
fun Buddy(
    mood: Mood, modifier: Modifier = Modifier, look: Offset = Offset.Zero,
    body: Color = Color(0xFF5EEAD4), ink: Color = Color(0xFF0F172A), belly: DrawScope.(Rect) -> Unit = {},
) {
    val gaze by animateOffsetAsState(look, spring(.75f, 110f), label = "gaze")
    val tilt by animateFloatAsState(if (mood == Mood.Unsure) 7f else 0f, spring(.6f, 140f), label = "tilt")
    val smile by animateFloatAsState(if (mood == Mood.Happy) 1f else 0f, tween(140), label = "smile")
    val breath by rememberInfiniteTransition(label = "breath").animateFloat(
        0f, 1f, infiniteRepeatable(tween(1800, easing = Ease.InOut), RepeatMode.Reverse), label = "breath",
    )
    val lid = remember { Animatable(1f) }
    LaunchedEffect(Unit) {
        while (true) { delay(Random.nextLong(2200, 4800)); lid.animateTo(.08f, tween(70)); lid.animateTo(1f, tween(100)) }
    }
    val hop = remember { Animatable(0f) }                   // 正值＝離地，負值＝壓扁
    LaunchedEffect(mood) {
        if (mood == Mood.Happy) hop.animateTo(0f, keyframes { durationMillis = 860; -.10f at 110; .20f at 330; 0f at 540; -.09f at 640; .02f at 760 })
        else hop.animateTo(0f, tween(160))
    }
    Canvas(modifier) {
        val s = size.minDimension
        val squash = minOf(hop.value, 0f)
        val w = s * .74f * (1f - squash * .8f)
        val h = s * .66f * (1f + squash) * (1f + .018f * breath)
        val ground = size.height * .94f - s * maxOf(hop.value, 0f)
        val r = Rect(center.x - w / 2, ground - h, center.x + w / 2, ground)
        rotate(tilt, Offset(center.x, ground)) {
            drawRoundRect(body, r.topLeft, r.size, CornerRadius(s * .2f))
            belly(r)
            val eye = s * .062f
            val c = Offset(center.x + gaze.x * w * .16f, r.top + h * .40f + gaze.y * h * .15f)
            for (side in listOf(-1, 1)) {
                val e = c + Offset(side * s * .125f, 0f)
                if (smile < 1f) drawOval(ink, e - Offset(eye, eye * 1.2f * lid.value), Size(eye * 2, eye * 2.4f * lid.value), alpha = 1f - smile)
                if (smile > 0f) drawArc(ink, 200f, 140f, false, e - Offset(eye * 1.1f, eye * .7f), Size(eye * 2.2f, eye * 2.2f), alpha = smile, style = Stroke(eye * .75f, cap = StrokeCap.Round))
            }
        }
    }
}
```

閱讀頁上讓它停下來：不要眨眼、不要呼吸，或乾脆換成靜態圖。
