# 空狀態與例外頁

> 空的畫面要說下一步。

## 必守

- **「沒有資料」「沒有權限」「載入失敗」是三件事。** 各說各的話，不要都寫「沒有資料」。
- **每個例外頁都有出路。** 至少一個能按的下一步。

## 預設

- **一句標題、一兩句說明、一個按鈕。**
- **沒有結果是答案，不是錯誤。** 用中性色，不抖動、不出聲。
- **重要的說明不要只放在空狀態。** 有了內容，它就不見了。

## 看情況

| 情況 | 做法 |
|---|---|
| 從來沒有資料 | 說這裡會放什麼，給第一步的按鈕 |
| 搜尋或篩選沒結果 | 重複關鍵字，給「清除」 |
| 自己清空的 | 說都完成了，不必再給按鈕 |
| 404 | 說找不到什麼，給搜尋框或常用入口 |
| 403 | 說缺什麼權限、向誰申請、現在用哪個帳號 |
| 500 | 說不是使用者的錯、資料有沒有存下來，給重試 |
| 離線 | 說哪些還能用、恢復後會不會自動同步 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 關鍵資訊不放在空狀態，有內容後就不見了。 [出處](https://developer.apple.com/design/human-interface-guidelines/writing) |
| Google | 空狀態不用驚嘆號，留給真正的成就。 [出處](https://m3.material.io/foundations/content-design/style-guide/grammar-and-punctuation) |
| Microsoft | 說這個畫面可以做什麼，給一個開始的按鈕。 [出處](https://fluent2.microsoft.design/onboarding/) |
| IBM | 只給一個下一步，不要好幾個。 [出處](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) |
| Atlassian | 一到兩句，不用術語。 [出處](https://atlassian.design/foundations/content/designing-messages/empty-state) |
| Ant Design | 使用者自己清空的，說明一下就好，不推下一個動作。 [出處](https://ant.design/docs/spec/research-empty/) |

## 現成的

- 模板：`states`
