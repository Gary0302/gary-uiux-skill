# 對話框與浮層

> 能不打斷，就不打斷。

## 必守

- **焦點進得去、留在裡面，Escape 關得掉，關掉後回到原按鈕。**
- **對話框裡不再開對話框。**
- **選單和提示不能被外框裁掉。** 放到頂層：`popover`、`<dialog>` 或 portal。用最後一列試。
- **重要的資訊不能只放在滑入提示裡。** 觸控看不到。

## 預設

- **按鈕重複標題的動詞。** 標題「刪除 3 張發票？」，按鈕「刪除 3 張發票」。
- **要先處理才能繼續的，才暗化背景。** 側邊面板不用。
- **從哪裡來，就往哪裡走。** 滑動關閉也是同一個方向。
- **打開時，頁面不橫跳。** `html` 加 `scrollbar-gutter: stable`。
- **捲到底，不帶動後面的頁面。** `overscroll-behavior: contain`。
- **多步驟的流程用頁面，不用對話框。**

## 看情況

| 情況 | 做法 |
|---|---|
| 一定要先決定才能繼續 | 對話框 |
| 刪除，能復原 | 直接做，給「復原」 |
| 刪除，不能復原 | 先確認，寫出會刪掉什麼；影響重大的要輸入名稱 |
| 看詳情，不到一屏 | 原地展開 |
| 看詳情，超過一屏 | 抽屜 |
| 要分享，或要做很久 | 獨立的頁面 |
| 要連續看很多筆 | 左右雙欄 |
| 一句補充 | 文字提示；裡面有按鈕或連結就用彈出面板 |
| 手機 | 底部抽屜。新專案用 Base UI 的 Drawer，已經用 Vaul 就沿用 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 能復原的常見動作不跳警告，刪除郵件也一樣。 [出處](https://developer.apple.com/design/human-interface-guidelines/alerts) |
| Google | 對話框最多兩個動作。 [出處](https://m3.material.io/components/dialogs/guidelines) |
| Microsoft | 能復原就提供復原，不用確認。 [出處](https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics) |
| IBM | 使用者沒預期的時候，不要打開對話框。 [出處](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs) |
| Atlassian | 對話框裡不再打開對話框。 [出處](https://atlassian.design/components/modal-dialog/usage) |
| Ant Design | 主要動作會刪東西時，按鈕寫出後果：「刪除／取消」。 [出處](https://ant.design/docs/spec/buttons/) |

## 現成的

- 模板：`popover`、`tooltip`
- 一覽：`find_component.py --kind overlay`
- 細節：[components.md](../components.md)
