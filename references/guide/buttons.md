# 按鈕

> 一個畫面一個主要按鈕，字寫清楚按下去會怎樣。

## 必守

- **按鈕用 `<button>`，連結用 `<a>`。** 不用 `<div onClick>`，鍵盤按不到。
- **送出中不能再送一次。** 請求進行時擋住，後端用冪等鍵。

## 預設

- **一個畫面一個主要按鈕。** 分不出哪個主要，就全部用次要樣式。
- **寫動作加對象：「開立發票」。** 不寫「確定」「送出」「了解更多」。
- **送出鈕保持可按，按下再說缺什麼。**
- **真的要停用，旁邊說得出原因。**
- **「儲存、儲存中、已儲存」寬度不變。** 用最長的字決定寬，載入圖示疊在上面。
- **設最小寬，不設固定寬。** 翻譯後大約長 30%。
- **狀態做齊：預設、滑入、聚焦、按下、停用、進行中、選取。**
- **按下 100ms 內有反應，放開才執行，滑開就取消。**
- **危險的動作和一般動作分開，不用主要樣式。**
- **同一個動作一屏只出現一次。** 頁內的按鈕看得到時，頁首那顆收起來。
- **複製鈕要處理失敗。** 失敗就選取文字讓人自己複製；成功的勾留 2 秒。

## 看情況

| 情況 | 做法 |
|---|---|
| 單頁表單 | 主要按鈕靠左，對齊欄位 |
| 對話框 | 主要按鈕靠右 |
| 返回、上一步 | 放左邊 |
| 要花時間，做完還留在原頁 | 按鈕自己變成進度，再變成勾；失敗就退回並在旁邊說原因 |
| 不能復原的小動作 | 按住約 2 秒才執行，放開 0.2 秒退回 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 會刪除的按鈕不當主要按鈕，就算它最常被按。 [出處](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| Google | 填滿的按鈕少用，一頁最好只有一個。 [出處](https://m3.material.io/components/buttons/guidelines) |
| Microsoft | 關掉錯誤訊息的按鈕不寫「OK」。 [出處](https://fluent2.microsoft.design/components/web/react/core/button/usage/) |
| IBM | 整頁的設計，主要按鈕放左邊。 [出處](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines) |
| Atlassian | 避免停用按鈕，保持可按，讓驗證說明還缺什麼。 [出處](https://atlassian.design/components/button/usage) |
| Ant Design | 不確定用哪種樣式，就用預設按鈕。 [出處](https://ant.design/docs/spec/buttons/) |

## 現成的

- 一覽：`find_component.py --kind button`
- 細節：[micro-animations.md](../micro-animations.md)
