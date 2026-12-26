# 各平台的數字

做原生 App 或特殊螢幕才需要。共同的規則在 [guide/layout.md](guide/layout.md) 和 [guide/touch.md](guide/touch.md)。

| 平台 | 版面 | 觸控或指標 |
|---|---|---|
| iOS、iPadOS | 用尺寸類別（compact / regular）決定版面，不看機型或方向。寬度變 regular 時可把分頁列換成側欄。跟隨系統文字大小 | 44×44pt |
| Android | 依視窗寬分級：600dp 以下、600–839、840–1199、1200–1599、1600 以上 | 48×48dp，間隔 8dp |
| Windows | 640px 以下、1007px 以下、1008px 以上 | 7.5mm 見方，約 40×40px |
| macOS | 重要控制項不放視窗最底部，使用者常把視窗下緣推出螢幕外 | 指標 |
| tvOS | 主要內容離上下 60pt、左右 80pt。格線水平間距 40pt、垂直至少 100pt；兩欄時每格 860pt、三欄 560pt、四欄 410pt、五欄 320pt、六欄 260pt | 聚焦時會放大，預留空間。露出一半的項目左右寬度要一致 |
| visionOS | 視窗很寬時內容置中。補充資訊開新視窗，不放 ornament | 按鈕中心相距至少 60pt |
| watchOS | 一排最多三個圖示按鈕，或兩個文字按鈕 | 手指 |
| 公共螢幕、看板 | 一臂以上的距離，字與目標都放大；動效時間看 [motion-recipes.md](motion-recipes.md) | 沒有滑入，通常也沒有震動，按下時加變色與聲音 |

- 控制項要和內容分得出來；全螢幕背景延伸到側欄與工具列底下，內容本身留在安全區內。
- 不攔截系統手勢；滑動操作一定有看得見的替代按鈕。
- 網頁的安全區：`env(safe-area-inset-*)` 要配 `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`。
