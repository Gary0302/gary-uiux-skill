# 表單

> 問得少，擋得少，錯了告訴人怎麼修。

## 必守

- **每個欄位都有看得見的標籤。** placeholder 只放格式範例，一打字就不見了。
- **失敗時，填過的都還在。**
- **錯誤寫在欄位下面：原因加怎麼修。** 「日期要像 2026-12-26」。用 `aria-describedby` 連到欄位。
- **伺服器確認了，才說成功。** `mailto:` 表單不能寫「已送出」。
- **不擋貼上、密碼管理器和自動填入。** `type`、`inputmode`、`autocomplete` 都要設。
- **輸入法選字時，Enter 不送出。** 檢查 `event.nativeEvent.isComposing`。

## 預設

- **單欄，由上往下。** 相關的短欄位才並排。
- **離開欄位才檢查，報過錯之後邊打邊檢查。** 空的必填欄位等送出才報。
- **錯誤不只一個，最上面放摘要並移過去。** 每一項連到欄位。`<form>` 加 `noValidate`。
- **留好錯誤那一行的位置。** 錯誤出現時，按鈕才不會被推走。
- **多數必填就標「選填」，多數選填才標「必填」。**
- **寬鬆接收。** 去掉頭尾空白，忽略空格、連字號、括號。
- **問過的不再問。** 詢問、預約表單最多六欄。
- **長表單自動存草稿。** 有沒存的變更，才在離開時問。
- **帳號和驗證碼關掉自動大寫、自動校正。**
- **抖動只給密碼和驗證碼，一次就好。**
- **設定頁只選一種：立即生效，或按儲存。**

## 看情況

| 情況 | 做法 |
|---|---|
| 2–5 個選項，選一個 | 單選鈕，全部看得到 |
| 6–15 個選項 | 下拉 |
| 超過 15 個 | 可搜尋的下拉 |
| 可以選好幾個 | 核取方塊，按儲存才生效 |
| 馬上生效的開或關 | 切換開關 |
| 不需要精準的數值 | 滑桿，旁邊配數字輸入 |
| 設定項目很多 | 7 項以下不分組，7–15 項分組，更多用頁籤 |
| 同樣的資料要填好幾筆 | 3 欄內直接列，5 欄內用可編輯表格，8 欄內用折疊面板，更多用抽屜 |
| 內容很長 | 分成 2–5 步，能返回，送出前能檢查 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 必填欄位填完之前，「下一步」不能按。 [出處](https://developer.apple.com/design/human-interface-guidelines/entering-data) |
| Google | 錯誤放在原本說明的位置，下面的欄位就不會跳。 [出處](https://m3.material.io/components/text-fields/guidelines) |
| Microsoft | 必要的說明放在標籤或說明文字，不放 placeholder。 [出處](https://fluent2.microsoft.design/components/web/react/core/field/usage/) |
| IBM | 離開欄位就檢查。 [出處](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) |
| Atlassian | 只用一欄，用放大鏡的人可能看不到第二欄。 [出處](https://atlassian.design/components/form/usage) |
| Ant Design | 設定頁 7 項以下不分組，7–15 項分組，更多用頁籤。 [出處](https://ant.design/docs/spec/research-form/) |

## 現成的

- 模板：`form-field`、`otp-form`、`date-picker`、`file-upload`
- 一覽：`find_component.py --kind form`
- 細節：[components.md](../components.md)
