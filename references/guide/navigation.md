# 導覽

> 任何時候都知道自己在哪、怎麼回去。

## 必守

- **標出目前的位置。** `aria-current="page"`，加底色或字重。
- **重要的畫面都有自己的網址。** 篩選和分頁也寫進網址。
- **返回時，捲動位置、篩選、輸入都還在。**
- **固定的頁首經過每一種背景都看得清楚。** 慢慢捲完整頁，看圖示有沒有在哪一段消失。

## 預設

- **名稱用使用者要做的事。** 「開立與催收」，不是「總覽、分析、報表」。
- **頂部 2–7 項，手機底部最多 5 項。**
- **層級三層內，寧可寬而淺。** 常用的事兩步內到得了。
- **同一層級只有一種導覽。** 側欄和底部列不要並存。
- **沒有目的地的項目不放。**
- **頁籤只在同一個脈絡裡切換，內容就地換掉。** 不左右滑，頁籤沒有前後順序。
- **登出、刪除帳號和一般項目分開。**
- **說明、客服在每一頁的同一個位置。**
- **換語言留在同一頁、同一段。** 篩選和打到一半的字都不變。
- **點標誌回首頁。**

## 看情況

| 情況 | 做法 |
|---|---|
| 寬螢幕、項目超過六個 | 側欄 |
| 寬螢幕、項目少 | 頂部一排 |
| 手機 | 底部列放最上層，其餘收進抽屜 |
| 平板 | 窄側欄；主要按鈕留在選單旁，不收進去 |
| 三層以上 | 麵包屑。其他導覽已經說清楚就省略 |
| 2–5 個同級選項、一行放得下 | 分段控制，選取的底色可以滑動 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | iPhone 和 iPad 先考慮分頁列，再考慮側欄，內容空間比較大。 [出處](https://developer.apple.com/design/human-interface-guidelines/sidebars) |
| Google | 底部導覽列放三到五個目的地。 [出處](https://m3.material.io/components/navigation-bar/guidelines) |
| Microsoft | 導覽超過兩層就加麵包屑。 [出處](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics) |
| IBM | 次要項目超過五個，或常常切換，就用左側面板。 [出處](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines) |
| Atlassian | 頁籤在同一個脈絡裡切換，不帶人去別的頁面。 [出處](https://atlassian.design/components/tabs/usage) |
| Ant Design | 頂部選單放二到七項。 [出處](https://ant.design/docs/spec/navigation/) |

## 現成的

- 模板：`app-shell`、`command-menu`
- 一覽：`find_component.py --kind nav`
