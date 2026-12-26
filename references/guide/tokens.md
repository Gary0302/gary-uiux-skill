# 設計系統

> 名稱說用途，不說長相。

## 必守

- **專案已經有設計系統，就用它的。** 不另起一套，不平行加第二組變數。
- **元件裡只出現語意名稱。** `bg-primary`、`text-muted-foreground`，不寫 `#0f766e`，也不寫 `gray-500`。

## 預設

- **分三層：原始值、語意、元件。** `teal-700` → `--primary` → `--button-bg`。第三層需要才加。
- **名稱在明暗兩種主題都一樣，只有值不同。**
- **依意思挑，不要因為顏色剛好一樣就拿來用。** 換主題時會壞。
- **字級、圓角、間距、時間也都從尺度裡挑。** 要加一級，就真的加進去。
- **曲線只要兩條：進場一條、移動一條。** 抽屜可以另外有 `cubic-bezier(0.32, 0.72, 0, 1)`。
- **混灰色用 OKLab，不用 OKLCH。** OKLCH 混近灰色會偏粉紅。

## 看情況

| 情況 | 做法 |
|---|---|
| 全新的專案 | 引入 `tokens.css` 和 `typography.css` |
| shadcn 專案 | 只引入 `shadcn-bridge.css`，補上它沒有的變數 |
| 有自己的設計系統 | 把模板的 class 換成專案的名稱 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 系統色只用在它名稱說的用途，分隔線的顏色不拿來寫字。 [出處](https://developer.apple.com/design/human-interface-guidelines/color) |
| Google | 三層：參考、系統、元件。 [出處](https://m3.material.io/foundations/design-tokens/overview) |
| Microsoft | 第二層的別名給原始值一個意思。 [出處](https://fluent2.microsoft.design/design-tokens/) |
| IBM | 名稱在每個主題都一樣，只有值會變。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) |
| Atlassian | 依意思選，因為顏色剛好一樣就選，換主題會壞。 [出處](https://atlassian.design/foundations/tokens/design-tokens) |
| Ant Design | 改一個種子值，相關的顏色會自動算出來。 [出處](https://ant.design/docs/react/customize-theme/) |

## 現成的

- 變數：`assets/styles/tokens.css`、`shadcn-bridge.css`
- 掃描：`scripts/scan_ui.py --only color`
