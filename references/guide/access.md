# 鍵盤與無障礙

> 不用滑鼠、看不清楚、聽不到，也做得完。

## 必守

- **只用鍵盤做得完主要的事，順序和畫面一樣。**
- **看得到焦點在哪裡。** 2px 外框、離元件 2px、對比 3:1，不被固定頁首蓋住。
- **不鎖縮放。** 不寫 `user-scalable=no` 和 `maximum-scale=1`。
- **字放大到 200% 不會裁掉，放大到 400% 仍然能用。** 400% 等於 320px 寬。
- **圖片有替代文字，裝飾的留空。**
- **畫面要自己跳走或重置，先提醒。** 至少給 20 秒，一個動作就能延長。

## 預設

- **先用原生元素。** `<button>`、`<dialog>`、`popover`、`<details>` 自帶鍵盤支援。
- **標題依序 h1、h2、h3，不跳級。** 想要小一點就改樣式。
- **第一個能聚焦的是「跳到主要內容」。**
- **在頁內換畫面後，焦點移到主要內容。**
- **頁籤用方向鍵切換，Tab 進到內容。**
- **正在離開或看不見的東西加 `inert`。**
- **尊重「減少透明度」和「提高對比」。**
- **交付時說清楚測了什麼、沒測什麼。**

## 看情況

| 情況 | 做法 |
|---|---|
| 原生元素做不到 | 用 Base UI、Radix 或 React Aria，不自己寫 |
| Android 關掉動畫 | 循環動畫會停在終點，終點要是看得懂的靜止畫面 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 文字最好能放大到至少 200%。 [出處](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| Google | 無障礙名稱裡不寫「按鈕」「選單」。 [出處](https://m3.material.io/foundations/designing/elements) |
| Microsoft | 放大到 400%，頁面要重新排，不能橫向捲動。 [出處](https://fluent2.microsoft.design/accessibility/) |
| IBM | 對話框打開時，焦點放在第一個能輸入的地方。 [出處](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) |
| Atlassian | 焦點框在元件外 2px，圓角也大 2px。 [出處](https://atlassian.design/foundations/radius) |
| Ant Design | 對話框預設可以用 Esc 關掉。 [出處](https://ant.design/components/modal/) |

## 現成的

- 檢查：[checklist.md](../checklist.md)
