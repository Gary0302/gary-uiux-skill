# 搜尋與指令

> 一打字就有結果；沒有結果，也有下一步。

## 必守

- **沒有結果，要說搜了什麼、怎麼放寬。** 重複關鍵字，給「清除」或替代項目。
- **舊的請求不能蓋掉新的結果。** 打下一個字，就取消上一次。
- **返回結果頁，關鍵字和篩選都還在。**

## 預設

- **邊打邊出結果。** 輸入法選字的時候先不要搜。
- **點進去就給最近搜尋和常用項目。**
- **標出符合的字。**
- **容許錯字、全形半形、簡體繁體。**
- **搜尋框可以沒有看得見的標籤。** 但要有圖示、placeholder 和 `aria-label`。
- **全站只有一個搜尋，位置固定。**
- **⌘K 不加動畫，第一項預先選好。**

## 看情況

| 情況 | 做法 |
|---|---|
| 知道名字 | 自動完成 |
| 不知道名字 | 篩選和瀏覽 |
| 寬螢幕 | 右上角或正中央，寬度夠看到整句 |
| 手機 | 頁首放圖示，或放到底部拇指碰得到的地方 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 有一個清楚的地方，能搜尋整個 App。 [出處](https://developer.apple.com/design/human-interface-guidelines/searching) |
| Google | 小視窗的搜尋佔滿畫面，大一點的用停靠的面板。 [出處](https://m3.material.io/components/search/guidelines) |
| Microsoft | 一點進搜尋框就顯示最近的主題。 [出處](https://fluent2.microsoft.design/components/web/react/core/searchbox/usage/) |
| IBM | 一定要顯示找到幾筆，0 筆也要。 [出處](https://www.carbondesignsystem.com/building-blocks/core/patterns/search) |
| Atlassian | 沒有結果的訊息語氣中性，但要說下一步。 [出處](https://atlassian.design/components/empty-state/usage) |
| Ant Design | 還在打字，就列出符合的結果。 [出處](https://ant.design/docs/spec/reaction/) |

## 現成的

- 模板：`command-menu`
- 一覽：`find_component.py "搜尋"`
