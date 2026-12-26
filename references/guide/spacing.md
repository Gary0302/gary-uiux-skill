# 間距

> 靠近的是一組，拉開的是兩件事。

## 必守

- **同一組一定比不同組近。** 組內 8、組間 24、段落間 48。相鄰兩級差到約兩倍，差 4px 等於沒差。
- **框裡的字離邊至少 8px。** 抓 12–16px。

## 預設

- **只用固定的幾個數字。** 2、4、6、8、12、16、20、24、32、40、48、64、80、96、128。以 8 為主。
- **同一種東西用同一個間距。** 刻意不同，要說得出原因。
- **不要整頁都是同一個數字。** 全部 24px，就沒有誰和誰一組。
- **標題離上面遠，離下面近。**
- **先用距離分組，還分不清才加線。** 順序是間距、對齊、1px 邊框、底色、陰影。
- **內文離螢幕邊至少 16px。**
- **圖說、單位、來源貼近它說明的圖。** 離圖 16–32px，手機 12–20px，要比離下一個標題近。
- **看起來沒置中，就偏移 1–2px。** 例如播放鍵的三角形。寫註解。
- **負間距只用來讓圖片突破容器。** 不拿來修排版。

## 看情況

| 情況 | 做法 |
|---|---|
| 圖示和文字、標籤和值 | 4–6px |
| 按鈕之間、輸入框的上下內距 | 8px |
| 按鈕的左右內距、卡片裡的上下間距、手機頁邊 | 12–16px |
| 卡片內距、欄位之間、桌面頁邊 | 20–24px |
| 工具頁的區塊之間 | 32–48px |
| 內容頁的大段落之間 | 64–80px |
| 行銷頁的大段落之間 | 96–128px |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 有外框的控制項周圍留約 12pt，沒有外框的約 24pt。 [出處](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| Google | 以 8dp 為基準，名稱就是級數：space100 等於 8dp。 [出處](https://m3.material.io/styles/spacing/overview) |
| Microsoft | Windows 表單：欄位相隔 24px，欄位群組相隔 48px。 [出處](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/forms) |
| IBM | 只用 2、4、8 的倍數。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) |
| Atlassian | 0–8px 給小而緊的介面。 [出處](https://atlassian.design/foundations/spacing) |
| Ant Design | 上下間距三級：8、16、24px。 [出處](https://ant.design/docs/spec/proximity/) |

## 現成的

- 變數：`assets/styles/tokens.css`
