# 版面

> 先決定什麼最重要，再決定怎麼排。

## 必守

- **頁面不能橫向捲動。** 320px 寬、放大到 200% 都一樣。太寬的表格只在自己的框裡捲。
- **任何東西都不能蓋住字。** 固定頁首、浮層、圖片都算。固定的底部列要替內容留出等高的空間。
- **長文字不能把頭像、圖示、操作按鈕擠扁或推走。** 文字欄加 `min-width: 0`，固定尺寸的東西加 `flex-shrink: 0`。用 60 個字元的信箱試。
- **畫面變小，功能不能消失。** 放不下就收進選單。

## 預設

- **一個畫面只有一個最顯眼的東西。** 其他的大約小一半。只差 10%，看不出主次。
- **最重要的放左上。** 由右至左的語言放右上。
- **依可用寬度換版面，不看是什麼裝置。** 元件用 container query，頁面用 media query。
- **手機是換版面，不是把桌面壓窄。** 側欄變抽屜，並排變堆疊，次要欄位收起。
- **每個版面看四種寬度：375、768、1024、1440。** 再看一次 320px、放大 200%，還有很矮的橫向手機。
- **對齊要嘛完全對上，要嘛明顯不同。** 差 1–4px，看起來就是做錯。
- **同一段最多兩條靠左的起始線。** 不要一頁裡又靠左又置中。
- **卡片只給重複的項目，或真的需要框起來的工具。** 卡片裡不再放卡片。
- **卡片排滿整列，不留缺口。** 五張就排 3 + 2，讓後兩張加寬，或改欄數。
- **滑入、聚焦、選取都不推動旁邊的東西。** 先留好邊框與粗體的位置。
- **頭像或圖示旁的文字會換行，就靠上對齊。**
- **第一屏停在完整的東西上，或明顯露出一截。** 不要剛好切在標題或按鈕中間。
- **沒有超過半個螢幕高的空白。** 截整頁的圖最容易看出來。
- **捲動區裡不再放捲動區。**
- **資訊多的頁面先給摘要，再展開。** 詳情頁相反，攤平，不要無故折疊。
- **層疊寫成變數。** 固定頁首 10、側欄 20、浮層 40、對話框 100、通知 1000。不填 9999。

## 看情況

| 情況 | 做法 |
|---|---|
| 工具、後台 | 左側欄固定 240px，內容伸縮。側欄貼邊，不做成浮起來的圓角盒子 |
| 內容、行銷頁 | 上下結構，內容最寬 1152px |
| 寬表格、畫布、地圖 | 滿版 |
| 滿版高度：App 外框、抽屜 | `100dvh` |
| 滿版高度：行銷首屏 | `100svh`，手機工具列收起時才不會跳 |
| 原生 App | 各平台的數字見 [platforms.md](../platforms.md) |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 看可用空間選版面，不看裝置或方向。 [出處](https://developer.apple.com/design/human-interface-guidelines/layout) |
| Google | 小和中視窗用一欄，大視窗用兩欄。 [出處](https://m3.material.io/foundations/layout/breakpoints/overview) |
| Microsoft | Windows App 只看三種寬度：640px 以下、1007px 以下、1008px 以上。 [出處](https://learn.microsoft.com/en-us/windows/apps/design/layout/screen-sizes-and-breakpoints-for-responsive-design) |
| IBM | 從 1056px 起用 16 欄。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) |
| Atlassian | 內容最寬 1296px，長文 864px，含頁邊。 [出處](https://atlassian.design/foundations/grid) |
| Ant Design | 左側導覽固定寬度，只有工作區伸縮。 [出處](https://ant.design/docs/spec/layout/) |

## 現成的

- 模板：`app-shell`
- 一覽：`find_component.py --kind nav`、`--kind section`
- 細節：[platforms.md](../platforms.md)
