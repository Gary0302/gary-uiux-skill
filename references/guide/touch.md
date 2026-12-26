# 觸控與手勢

> 手指比游標粗，也沒有滑入。

## 必守

- **觸控目標至少 44px，網頁的底線是 24px。** 看起來可以小，感應區要夠大。
- **拖曳、滑動、長按能做的事，都有按鈕可以做。**
- **滑入才出現的功能，觸控也找得到。**
- **手指滑過滑桿或輪播，頁面照樣能捲，數值不會變。** 用 `touch-action` 說明它要哪個方向。
- **拖到一半被打斷，也能好好結束。** 處理 `pointercancel`、`lostpointercapture` 和切到別的 App。
- **貼邊的東西避開瀏海和底部橫條。** 用 `env(safe-area-inset-*)`，viewport 要有 `viewport-fit=cover`，否則永遠是 0。

## 預設

- **目標之間留 8px。**
- **看指標放大目標，不看螢幕寬。** `@media (pointer: coarse)`。觸控筆電也很寬。
- **拖的時候緊跟手指，放開才用彈簧。** 彈簧接著放開時的速度。
- **滑動關閉看距離或速度。** 拖過一半，或快速一甩。
- **拉過頭有阻力，不是撞牆。**
- **關掉系統的點擊閃光，自己做按下的樣子。**
- **鍵盤打開時，底部的輸入框不被蓋住。** Android Chrome 用 `interactive-widget=resizes-content`。
- **只在按鈕和頁籤上擋住選取文字。** 地址、單號、錯誤訊息要能複製。
- **不攔截系統手勢。**
- **用真的手機試一次，沒試就說沒試。** 模擬器看不出這些問題。

## 看情況

| 情況 | 做法 |
|---|---|
| 手機上的主要按鈕在頁面裡 | 它捲出畫面後，底部才出現固定的一顆 |
| 手機上選圖片 | 並排，或一列左右滑，選到的看得見 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | 按鈕的感應區一般至少 44×44pt。 [出處](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| Google | 至少 48×48dp，裡面的圖示小也一樣。 [出處](https://m3.material.io/foundations/layout/grids-spacing/density) |
| Microsoft | Windows 用實際大小算：7.5mm 見方，約 40×40px。 [出處](https://learn.microsoft.com/en-us/windows/apps/develop/input/guidelines-for-targeting) |
| IBM | 可以按的圖示至少 44px。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) |
| Atlassian | 按鈕或連結裡的圖示至少 24×24px。 [出處](https://atlassian.design/components/icon/usage) |
| Ant Design | 放大的是感應區，不是按鈕本身。 [出處](https://ant.design/docs/spec/lightweight/) |

## 現成的

- 一覽：`find_component.py "拖曳"`
- 細節：[platforms.md](../platforms.md)
