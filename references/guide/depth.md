# 邊框、圓角、陰影

> 陰影只表示高度。停在頁面上的東西用邊框。

## 必守

- **半透明底上的字一樣要過對比。** 底色加到 60–75%，系統開了「減少透明度」就換成實色。

## 預設

- **陰影固定三級。** 停在頁面上：沒有。可以拿起來：一級。浮層、對話框、拖曳中：二級。
- **圓角控制項 8px、容器 10px，最多 12px。** 專案已有就沿用。
- **內圓角等於外圓角減內距。**
- **藥丸形只給標籤和頭像這類小東西。**
- **一排卡片，細邊框和大片柔陰影選一個。**
- **陰影帶背景的色相。** 改 `--shadow-tint` 一個值就好。
- **底部工具列的陰影朝上，側邊抽屜朝內容。**
- **毛玻璃只給浮在照片、影片、捲動內容上的控制列。** 純色底上看不出作用。

## 看情況

| 情況 | 做法 |
|---|---|
| 下拉、選單 | 半透明細邊加二級陰影 |
| 去背的商品圖 | 一道緊的接觸陰影，加一道寬的柔影，同一個光源 |
| 沒有模糊的硬陰影 | 整個產品都是這種風格才用 |
| 長文後面、低階裝置 | 不用毛玻璃，用實色 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 內容層不用 Liquid Glass，它是用來分開控制項和內容的。 [出處](https://developer.apple.com/design/human-interface-guidelines/materials) |
| Google | 預設用色調深淺分開表面，陰影是另一種選擇。 [出處](https://m3.material.io/styles/elevation/applying-elevation) |
| Microsoft | 矩形預設 4px 圓角。 [出處](https://fluent2.microsoft.design/shapes/) |
| IBM | Tile 不加陰影；要浮起來就用對話框或彈出面板。 [出處](https://www.carbondesignsystem.com/building-blocks/core/components/tile/guidelines) |
| Atlassian | 浮起的樣式只給可以搬動的卡片。 [出處](https://atlassian.design/foundations/elevation) |
| Ant Design | 用邊框和深淺分主次，真的浮起來的才有陰影。 [出處](https://ant.design/design.md) |

## 現成的

- 變數：`assets/styles/tokens.css`
