# 文字與格式

> 用使用者的話，寫事實和動作。

## 必守

- **不捏造數字、客戶和見證。** 不知道就留空，並說明。
- **同一個價格、時間、地址，整頁只有一種寫法。**
- **翻譯整句，不拼接片段。** 每種語言的語序不同。

## 預設

- **同一件事用同一個詞。**
- **錯誤說怎麼修，不責怪、不道歉。**
- **省略人已經知道的。** 欄位叫「姓名」，就不用寫「請輸入姓名」。
- **「我的」和「你的」不混用。**
- **英文只有第一個字大寫。** Sentence case：標題、按鈕、選單都一樣。
- **0 和 1 也要通順。** 英文複數用 `Intl.PluralRules`。
- **只看標題，也讀得懂整頁。**
- **台灣用全形標點和「」『』。**
- **數字和日期交給 `Intl`。** `Intl.NumberFormat`、`Intl.DateTimeFormat`、`Intl.RelativeTimeFormat`。
- **靜態頁面寫完整日期，在瀏覽器裡才換成「上週」。** 不然會過期。

## 看情況

| 情況 | 做法 |
|---|---|
| 時間 | 寫相對的：5 分鐘前、昨天、上週、2 週前、上個月 |
| 日子本身是重點（截止、預約、帳單） | 寫日期，近的兩個一起：「下週三（12/30）」 |
| 完整的時間 | `2026-12-26 14:08`，放在詳情裡 |
| 金額 | `NT$1,200`；有好幾種貨幣就寫代碼 |
| 沒有值 | 表格寫 `--`；卡片裡的選填欄位整行不顯示 |
| 個資 | 手機 `0912***678`，卡號只留末四碼 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 介面裡不說「我們」：寫「無法載入內容」。 [出處](https://developer.apple.com/design/human-interface-guidelines/writing) |
| Google | 會打開對話框的按鈕不加刪節號。 [出處](https://m3.material.io/foundations/content-design/style-guide/grammar-and-punctuation) |
| Microsoft | 內文裡 0 到 9 用文字，10 以上用數字。 [出處](https://learn.microsoft.com/en-us/style-guide/numbers) |
| IBM | 欄位名稱一到三個詞。 [出處](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) |
| Atlassian | 錯誤訊息不用「請」和「抱歉」。 [出處](https://atlassian.design/foundations/content/designing-messages/error-messages) |
| Ant Design | 「我的」和「你的」不混在同一句。 [出處](https://ant.design/docs/spec/copywriting/) |

## 現成的

- 細節：[type-details.md](../type-details.md)
