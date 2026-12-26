# 載入與等待

> 短的等待不要提，長的等待要說清楚，還要能離開。

## 必守

- **每個會抓資料的區塊都有載入、空、錯誤三種樣子。**
- **不假裝進度，也不壓住已經好的結果。** 進度條要連到真的進度。
- **超過 10 秒，或不知道要多久，就要能離開或取消。** 好了再通知。
- **逾時要說發生什麼、給重試，填過的還在。**
- **一塊壞了，其他照常。** 只有那一塊顯示重試。

## 預設

- **晚 0.3 秒才顯示載入，出現後至少留 0.5 秒。** 不然只會閃一下。
- **骨架和真的內容同形狀、同行高、同列數。** 不和轉圈一起用。
- **重新整理、篩選、換頁時，舊資料留著。** 旁邊標示更新中。
- **幾乎一定成功的動作，先更新畫面。** 按讚、勾選、排序。失敗就還原並說明。錢和不能復原的動作不要這樣做。
- **先到的先顯示，不等全部到齊。**
- **滑入或聚焦連結時，就先載入下一頁。**
- **一個畫面最多一個轉圈。**
- **載入中、過期、沒有、零，要有四種樣子。** 不要都是一條橫線。
- **骨架的光很淡，掃一次停一下。** 掃 1.4 秒、停 0.8 秒，一組共用一道光。

## 看情況

| 情況 | 做法 |
|---|---|
| 不到 0.3 秒 | 什麼都不顯示 |
| 0.3–1 秒 | 按下的那個控制項顯示進行中 |
| 1–3 秒，知道版面 | 骨架 |
| 1–3 秒，不知道版面 | 一個小動畫，加一句在等什麼 |
| 3–10 秒 | 真的進度；沒有就寫現在做到哪一步 |
| 相機或裝置正在啟動 | 蓋一張設計過的畫面，真的好了才打開 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 不要把轉圈中途換成進度條，形狀變了很干擾。 [出處](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) |
| Google | 200ms 內不顯示；5 秒內用載入指示，更久用進度。 [出處](https://m3.material.io/components/progress-indicators/guidelines) |
| Microsoft | 1 秒內不顯示，閃一下會讓人困惑。 [出處](https://fluent2.microsoft.design/wait-ux/) |
| IBM | 等超過 3 秒才用轉圈。 [出處](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines) |
| Atlassian | 預期超過 1 秒才用轉圈，一頁最多一個。 [出處](https://atlassian.design/components/spinner/usage) |
| Ant Design | 載入很久就要能取消。 [出處](https://ant.design/docs/spec/feedback/) |

## 現成的

- 模板：`states`、`file-upload`
- 一覽：`find_component.py --kind loading`
- 細節：[motion-recipes.md](../motion-recipes.md)
