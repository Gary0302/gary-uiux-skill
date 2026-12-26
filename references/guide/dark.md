# 深色模式

> 重新配色，不是把淺色反過來。

## 必守

- **明暗各算一次對比。** 淺色過了，不代表深色會過。
- **第一個畫面就是對的主題。** 在 `<head>` 先讀存好的選擇，才不會先閃一下白。
- **分隔線、停用、聚焦、選取在兩種模式都看得見。**

## 預設

- **底用深灰，不用純黑。** 大段文字也不用純白。
- **越上層越亮，不靠陰影分層。** 面板和背後至少差 1.3:1。
- **鮮豔的顏色改用較亮、較不飽和的那幾階。**
- **設 `color-scheme`。** 捲軸和原生表單才會一起變。
- **`theme-color` 明暗各給一個。** 和頁首同色，不是品牌色。
- **黑色標誌在深底換成白的。** GitHub、Apple、X 最常漏掉。
- **深底的淺字行高多一點，細字加一級字重。**
- **兩種模式的內容和主次完全一樣。**

## 看情況

| 情況 | 做法 |
|---|---|
| 網站 | 先跟隨系統，再給切換並記住選擇 |
| 原生 App | 跟隨系統，不另做開關 |
| 只做一種主題 | 寫一句「誰、在哪裡、什麼光線下用」，照它選 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | App 裡不另做深淺切換，跟隨系統。 [出處](https://developer.apple.com/design/human-interface-guidelines/dark-mode) |
| Google | Android 建議跟隨系統，也在 App 裡提供切換。 [出處](https://developer.android.com/design/ui/mobile/guides/styles/themes) |
| Microsoft | 深色模式會調整共用色的飽和度與亮度，減少眼睛疲勞。 [出處](https://fluent2.microsoft.design/color/) |
| IBM | 深色主題每往上一層就亮一階。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) |
| Atlassian | 深色用較亮的表面表示高度，因為陰影很難看見。 [出處](https://atlassian.design/foundations/elevation) |
| Ant Design | 深色模式避免強烈對比，久看會累。 [出處](https://ant.design/docs/spec/dark/) |

## 現成的

- 變數：`assets/styles/tokens.css`
- 工具：`scripts/color.py audit`
