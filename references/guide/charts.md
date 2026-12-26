# 數字與圖表

> 每張圖回答一句話。寫不出那句話，就不要這張圖。

## 必守

- **不捏造數字。** 沒有資料就留空，並說明。
- **長條圖從 0 開始。**
- **不只靠顏色分辨。** 直接標名稱，或加形狀、線型。
- **篩選後，用原始數量重算比率。** 分母是 0 也要處理，最後才四捨五入一次。
- **有表格，或一句文字摘要。**

## 預設

- **那句話就是圖的標題。** 「九月起退貨變多」，不是「退貨趨勢」。
- **每個數字都有對照。** 目標、上一期，或正常範圍。
- **寫出單位、時間範圍、資料來源和更新時間。**
- **格線淡，資料深。** 要講的那條 2.5–3px 用強調色，其他用細灰線。
- **顏色最多 5–6 種，其餘併成「其他」。**
- **線不多，名稱直接標在旁邊。** 不用讓人來回對圖例。
- **沒有證據就寫「之後」，不寫「因為」。**
- **數字真的變了才動。** 重新整理兩次，不應該再畫一遍。
- **進度條最多填到 100%，數字照實寫。** 試 142%、-3%、總數是 0。
- **超過 1,000 個點，先彙總。**

## 看情況

| 情況 | 做法 |
|---|---|
| 看趨勢 | 折線 |
| 比大小 | 長條 |
| 看占比 | 長條，或 5 類以內的圓餅 |
| 一個重要的數字 | 大字加對照，再配一條小走勢 |
| 儀表板 | 5–9 塊：先摘要，再篩選，再細節 |
| 地圖 | 用比率不用總數，不用彩虹色階，保留圖資來源 |
| 拿不準用哪種圖 | `search.py "trend over time" --domain chart` |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 長條圖從 0 開始比較好，才能比高度。 [出處](https://developer.apple.com/design/human-interface-guidelines/charts) |
| Google | 圖表背後的資料也要給：CSV 或無障礙的表格。 [出處](https://m3.material.io/blog/data-visualization-accessibility) |
| Microsoft | 少於八類才用圓餅圖。 [出處](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips) |
| IBM | 缺的時段不用猜的數字補。 [出處](https://www.carbondesignsystem.com/building-blocks/data-visualization/axes-and-labels) |
| Atlassian | 顏色最多 5–6 種，其餘併成一類。 [出處](https://atlassian.design/foundations/color/data-visualization-color) |
| Ant Design | 儀表板先摘要，再篩選，細節需要時才看。 [出處](https://ant.design/docs/spec/visualization-page/) |

## 現成的

- 模板：`stat`
- 一覽：`find_component.py --kind data`
