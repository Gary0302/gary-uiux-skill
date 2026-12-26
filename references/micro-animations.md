# 微動畫：清單與分級

微動畫 = 使用者做了一件事，或狀態變了，介面用不到一秒的動作回應。這裡是挑過的 176 個。
要不要動、時間與曲線看 [guide/motion.md](guide/motion.md)；自己寫看 [motion-recipes.md](motion-recipes.md)；大型背景與首屏效果看 [effects.md](effects.md)。
全部現成元件（不只微動畫）用同一套分級：`find_component.py --list`。

## 目錄
1. 分級標準
2. 最小組合：先裝這些
3. 同功能擇一
4. 減少動態：一定要做的設定
5. 清單（11 組）

## 1. 分級標準

| 級 | 意思 | 用量 | 數量 |
|---|---|---|---|
| **S 放心用** | 有明確功能、看久不煩、後台也能用 | 不限 | 38 |
| **A 重點用** | 有功能，但存在感較強，或要多做一件事 | 一個流程 1–2 個 | 68 |
| **B 看場合** | 行銷頁、品牌時刻、一次性的慶祝 | 一頁一個 | 56 |
| **C 慎用** | 新奇為主、干擾操作，或很吃效能 | 作品集、活動頁 | 14 |

級別先看用途，再用下列條件封頂：
- 沒有自己處理「減少動態」，但外層一個設定就能補 → 最高 A
- 沒處理，外層設定也補不了 → 最高 B
- 用到 WebGL 或物理引擎 → 最高 B
- 改掉系統游標、躲開滑鼠、干擾閱讀 → C

級別說的是「多常可以用」，不是做得好不好。C 級放在對的地方很出色，放在結帳頁就是災難。

**減少動態**欄：內建 = 原始碼有處理；需設定 = 照第 4 節包一層；不支援 = 要自己關掉。
**查證**：70 個在瀏覽器裡實際跑過，標 ●；其餘 106 個只讀過原始碼或官方文件。索引裡不在這份清單的元件，級別只依名稱與說明判斷，「查證」欄寫「依說明」，用之前先打開頁面看過。

## 2. 最小組合

新產品從這八個開始，多數產品到這裡就夠了：

| 時刻 | 用 |
|---|---|
| 按下按鈕 | Animate UI `Button`，或 CSS `active:scale-[0.97]` |
| 送出中到成功 | `status-button` 配方 |
| 複製 | Cult UI `copy-button` |
| 載入 | `states.tsx` 骨架 |
| 完成、可復原 | `toaster.tsx` |
| 展開、頁籤、對話框 | Animate UI CLI 一次換好 shadcn 元件 |
| 清單增減 | `list` 配方 |
| 欄位出錯 | `field-error` 配方 |

再依產品加一組：AI 產品加 `ThinkingOrb` 與 `ThoughtLine`；社群加 `PulseHeart`；有數字變動加 `stat.tsx`；手機為主加 `SwipeRow`。

## 3. 同功能擇一

同一件事在各家都有，整個產品只選一個：

| 功能 | 預設選 | 只能用 MIT 時 | 其餘不要再裝 |
|---|---|---|---|
| 數字滾動 | `stat.tsx`（NumberFlow） | 同左 | `Sliding Number`、`CountUp`、`rolling-number`、`sliding-number`、`animated-number` |
| 通知 | `toaster.tsx`（sonner） | 同左 | `halo-toast`、`SwipeToast` |
| 導覽的滑動底色 | Animate UI `Highlight` | `animated-background` | |
| 分段控制 | Animate UI `toggle-group` | `halo-segmented` | `RubberSegment`、`JellyRadio` |
| 複製按鈕 | `copy-button` | 同左 | `Copy Button` |
| 驗證碼 | `otp-form.tsx` | 同左 | `CodeSlots`、`Input OTP` |
| 展開收合 | Animate UI `accordion` | `disclosure` | |
| 文字光掃 | `Shimmering Text` | `text-shimmer` | `ShinyText` |
| 輪播詞 | `Rotating Text` | `text-loop` | `RotatingText` |

## 4. 減少動態：一定要做的設定

用了 Motion Primitives，或 Cult UI 裡標「需設定」的元件，就在 App 最外層包一次：

```tsx
import { MotionConfig } from 'motion/react'

<MotionConfig reducedMotion="user">{children}</MotionConfig>
```

實測（系統開啟減少動態）：
- Motion Primitives 33 個元件的原始碼都沒有處理。不包的話 `transition-panel` 照樣滑動；包了之後位移完全停止，`disclosure` 直接到位。
- 用彈簧數值驅動的元件，包了也沒用：實測 `sliding-number` 仍會滾動；`animated-number`、`rolling-number`、`magnetic`、`tilt`、`spotlight`、`image-comparison` 的原始碼是同一種寫法。這些標「不支援」，改用別的，或自己用 `useReducedMotion()` 關掉。
- Animate UI 與 React Bits 微互動的原始碼都有處理，不必包。

React Bits 微互動另外兩件事：預設配色是深色底，淺色頁要傳顏色，否則 `SpringCheck`、`BranchedMenu` 會整個看不見；`RubberSegment`、`WarmTooltip` 必須給 `items` 或子元素才會顯示。

## 5. 清單

取得方式：`python3 scripts/find_component.py "名稱"`。只列某一級：`--micro --tier S`。只列 MIT：加 `--license mit`。
「配方」是 Animate UI skill 裡的範例寫法，不是套件：`npx skills add imskyleen/animate-ui` 之後讀對應檔案。「元件」用 `npx @animate-ui/cli@latest animate <名稱>` 換上，需要 React 19 與 Motion 14 以上。

### 按鈕與動作（21）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `Button` ● | Animate UI | 按下時輕縮，放開彈回 | 內建 | 全站按鈕都能用 |
| S | `Copy Button` ● | Animate UI | 複製後圖示換成勾 | 內建 | 複製要有文字版通知給螢幕閱讀器 |
| S | `copy-button` ● | Cult UI | 複製後圖示換成勾，已含播報 | 內建 | MIT，shadcn 專案首選 |
| S | `status-button`（配方） | Animate UI | 送出 → 進行中 → 成功或失敗，按鈕寬度跟著文字變 | 內建 | 配方，照抄到自己的按鈕 |
| A | `HoldButton` ● | React Bits | 長按填滿才執行 | 內建 | 給不可復原的操作；另留一條不用長按的路 |
| A | `FuseButton` ● | React Bits | 做完後「復原」隨引線燒完消失 | 內建 | 取代確認對話框的好選擇 |
| A | `SlideCommit` ● | React Bits | 滑到底才確認，接著轉圈、完成 | 內建 | 手機付款、開鎖；桌面不要用 |
| A | `FoldSend` ● | React Bits | 紙飛機折好飛出，失敗給重試 | 內建 | 傳訊息、寄信 |
| A | `PulseHeart` ● | React Bits | 按讚收縮、變色、數字跟著動 | 內建 | 社群內容 |
| A | `Icon Button` | Animate UI | 收藏時噴出小粒子 | 內建 | 只在「變成已收藏」時噴 |
| A | `Theme Toggler` | Animate UI | 深淺色切換，整頁擦過去 | 內建 | 一次性的愉悅，放設定裡 |
| B | `Ripple Button` | Animate UI | 從點擊處擴散水波 | 內建 | Material 風格才搭 |
| B | `Liquid Button` | Animate UI | 滑入時由下往上填色 | 內建 | 行銷頁主按鈕 |
| B | `Flip Button` | Animate UI | 翻到背面 | 內建 | 背面文字要一樣讀得到 |
| B | `halo-button` | Cult UI | 漸層光邊、文字逐字換、載入中 | 內建 | 漸層很搶眼，一頁一顆 |
| B | `border-beam-button` | Cult UI | 光點繞邊框 | 需設定 | 給「正在做事」的按鈕，不是裝飾 |
| B | `family-button` | Cult UI | 浮動按鈕展開成面板 | 需設定 | 手機主要動作 |
| B | `neumorph-button` | Cult UI | 軟陰影按壓感 | 需設定 | 對比常不夠，自己量 |
| B | `metal-button` | Cult UI | 液態金屬外圈 | 需設定 | WebGL，一頁一顆 |
| C | `SlingButton` ● | React Bits | 像彈弓往後拉再放開送出 | 內建 | 好玩，但沒有人猜得到 |
| C | `FlyingButton` ● | React Bits | 噴煙起飛 | 內建 | WebGL，22KB，只適合活動頁 |

### 開關、選擇、輸入（22）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `switch`（元件） ● | Animate UI | 滑塊滑動並微微拉長 | 內建 | shadcn 用 CLI 換上，API 不變 |
| S | `checkbox`（元件） ● | Animate UI | 填色後勾自己畫出來 | 內建 | shadcn 用 CLI 換上，API 不變 |
| S | `radio-group`（元件） | Animate UI | 圓點彈入 | 內建 | shadcn 用 CLI 換上，API 不變 |
| S | `slider`（元件） | Animate UI | 點一下，滑塊滑到該處 | 內建 | shadcn 用 CLI 換上，API 不變 |
| S | `toggle-group`（元件） | Animate UI | 選取底色在選項間滑動 | 內建 | shadcn 用 CLI 換上，API 不變 |
| S | `Input OTP` | Animate UI | 數字彈入格子，焦點框滑動 | 內建 | input-otp 直接替換；或用模板 otp-form |
| S | `SpringCheck` ● | React Bits | 填色、打勾、劃掉文字同一個彈簧 | 內建 | 待辦清單。預設白字，淺色頁要設 color |
| S | `SquishSwitch` ● | React Bits | 滑塊隨速度拉長、撞邊壓扁 | 內建 | 可拖可點可鍵盤 |
| A | `RubberSegment` ● | React Bits | 分段控制，滑塊像橡皮筋拉過去 | 內建 | 2–5 個選項 |
| A | `GlideSelect` ● | React Bits | 選單從角落彈出，底色滑動 | 內建 | 選項少的小選單 |
| A | `PeekRating` ● | React Bits | 星星像波浪抬起，點下彈一下 | 內建 | 評分 |
| A | `ScrubField` ● | React Bits | 左右拖動數字，點一下可打字 | 內建 | 設計工具、參數面板 |
| A | `TimeWheel` ● | React Bits | 慣性滾輪選時間 | 內建 | 手機；桌面給輸入框 |
| A | `TrimRange` ● | React Bits | 拖把手裁切波形並試聽 | 內建 | 影音工具 |
| A | `CodeSlots` ● | React Bits | 驗證碼格子彈入 | 內建 | 已有模板時不需要 |
| A | `halo-segmented` | Cult UI | 分段控制，彈簧滑塊 | 內建 | Base UI 專案；光邊可關 |
| A | `halo-switch` | Cult UI | 開關，觸控範圍有加大 | 內建 | Base UI 專案 |
| A | `halo-input` | Cult UI | 聚焦時邊框漸亮 | 內建 | 漸層換成品牌色 |
| B | `JellyRadio` ● | React Bits | 被選的膨脹，把旁邊擠開 | 內建 | 娛樂型產品 |
| B | `WakeSlider` ● | React Bits | 細條滑桿，拖快會起浪 | 內建 | 音量、強度這類不必精準的值 |
| B | `CometDial` ● | React Bits | 轉盤，拖動帶彗星尾 | 內建 | 音樂、智慧家庭。預設近白色 |
| B | `halo-search` | Cult UI | 光邊搜尋框，佔位字逐字進出 | 內建 | 含 shader |

### 等待與進度（12）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `states` ● | 本機模板 | 骨架，形狀和內容一致 | 內建 | 預設選這個 |
| S | `progress`（元件） | Animate UI | 進度條用彈簧前進 | 內建 | 有百分比就用它 |
| S | `skeleton`（配方） | Animate UI | 骨架淡出、內容淡入，不跳動 | 內建 | 配方 |
| S | `StatusMark` ● | React Bits | 待辦圈 → 進度弧 → 打勾 | 內建 | 任務列表的狀態圖示 |
| A | `halo-progress` | Cult UI | 有進度與無進度兩種 | 內建 | 漸層條換品牌色 |
| A | `Motion Grid` | Animate UI | 點陣小動畫表示狀態 | 內建 | 離開畫面會停 |
| A | `Shimmering Text` | Animate UI | 文字上有光掃過 | 內建 | 「思考中」一行字 |
| A | `text-shimmer` | Motion Primitives | 文字上有光掃過 | 需設定 | MIT 版的同類 |
| A | `BorderBeam` | Libraries.dev | 光繞著正在工作的元素走 | 內建 | 等超過 3 秒才用 |
| B | `SloshGauge` ● | React Bits | 液面晃動的量表 | 內建 | WebGL；容量、額度展示 |
| B | `ImageGeneration` | Libraries.dev | 圖片生成的占位與顯影 | 不支援 | 沒有處理減少動態，要自己關 |
| B | `RefineFrame` ● | React Bits | 圖片一階一階變清楚 | 內建 | WebGL；生成圖片專用 |

### 通知與徽章（8）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `toaster` ● | 本機模板 | 進場堆疊、滑掉、進行中變成功 | 內建 | sonner |
| S | `count-badge`（配方） | Animate UI | 未讀數字變動時滾一下 | 內建 | 配方 |
| A | `halo-toast` | Cult UI | sonner 外觀加強版 | 內建 | 全站一套，不要和 toaster 並存 |
| A | `halo-badge` | Cult UI | 徽章寬度跟著內容變，含狀態點 | 內建 |  |
| A | `SwipeToast` ● | React Bits | 下滑關閉，細引線顯示剩餘時間 | 內建 | 手機 |
| A | `banner`（配方） | Animate UI | 橫幅展開時把頁面推下去 | 內建 | 配方；全站公告 |
| B | `BellToggle` ● | React Bits | 按下鈴鐺搖、文字換成已開啟 | 內建 | 訂閱通知那一刻 |
| B | `dynamic-island` | Cult UI | 動態島，內容變形切換 | 需設定 | 模仿 iOS，網頁上多半多餘 |

### 數字與文字變化（21）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `stat` ● | 本機模板 | 數字滾動，強制要有對照 | 內建 | NumberFlow |
| S | `Sliding Number` ● | Animate UI | 每位數像里程表滾動 | 內建 | 已用 NumberFlow 就不用 |
| S | `swap`（配方） | Animate UI | 圖示或標籤原地替換，帶輕微模糊 | 內建 | 配方；播放/暫停、展開/收合 |
| A | `Counting Number` | Animate UI | 從 0 數到目標 | 內建 | 只在第一次進畫面時 |
| A | `Swapping Text` | Animate UI | 標籤逐字換成新值 | 內建 | 私人 → 公開 |
| A | `Morphing Text` | Animate UI | 共用的字母滑到新位置 | 內建 | 按鈕文字改變 |
| A | `text-morph` | Motion Primitives | 共用的字母滑到新位置 | 需設定 | MIT 版的同類 |
| A | `KeyReveal` ● | React Bits | 遮蔽值逐字顯示並可複製 | 內建 | API 金鑰 |
| A | `CountUp` | React Bits | 數字往上數 | 內建 | 功能同 NumberFlow，擇一 |
| B | `sliding-number` ● | Motion Primitives | 每位數滾動 | 不支援 | 減少動態時仍會動，改用 NumberFlow |
| B | `rolling-number` | Cult UI | 每位數滾動 | 不支援 | 減少動態時仍會動，改用 NumberFlow |
| B | `animated-number` | Motion Primitives | 數字漸變 | 不支援 | 減少動態時仍會動，改用 NumberFlow |
| B | `Rotating Text` | Animate UI | 同一位置輪播幾個詞 | 內建 | 首屏一處；完整句子要能讀到 |
| B | `text-loop` | Motion Primitives | 同一位置輪播幾個詞 | 需設定 | 首屏一處；完整句子要能讀到。MIT |
| B | `Rolling Text` | Animate UI | 字母翻牌 | 內建 |  |
| B | `Highlight Text` | Animate UI | 螢光筆劃過 | 內建 | 文章重點，一段一次 |
| B | `text-scramble` | Motion Primitives | 亂碼跳成正確文字 | 需設定 | 科技感用爛了，想清楚再用 |
| B | `DecryptedText` | React Bits | 亂碼解密 | 內建 | 科技感用爛了，想清楚再用 |
| B | `TextType` | React Bits | 打字機 | 內建 | 不要用在必讀內容 |
| C | `ScrambledText` | React Bits | 游標經過就打亂文字 | 內建 | 干擾閱讀 |
| C | `GlitchText` | React Bits | 色版錯位抖動 | 內建 | 對前庭敏感的人不友善 |

### 展開、切換、浮層（24）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `accordion`（元件） ● | Animate UI | 高度展開，內容不跳 | 內建 | shadcn 用 CLI 換上 |
| S | `tabs`（元件） ● | Animate UI | 指示條滑動，面板交替 | 內建 | shadcn 用 CLI 換上 |
| S | `dialog`（元件） ● | Animate UI | 置中淡入，關閉較快 | 內建 | shadcn 用 CLI 換上 |
| S | `popover`（元件） ● | Animate UI | 從觸發按鈕長出來 | 內建 | shadcn 用 CLI 換上 |
| S | `dropdown-menu`（元件） ● | Animate UI | 從觸發按鈕長出來，選項底色滑動 | 內建 | shadcn 用 CLI 換上 |
| S | `Auto Height` ● | Animate UI | 容器高度跟著內容 | 內建 | 錯誤訊息、可增減欄位 |
| S | `WarmTooltip` ● | React Bits | 第一個等一下，之後立即出現 | 內建 | 工具列 |
| A | `Highlight` | Animate UI | 一塊底色在項目間滑動 | 內建 | 導覽、清單 |
| A | `animated-background` | Motion Primitives | 一塊底色在項目間滑動 | 需設定 | MIT 版的同類 |
| A | `disclosure` ● | Motion Primitives | 展開收合 | 需設定 | MIT 版的 accordion |
| A | `transition-panel` ● | Motion Primitives | 面板左右換頁 | 需設定 | 步驟、頁籤內容 |
| A | `morphing-popover` | Motion Primitives | 按鈕變形成浮層 | 需設定 | 快速新增、回饋表單 |
| A | `morphing-dialog` | Motion Primitives | 縮圖放大成詳情 | 需設定 | 作品、商品 |
| A | `popover-form` | Cult UI | 按鈕變形成表單，送出後顯示成功 | 需設定 | 意見回饋 |
| A | `direction-aware-tabs` | Cult UI | 內容依方向滑入 | 需設定 |  |
| A | `Bottom Navigation` | Animate UI | 底部列底色滑動，下捲時縮小 | 內建 | 手機 App |
| A | `expanding-card`（配方） | Animate UI | 卡片長成完整頁面 | 內建 | 配方 |
| A | `Avatar Group` | Animate UI | 重疊頭像，滑到的抬起 | 內建 |  |
| A | `BranchedMenu` ● | React Bits | 樹狀選單，線條描到所選項 | 內建 | 文件目錄。預設白字，淺色頁要設 color |
| B | `toolbar-expandable` | Motion Primitives | 工具列展開更多 | 需設定 |  |
| B | `dock` | Motion Primitives | 滑近放大 | 不支援 | 桌面玩具感，不適合主導覽 |
| B | `family-drawer` | Cult UI | 抽屜內多層切換，高度跟著變 | 需設定 | 手機錢包類流程 |
| B | `morph-surface` | Cult UI | 小按鈕長成輸入面板 | 需設定 |  |
| B | `FlipCard` ● | React Bits | 卡片 3D 翻面 | 內建 | 記憶卡、方案比較 |

### 清單與拖曳（11）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `sortable-list` ● | 本機模板 | 拖曳時其他列讓位 | 內建 | dnd-kit |
| S | `kanban-board` ● | 本機模板 | 跨欄拖曳 | 內建 | dnd-kit |
| S | `list`（配方） | Animate UI | 新增滑入、刪除淡出、空隙合起來 | 內建 | 配方 |
| S | `reorder`（配方） | Animate UI | 重新排序時滑到新位置 | 內建 | 配方 |
| A | `filter-grid`（配方） | Animate UI | 篩選後卡片移到新位置 | 內建 | 配方；超過 30 張就關掉 |
| A | `swipe-row`（配方） | Animate UI | 滑動刪除 | 內建 | 配方；要有按鈕替代 |
| A | `SwipeRow` ● | React Bits | 滑開露出動作，滑到底刪除 | 內建 | 已含鍵盤 |
| A | `Pinned List` | Animate UI | 釘選時滑到上方那組 | 內建 |  |
| C | `FolderFloat` ● | React Bits | 便條從資料夾彈出漂浮 | 內建 | 物理引擎 |
| C | `Shredder` ● | React Bits | 拖進碎紙機切成條 | 內建 | 有趣，但刪除不該要拖曳 |
| C | `TearTicket` ● | React Bits | 撕票根 | 內建 | 活動、票券頁的彩蛋 |

### 表單流程（6）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `field-error`（配方） | Animate UI | 錯誤訊息展開，欄位輕晃一次 | 內建 | 配方；晃動不能是唯一提示 |
| S | `form-steps`（配方） | Animate UI | 步驟左右換頁，焦點移到新步驟 | 內建 | 配方 |
| S | `otp-form` ● | 本機模板 | 錯誤時抖動、清空、重新聚焦 | 內建 | input-otp |
| S | `file-upload` ● | 本機模板 | 拖入變色、進度、完成 | 內建 | react-dropzone |
| A | `wizard-expandable` | Cult UI | 多步驟在原地展開 | 內建 | 可要求先驗證 |
| A | `halo-dropzone` | Cult UI | 拖入時邊框走光 | 內建 | 需要效果較強時 |

### AI 介面（17）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| A | `LatticeLoader` ● | React Bits | 點陣波動加碼錶 | 內建 | 代理執行中 |
| A | `ThoughtLine` ● | React Bits | 思考步驟展開，完成後收成一行 | 內建 |  |
| A | `CallChip` ● | React Bits | 工具呼叫：計時、變綠或抖紅 | 內建 | 淺色頁文字會看不見，要設 color |
| A | `AgentGate` ● | React Bits | 允許一次、這個對話、拒絕 | 內建 | 權限請求 |
| A | `RewriteDiff` ● | React Bits | 逐字看改寫，接受或拒絕 | 內建 |  |
| A | `GhostComplete` ● | React Bits | 灰字建議，Tab 接受 | 內建 |  |
| A | `MentionDeck` ● | React Bits | @ 選人、檔案、代理 | 內建 |  |
| B | `PromptBar` ● | React Bits | 整組輸入框：來源、指令、模型 | 內建 | WebGL；整組換才划算 |
| A | `SourceStack` ● | React Bits | 引用來源疊起來，點開看 | 內建 |  |
| A | `ContextMeter` ● | React Bits | 用量環，展開看組成 | 內建 |  |
| A | `VoicePill` ● | React Bits | 麥克風展開成聲波 | 內建 |  |
| A | `ThinkingOrb` | Libraries.dev | 點狀球體：思考、搜尋、聆聽 | 內建 | 等 2 秒以上才用 |
| A | `VoiceBeam` | Libraries.dev | 隨聲音發光 | 內建 | 語音輸入框 |
| B | `AgentRelay` ● | React Bits | 分派任務的線路圖 | 內建 | 說明頁，不是狀態 |
| B | `SignalOrb` ● | React Bits | 會聽會想會說的球 | 內建 | WebGL；語音整頁 |
| B | `VoiceRing` | Libraries.dev | 整頁語音光環 | 內建 | WebGL |
| B | `BotAvatar` | Libraries.dev | 有表情的機器人頭像 | 內建 | WebGL；一頁一個 |

### 進場與捲動（12）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| S | `Fade` | Animate UI | 捲到時淡入 | 內建 | 不移動，最安全 |
| S | `Scroll Fade` | Animate UI | 可捲動區的邊緣淡出 | 內建 | 提示還有更多 |
| A | `Effects` | Animate UI | 一組元素依序進場 | 內建 | 間隔 30–50ms |
| A | `Scroll Progress` | Animate UI | 閱讀進度條 | 內建 | 長文 |
| A | `in-view` | Motion Primitives | 捲到時播一次 | 需設定 | MIT |
| A | `animated-group` | Motion Primitives | 一組元素依序進場 | 需設定 | MIT |
| B | `text-effect` | Motion Primitives | 標題逐字、逐詞進場 | 需設定 | 首屏標題不要從透明開始 |
| B | `SplitText` | React Bits | 標題拆字進場 | 內建 | gsap |
| B | `BlurText` | React Bits | 由模糊變清楚 | 內建 |  |
| B | `AnimatedContent` | React Bits | 滑入、擦入、傾斜 | 內建 | gsap |
| B | `ScrollExpand` | React Bits | 圖片隨捲動放大到滿版 | 內建 |  |
| B | `LogoLoop` | React Bits | 標誌跑馬燈 | 內建 | 滑入暫停；先看 anti-slop L3、L14 |

### 滑鼠互動與裝飾（22）

| 級 | 名稱 | 來源 | 做什麼 | 減少動態 | 注意 |
|---|---|---|---|---|---|
| A | `Image Zoom` | Animate UI | 放大滑鼠所在處 | 內建 | 商品圖 |
| A | `hover-video-player` | Cult UI | 滑入播放預覽 | 內建 | 觸控要有播放鍵 |
| B | `image-comparison` | Motion Primitives | 拖拉比較前後 | 不支援 | 要補鍵盤操作 |
| B | `FocusLens` ● | React Bits | 放大鏡，邊緣有折射 | 內建 | WebGL |
| B | `Tilt` | Animate UI | 卡片朝滑鼠傾斜 | 內建 | 觸控無效 |
| B | `Magnetic` | Animate UI | 按鈕被滑鼠吸過去 | 內建 | 主按鈕一顆 |
| B | `Shine` | Animate UI | 光掃過 | 內建 |  |
| B | `Particles` | Animate UI | 噴一圈粒子 | 內建 | 完成、達標那一刻 |
| B | `Click` | Animate UI | 點擊處出現效果 | 內建 |  |
| B | `ClickSpark` | React Bits | 點擊火花 | 內建 |  |
| B | `GlareHover` | React Bits | 滑入反光 | 內建 |  |
| B | `StarBorder` | React Bits | 星光繞邊 | 內建 |  |
| B | `border-trail` | Motion Primitives | 光點繞邊 | 需設定 |  |
| B | `spotlight` | Motion Primitives | 光跟著滑鼠 | 不支援 |  |
| B | `glow-effect` | Motion Primitives | 彩色光暈 | 需設定 | 多半會踩到 anti-slop V7 |
| C | `Cursor` | Animate UI | 自訂游標 | 內建 | 多人協作標示他人游標時才合理 |
| C | `TargetCursor` | React Bits | 準星游標咬住目標 | 內建 | 改掉系統游標會傷害操作 |
| C | `SplashCursor` | React Bits | 流體墨水跟著滑鼠 | 內建 | GPU 很重 |
| C | `BlobCursor` | React Bits | 液態金屬游標 | 內建 | 三維套件 |
| C | `DodgeField` ● | React Bits | 元素會躲開滑鼠 | 內建 | 只能是彩蛋，絕不放在功能上 |
| C | `PaperCrumple` ● | React Bits | 圖片揉成紙團 | 內建 | 三維套件 |
| C | `ElectricBorder` | React Bits | 電流邊框 | | 內建 |  |
