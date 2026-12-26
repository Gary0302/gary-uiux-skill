# 圖示

> 圖示是幫人認出東西的，不是裝飾。

## 必守

- **只有圖示的按鈕要有名稱。** 加 `aria-label`，滑過顯示文字提示。旁邊已經有字的圖示就 `aria-hidden`。

## 預設

- **整個產品一套圖示，線寬和填色方式一致。** 沒有既有的就用 `lucide-react`。
- **尺寸只用 16、20、24。** 行內圖示和文字同色。
- **圖示對齊文字本身，不是對齊行高的框。** 偏 1.5px 就看得出來。
- **不用 emoji 或 → ✓ ★ 這類字元當圖示。**
- **五秒想不到合適的圖示，就用文字。**
- **不要每個標題前面放一個，也不要放進彩色方塊。**
- **品牌標誌用官方檔案。** 不改色、不變形。
- **一排標誌依形狀調大小。** 寬的看寬度，高的看高度。全部等高，方的會特別大。

## 看情況

| 情況 | 做法 |
|---|---|
| 手機底部列 | 圖示加文字，選取的用實心 |
| 不常見的動作 | 圖示加文字，或只用文字 |
| 工具列上人人都懂的動作 | 只放圖示，加提示 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 圖示和旁邊的字一樣粗，除非要強調其中一個。 [出處](https://developer.apple.com/design/human-interface-guidelines/icons) |
| Google | 標準圖示畫在 24×24dp，用 100% 大小檢查。 [出處](https://m3.material.io/styles/icons/designing-icons) |
| Microsoft | 實心圖示表示已選取。 [出處](https://fluent2.microsoft.design/iconography/) |
| IBM | 圖示和旁邊的字置中對齊。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) |
| Atlassian | 五秒想不到合適的圖示，多半就是圖示說不清楚。 [出處](https://atlassian.design/components/button/icon-button/usage) |
| Ant Design | 只有圖示的按鈕要有文字提示。 [出處](https://ant.design/docs/spec/buttons/) |

## 現成的

- 查圖示：`vendor/ui-ux-pro-max/scripts/search.py "關鍵字" --domain icons`
