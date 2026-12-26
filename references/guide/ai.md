# AI 功能

> 說清楚哪裡是 AI、它在做什麼、怎麼反悔。

## 必守

- **標明哪些內容是 AI 產生的。**
- **會改資料、花錢、對外發送的，先預覽再執行。** 做完能復原。
- **隨時能停，已經產生的留著。**
- **失敗時，打過的提示還在。**
- **收音的動畫只在真的收音時出現。** 示範就標示範。

## 預設

- **說出正在做的那一步，不要只有「思考中」。**
- **重要的回答附來源，點得到原文。**
- **編輯、復原、重試放在結果旁邊。**
- **不確定就說不確定。** 找到的是相近的，就說是相近的。
- **不用 AI 也做得完。**
- **權限分「這一次」和「這個工作階段」，預設最小。**
- **逐字顯示時，人往上捲就不要再拉回底部。**
- **思考球只給 AI 用。** 一般載入用它，會讓人以為有 AI。

## 看情況

| 情況 | 做法 |
|---|---|
| 很快就好 | 只顯示現在的狀態 |
| 要做一陣子 | 列出每一步，細節收合 |
| 圖片正在生成 | 可以慢慢揭開；已經有的圖就直接淡入 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 不讓 AI 自己刪東西或買東西，重要的動作先問。 [出處](https://developer.apple.com/design/human-interface-guidelines/generative-ai) |
| Google | 一定留一條不用 AI 也能完成的路。 [出處](https://pair.withgoogle.com/guidebook/chapters/feedback-and-controls/offer-control-over-the-ai-experience/) |
| Microsoft | AI 代理要做的事，先讓使用者同意或拒絕。 [出處](https://fluent2.microsoft.design/responsible-AI/) |
| IBM | 改過 AI 寫的字，還要能回到 AI 的原文。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) |
| Atlassian | 一直看得出 AI 什麼時候在動作、替誰動作。 [出處](https://atlassian.design/rovo-ui/ai-interaction-guidelines) |
| Ant Design | 慢的工作列出每一步，快的只顯示目前狀態。 [出處](https://x.ant.design/docs/spec/confirm-generation-process/) |

## 現成的

- 一覽：`find_component.py --kind ai`
