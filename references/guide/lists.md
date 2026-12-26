# 表格與清單

> 先決定人是來比較、掃過，還是細看。

## 必守

- **表頭是真的表頭。** `<th scope>`，排序中的欄標 `aria-sort`。
- **每一列的按鈕，名稱要帶上那一列。** 「編輯 王小明」，不是二十個「編輯」。

## 預設

- **數字靠右、小數位一致，文字靠左，表頭跟著內容。**
- **主要連結放在名稱上，可以點的是整格。** 不要整列綁點擊。
- **勾選後，工具列換成批次操作，並寫出選了幾筆。**
- **篩選放在表格上方，套用中的看得到、能一個一個移除。**
- **新的出現在最上面，並短暫標示。** 有人正在讀，就先收在「3 則新的」後面。
- **移除的立刻讓出位置。** 一邊淡出，其他的一邊補上。
- **時間、狀態、操作欄不換行。**
- **斑馬紋只給很密的表。**
- **不滿一頁，就不顯示分頁。**
- **清單先用距離分開，一屏最多七條線。** 四欄以上的表格例外。
- **虛擬捲動的列沒有進場動畫。**

## 看情況

| 情況 | 做法 |
|---|---|
| 要比較 | 表格 |
| 要快速掃過 | 清單 |
| 要突顯每一個 | 卡片 |
| 手機上的資料表 | 在框裡橫向捲動並固定第一欄，或改成清單 |
| 手機上比較方案 | 一個方案一塊，不橫向捲 |
| 超過約 50 列、列裡有圖或按鈕 | 虛擬捲動。純文字可以到 200 列 |
| 只看最新的 | 載入更多 |
| 要回到特定位置 | 分頁 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 窄欄位把刪節號放中間，頭尾都看得到。 [出處](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) |
| Google | 表格和常變動的數字用等寬數字。 [出處](https://m3.material.io/styles/typography/applying-type) |
| Microsoft | 欄位之間有關係，就用表格，不用清單。 [出處](https://fluent2.microsoft.design/components/web/react/core/list/usage/) |
| IBM | 太長的欄名換成兩行，再截斷，滑入看全文。 [出處](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) |
| Atlassian | 每一列的「編輯」都要說出是哪一列。 [出處](https://atlassian.design/components/dynamic-table/usage) |
| Ant Design | 數字靠右，小數位數一致。 [出處](https://ant.design/docs/spec/alignment/) |

## 現成的

- 模板：`data-table`、`sortable-list`、`kanban-board`
- 一覽：`find_component.py --kind list`
