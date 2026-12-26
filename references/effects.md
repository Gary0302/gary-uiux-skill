# 效果元件：來源怎麼選

按鈕、開關、狀態這類小動作看 micro-animations.md，那裡有清單與分級。這份講來源、授權、安裝，以及背景與首屏這類大效果。

這些來源提供的是「記憶點」，不是產品的骨架。先把沒有任何動畫的版面做到能用，再決定要不要加一個。

## 1. 先決定要不要

照順序問，任何一題答否就不加：
1. 這是對外頁面、展示頁，或一個值得慶祝的瞬間？後台、表單、表格不加。
2. 它在幫忙說明產品是什麼，還是只在填空？填空就刪。
3. 拿掉之後層級還在嗎？不在的話先修版面。
4. 一個畫面區域只有一個效果？相鄰元素不疊兩個。

等待時間對照：

| 等多久 | 放什麼 |
|---|---|
| 不到 3 秒 | 不加效果，照 [guide/loading.md](guide/loading.md) |
| 3 秒以上 | 文字說明正在做什麼，可加正在工作的那個元素的狀態（`border-beam`）；AI 才用 `thinking-orbs` |
| 很久 | 可取消，或讓使用者先離開，完成後通知 |

## 2. 來源比較

| 來源 | 數量 | 強項 | 授權 | 能不能放進你要賣的模板或元件庫 |
|---|---|---|---|---|
| Motion Primitives | 33 | 安靜的介面動效：文字、對話框、折疊、頁籤底。沒處理減少動態，要包 `MotionConfig` | MIT（beta） | 可以 |
| Cult UI | 137 | 有質感的卡片、按鈕、AI 輸入框、裝置外框 | MIT | 可以 |
| Libraries.dev 函式庫 | 9 | AI 介面：思考、語音、光束、生成圖片 | MIT | 可以 |
| Animate UI | 78（含元件與配方） | 把 shadcn / Radix / Base UI 直接變成有動效的版本 | MIT + Commons Clause | 不行 |
| React Bits | 242 | 背景、文字、微互動，種類最多 | MIT + Commons Clause | 不行 |
| Magic UI | 80 | 行銷頁的文字、光束、跑馬燈、裝置外框，種類集中好找 | MIT | 可以 |
| Aceternity UI | 115 免費 | 行銷頁大效果：3D 卡、光束、視差 | 自訂授權 | 不行，也不能做成主題販售 |

- 用在自己的網站、App、客戶專案（含商用）：七個都可以。
- 要做成元件庫、模板、主題來賣或再散布：只用 MIT 的四個。搜尋時加 `--license mit`。
- Libraries.dev 的「模型」（Magnetic UI、Voice position、Mood recognition）另有授權：非商用免費，商用上架要付費方案。
- 因為授權，本 skill 只收這些來源的索引與安裝指令，不附 React Bits、Animate UI、Aceternity 的原始碼。

## 3. 取得方式

```bash
# 先搜尋（784 筆，本機模板排最前）
python3 scripts/find_component.py "標題文字進場"

# Motion Primitives
npx shadcn@latest add "https://motion-primitives.com/c/text-effect.json"
# Cult UI（@cult-ui 已在 shadcn 登錄，免設定；可先 view 再裝）
npx shadcn@latest view @cult-ui/prompt-composer
npx shadcn@latest add @cult-ui/prompt-composer
# Magic UI（@magicui 已在 shadcn 登錄）
npx shadcn@latest add @magicui/border-beam
# React Bits：<元件>-<TS|JS>-<TW|CSS>，大小寫要完全一樣
npx shadcn@latest add https://reactbits.dev/r/SplitText-TS-TW
# Aceternity：安裝名和網址常不同（頁面 3d-card-effect → @aceternity/3d-card），先開頁面抄指令
npx shadcn@latest add @aceternity/3d-card
# Libraries.dev：每個效果一個 npm 套件，React 18+
npm i border-beam thinking-orbs
```

Animate UI v2 有三條路，選第一個符合的：
```bash
# A. shadcn 專案：用 CLI 換掉底層 import，不要手改
npm i @animate-ui/react motion
npx @animate-ui/cli@latest animate dialog --dry-run   # 先預覽
npx @animate-ui/cli@latest animate dialog
# B. 直接用 Radix / Base UI：只換 import 來源，API 相同
#    '@radix-ui/react-dialog' → '@animate-ui/react/primitives/radix-ui/dialog'
# C. 背景、部分按鈕、圖示：npx shadcn@latest add @animate-ui/backgrounds-stars
```
換完後把原本的 `animate-in / fade-* / zoom-*` class 拿掉，否則兩套動畫一起跑。

## 4. 依用途挑

| 想要 | 先看 |
|---|---|
| 標題逐字、逐行進場 | Motion Primitives `text-effect`；React Bits `SplitText`、`BlurText` |
| 捲動時區塊出現 | Motion Primitives `in-view`；Animate UI `Effects` |
| 頁籤或導覽的滑動底色 | Motion Primitives `animated-background`；Animate UI `Highlight` |
| 卡片展開成完整內容 | Motion Primitives `morphing-dialog`；Cult UI `expandable` |
| AI 對話輸入框 | Cult UI `prompt-composer`；`border-beam` 標示進行中 |
| AI 思考中、搜尋中 | `thinking-orbs`（有 searching、listening 等狀態） |
| 語音輸入 | `voice-glow`（輸入框）、`voice-ring`（整頁） |
| 圖片生成占位 | `img-fx` |
| 首屏背景 | React Bits Backgrounds；Animate UI `backgrounds-*`。只在該區塊內，不要固定全螢幕 |
| 裝置外框放截圖 | Cult UI `mac-screen`、`apple-iphone-17-pro`；Aceternity `macbook-scroll` |
| 前後對照 | Motion Primitives `image-comparison`；Aceternity `compare` |

## 5. 裝完一定要檢查

- 讀進來的原始碼：依賴了什麼（gsap、three、ogl 都不小）、有沒有寫死顏色。顏色改接語意 token，深淺色都看過。
- 主要文字在 JS 載入前就看得到。首屏標題不要從透明開始。
- 開「減少動態效果」：還看得到內容、不動。Motion Primitives 與部分 Cult UI 要先照 micro-animations.md 第 4 節設定。畫布與 `requestAnimationFrame` 迴圈要自己停。
- 離開畫面、切到別的分頁時迴圈會停。
- 375px 寬與中階手機上不卡。WebGL 效果一頁最多一個，並準備靜態替代。
- 卡片效果不能取代按鈕：該有的連結與焦點樣式還在。
