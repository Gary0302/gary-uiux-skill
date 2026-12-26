# 回饋與通知

> 結果看得到，就不用再說一次。

## 必守

- **錯誤和需要處理的事，不會自己消失。**
- **變化也要說給螢幕閱讀器聽。** `role="status"`，緊急的用 `role="alert"`。說完整的句子：「購物車有 3 件」。
- **真的失敗了，就停下所有循環動畫。** 還在轉，看起來就像還在試。
- **關掉聲音、畫面變灰階，還分得出成功和失敗。**

## 預設

- **成功：一個勾、一句話，就繼續。** 不用人按「確定」，不撒彩帶。
- **通知停 4 秒，字多就久一點。** 中文每個字約 0.25 秒。裡面有「復原」就再久一點。
- **說出是哪一件事。** 「重試 3 張照片」，不是「重試」。
- **還不知道結果，就說「確認中」。** 那既不是成功，也不是失敗。
- **狀態放在它說明的東西旁邊。**
- **一次只有一個橫幅。**
- **紅點和提示只留給現在就要處理的事。**
- **任何暫時的提示，至少停 1 秒。**

## 看情況

| 情況 | 做法 |
|---|---|
| 欄位填錯 | 欄位下面 |
| 整頁都受影響 | 頁首的橫幅，不自動消失 |
| 做好了，或可以復原 | 通知 |
| 失敗，要處理 | 就地顯示，附重試 |
| 要先決定才能繼續 | 對話框 |
| 長流程結束 | 獨立的結果頁 |
| 背景作業好了 | 通知，並留在通知中心 |
| 公共螢幕、看板 | 不用通知，換整個畫面的狀態 |
| 掃描到東西 | 鎖定、打勾、一聲、一句話，0.6 秒內往下走 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 重要的動作才確認成功；人只需要知道什麼時候失敗。 [出處](https://developer.apple.com/design/human-interface-guidelines/feedback) |
| Google | 有按鈕的通知會一直留著，直到使用者處理。 [出處](https://m3.material.io/components/snackbar/guidelines) |
| Microsoft | 同時最多四個通知。 [出處](https://fluent2.microsoft.design/components/web/react/core/toast/usage/) |
| IBM | 有按鈕的通知，留到使用者關掉。 [出處](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications) |
| Atlassian | 重大警告和錯誤不能自己消失。 [出處](https://atlassian.design/components/flag/usage) |
| Ant Design | 訊息 3 秒就消失，所以重要的失敗要用對話框。 [出處](https://ant.design/docs/spec/feedback/) |

## 現成的

- 模板：`toaster`
- 一覽：`find_component.py --kind status`
- 細節：[motion-recipes.md](../motion-recipes.md)
