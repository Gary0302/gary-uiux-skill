# 動效

> 說得出目的才動：回饋、來去、狀態改變。

## 必守

- **內容本來就看得見，動畫只是加上去的。** 腳本沒跑也要看得到。拿掉進場動畫時，一起拿掉 `opacity: 0`。
- **動畫播到一半，照樣能按、能返回。** 不用 `isAnimating` 擋操作。關閉中的遮罩馬上 `pointer-events: none`。
- **系統開了「減少動態」，就拿掉位移、縮放、視差和自動播放。** 淡入淡出可以留。唯一的載入指示改成慢速，不要定格。
- **自己動超過 5 秒的要能停，一秒不閃超過三次。**

## 預設

- **回饋 120ms，進場 200ms，離場 130ms。** 只有對話框、抽屜、通知可以超過 300ms。
- **只動 `transform` 和 `opacity`。** 不寫 `transition: all`。
- **進場用 ease-out，在畫面上移動用 ease-in-out，持續旋轉用 linear。** 不用 bounce 和 elastic。
- **彈簧只給拖曳或甩動後放開。**
- **會開關的東西用 transition，不用 keyframes。** 中途反悔才會從現在的位置回頭。一秒內切五次來試。
- **進場只移 8–16px，浮層從 0.9 倍開始。** 從打開它的按鈕長出來，不從 0。
- **清單依序出現，間隔 30–50ms，總長 300ms 內。** 重要的字不要依序出現。
- **容器和裡面的東西，只動一個。**
- **一個畫面最多一個無限循環。** 離開畫面或分頁隱藏就暫停。
- **滑入不縮放，按下縮到 0.97。** 滑入效果包在 `@media (hover: hover)`，感應區不動，只動裡面。
- **價錢和年份不用數字滾動。** 滾到一半的價錢就是錯的價錢。
- **焦點框立刻出現。**

## 看情況

| 情況 | 做法 |
|---|---|
| 一天用上百次、用鍵盤打開（⌘K） | 不加動畫 |
| 後台、工具、表單 | 100–200ms 的換色和淡入，沒有進場 |
| 一般產品 | 再加上說明從哪來、往哪去的位移 |
| 行銷頁 | 首屏一個主要動作。不要每一段都淡入上移 |
| 行銷頁上本身是連結的照片 | 圖在固定的框裡慢慢放大到 1.02–1.06 |
| 釘住畫面的捲動故事 | 最多四個螢幕長；手機和「減少動態」時改成一般清單 |
| 公共螢幕、年長的使用者 | 換頁 240–400ms；待機時只留一個慢動作，一圈 2.4 秒以上 |
| 使用者在讀重要內容 | 全部停下來 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 常常重複的操作，一般不加自訂動效。 [出處](https://developer.apple.com/design/human-interface-guidelines/motion) |
| Google | 開了「減少動態」，大幅滑動和縮放改成淡入，關掉視差。 [出處](https://m3.material.io/styles/motion/transitions/applying-transitions) |
| Microsoft | Windows 三種標準時間：250、167、83ms。 [出處](https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing) |
| IBM | 按鈕和開關這類小互動 70ms。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) |
| Atlassian | 一天用幾十次的動效在 150ms 內。 [出處](https://atlassian.design/foundations/motion) |
| Ant Design | 三種時間：狀態改變 0.1 秒、元件內 0.2 秒、對話框 0.3 秒。 [出處](https://ant.design/design.md) |

## 現成的

- 一覽：`find_component.py --kind motion`、`--micro --tier S`
- 細節：[micro-animations.md](../micro-animations.md)、[motion-recipes.md](../motion-recipes.md)、[effects.md](../effects.md)
