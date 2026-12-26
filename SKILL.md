---
name: gary-uiux-skill
description: 做任何前端介面時使用：網頁、儀表板、後台、App 畫面、表單、表格、⌘K、驗證碼、輪播、拖曳、日期、上傳、通知、浮層、配色、色票、深色模式、微動畫、動效、UX 流程、中英排版。先用成熟開源元件與現成模板，不重造輪子；也用於挑選微動畫、規劃或檢查 UX、審查介面、去除 AI 罐頭感、把手刻元件換成套件。只要會產生或修改看得見的介面就用，即使使用者沒提到設計。不用於純後端、資料管線或簡報。Use for any visible interface work such as web pages, dashboards, apps, forms, tables, colour, dark mode, motion, UX review, replacing hand-built widgets with libraries. Not for back-end code, data pipelines or slides.
---

# gary-uiux-skill：先找現成的

先用現成的，再談設計，最後才寫新程式碼。

手刻一個下拉選單看起來五十行，實際還要處理焦點、鍵盤、捲動定位、觸控、輸入法和螢幕閱讀器。成熟套件花了好幾年補這些洞。省下來的力氣用在只有這個產品才需要的地方：內容、流程、狀態。

回覆和介面文案都用使用者的語言；模板附的是繁體中文，產品是別的語言就一起翻譯，包含 `aria-label`、日期與數字的地區設定。

這份 skill 內的程式碼路徑都相對於本檔所在資料夾。執行指令時用完整路徑，工作目錄留在使用者的專案。

## 最高原則：不浪費使用者的注意力

設計的目標是讓人憑直覺就會用，花最少的注意力。**做不到就是 bug**，和功能壞掉同等級，要修好才能交，不能當成風格問題或留到之後打磨。其他規則和這節衝突時，以這節為準。

**一、加任何元素、任何一個字之前先問：在這個畫面，使用者需要它嗎？多常需要？**

| 在這個畫面 | 怎麼處理 |
|---|---|
| 幾乎每次來都要看或要用 | 直接放在畫面上 |
| 需要，但一週只用一兩次 | 移到別處：詳情、選單、設定、⌘K，入口找得到就好 |
| 平常不用，發生時一定要知道（錯誤、扣款、不可復原） | 發生的當下才出現 |
| 說不出誰、什麼時候需要 | 刪掉 |

拿不準就先不放。一個畫面只有一個最顯眼的東西；紅點、動畫、提示只留給現在就要處理的事。顏色也一樣：大部分用中性色，鮮豔只給那一處（`references/color.md`）。

**二、讓人看一眼就懂，不必換算。** 時間寫「上週」「2 週前」，不寫一長串日期（規則在 `references/interaction.md` 第 7 節）。其他內容也一樣，直接給結論：寫「還剩 3 天」，不要讓人自己拿日期去減。

**三、從 A 畫面到 B 畫面必須順。** 不能延遲、卡住、空白，也不能停在一個等待畫面。A 和 B 各自再精緻，中間轉得差，整個設計就是有 bug。做法與驗證在 `references/motion.md` 第 6 節。

## 每次都照這個順序

1. **看專案**。讀 `package.json`、`components.json`、樣式 token、一個相鄰的畫面。既有的框架、元件、命名、設計系統優先於本 skill 的任何建議。
2. **判斷是哪種工作**：新做、審查、打磨、換輪子。流程與輸出格式在 `references/workflows.md`。只要求審查時不改檔。
3. **寫下三行**：誰、要完成什麼、怎麼知道做完。接著列出這個畫面打算放的每個元素和每句話，逐一過「最高原則」的表，過不了的現在就拿掉。牽涉流程、入口、第一次使用、搜尋或 AI 時，讀 `references/ux.md`。
4. **列出需要的互動元件，逐一找現成的**。
   ```bash
   python3 <skill>/scripts/find_component.py "拖放上傳"
   ```
5. **先做能用的版本**：真實內容、所有狀態、沒有動畫。
6. **再決定配色、風格與動效**。配色照 `references/color.md`：一個品牌色、其餘中性，用 `scripts/color.py` 展開色階並算對比。微動畫從 S 級開始挑，其餘查下方對應的參考檔。
7. **檢查**：跑 `scripts/scan_ui.py`，照 `references/checklist.md` 實際操作一遍（換畫面要真的切過，截圖看不出來），P0 沒過不交，回報測了什麼、沒測什麼。

## 找元件的順序

第一個符合就停：

專案已有 → 原生 HTML → 專案元件系統的 CLI（有 `components.json` 就用 shadcn）→ `assets/templates/` → `assets/upstream/` → 底層套件 → 自己寫

使用者沒有要求加依賴時，先說會加什麼、為什麼，再裝。他指定了套件就直接裝。自己寫的條件在 `references/components.md` 第 5 節。

## 模板

15 個可直接複製的 React 19 + Tailwind v4 元件，繁中介面，含鍵盤操作、錯誤與空狀態。全部對照套件實際版本做過型別檢查，並在瀏覽器裡操作過。純 HTML 或其他框架的專案不要為了模板引入 React：照規則用原生元素（`<dialog>`、`popover`、`<details>`），行為以模板的程式碼為準。

| 檔案 | 用途 | 依賴 |
|---|---|---|
| `app-shell.tsx` | 側欄加頁首的產品外框，手機變抽屜 | lucide-react |
| `command-menu.tsx` | ⌘K：子頁面、遠端搜尋、中文關鍵字 | cmdk |
| `data-table.tsx` | 排序、搜尋、分頁、勾選、批次、欄位顯示 | @tanstack/react-table 9 |
| `form-field.tsx` | 標籤、說明、錯誤關聯；錯誤摘要 | 無 |
| `otp-form.tsx` | 驗證碼：自動送出、重新聚焦、重寄倒數 | input-otp |
| `date-picker.tsx` | 單日（可打字）與區間（快捷鍵） | @daypicker/react、date-fns |
| `file-upload.tsx` | 拖放、貼上、進度、取消、重試 | react-dropzone |
| `sortable-list.tsx` | 拖曳排序，附上移下移按鈕 | @dnd-kit/react、@dnd-kit/helpers |
| `kanban-board.tsx` | 跨欄拖曳，附「移到」選單，取消會還原 | 同上加 @dnd-kit/dom、@dnd-kit/abstract |
| `carousel.tsx` | 輪播，預設不自動播放 | embla-carousel-react@8、embla-carousel-autoplay@8 |
| `stat.tsx` | 會變動的數字，強制要有對照 | @number-flow/react |
| `popover.tsx`、`tooltip.tsx` | 浮層、文字提示 | @floating-ui/react |
| `toaster.tsx` | 通知：可復原刪除、錯誤重試、進度 | sonner |
| `states.tsx` | 空、錯誤、骨架 | 無 |

使用步驟：
1. 複製需要的檔案，連同 `cn.ts`（依賴 clsx、tailwind-merge）。檔案之間的相依：`date-picker → popover`，`data-table → states`。
2. 樣式三選一：
   - 沒有語意 token 的專案：引入 `assets/styles/tokens.css` 與 `typography.css`。
   - **shadcn 專案：只引入 `assets/styles/shadcn-bridge.css`**，補上模板用到而 shadcn 沒有的變數，不要引入 tokens.css。
   - 有自己的 token：把 class 換成專案的名稱。
3. 用專案的套件管理器安裝表中依賴，圖示用 lucide-react。
4. 改文案、改 props 名稱以符合專案慣例。不是 React 專案就只借行為與狀態設計，用該框架的對應套件（多數有 Vue、Svelte 版）。

`assets/upstream/` 是各套件官方範例（MIT），需要特定變化時用：三種 ⌘K 主題、19 種驗證碼、縮圖與滾輪式輪播、倒數與按讚數、樹狀拖曳、虛擬捲動表格、進階篩選表格。清單與注意事項在 `assets/upstream/README.md`。

## 微動畫分級

176 個現成微動畫，依「多常可以用」分級：

| 級 | 用在哪 | 用量 |
|---|---|---|
| **S 放心用** | 任何介面，包括後台 | 不限 |
| **A 重點用** | 重要的那一步 | 一個流程 1–2 個 |
| **B 看場合** | 行銷頁、慶祝時刻 | 一頁一個 |
| **C 慎用** | 作品集、活動頁 | 使用者點名才用 |

```bash
python3 <skill>/scripts/find_component.py --micro --tier S          # 列出某一級
python3 <skill>/scripts/find_component.py "送出 按鈕" --tier S,A     # 依用途找
```

工具介面只從 S 選，A 要說得出理由。同功能只裝一個，選哪個照 `references/micro-animations.md` 第 3 節。用到 Motion Primitives 時，先照第 4 節包 `MotionConfig`，否則系統開了「減少動態」它照樣會動。

## 參考檔：需要時才讀

| 正在做 | 讀 |
|---|---|
| 裝或改任何互動元件 | `references/components.md`（只讀該套件那段） |
| 流程、資訊架構、首次使用、搜尋、付款、AI、例外頁 | `references/ux.md`（UX 總入口） |
| 按鈕、開關、狀態、清單的小動作 | `references/micro-animations.md`（清單與分級） |
| 換頁、開關面板、畫面之間的轉場 | `references/motion.md` 第 6 節 |
| 背景、首屏、文字大效果 | `references/effects.md`，再看 `motion.md` |
| 字級、行高、欄寬、中英混排、文案 | `references/typography.md` |
| 間距、欄格、響應式、溢出、各平台 | `references/layout.md` |
| 配色、色階、對比、狀態色、深色模式 | `references/color.md` |
| 圖示、圖片、風格方向 | `references/visual.md` |
| 表單、回饋、導覽、表格、圖表、鍵盤 | `references/interaction.md` |
| 看起來像 AI 做的 | `references/anti-slop.md` |
| 要簡報、審查報告、打磨步驟 | `references/workflows.md` |
| 準備交付 | `references/checklist.md` |
| 查來源、授權、取捨理由 | `references/sources.md` |

## 設計資料庫

`vendor/ui-ux-pro-max` 可以查 80 種風格、194 組產品配色、74 組字體配對、25 種圖表、105 個圖示、GSAP 片段與 23 種技術棧的建議。

```bash
S=<skill>/vendor/ui-ux-pro-max/scripts/search.py
python3 $S "nutrition app calm" --design-system -p "專案名"       # 整套方向
python3 $S "nutrition app calm" --design-system --tokens css      # 直接輸出 CSS 變數
python3 $S "trend over time" --domain chart                       # 單一問題
python3 $S "form validation" --stack nextjs                       # 技術棧寫法
```

查詢用英文、2–5 個詞、一個重點。查不到就換一次說法，仍沒有就直說沒有依據，不要編。它給的是候選：和使用者需求、專案既有設計、`anti-slop.md`、`components.md` 衝突時，以後者為準。它的 TanStack Table 範例還是 v8。

## 已經裁決的衝突

來源之間互相矛盾的地方，一律照這裡：

| 題目 | 說法 | 採用 |
|---|---|---|
| 內文字級 | 14 / 15 / 16 | 工具 14、一般 15、長文 16；手機輸入框至少 16 |
| 行高 | 1.5、1.6、1.75 | 介面 1.6，中文長文 1.75 |
| 間距基準 | 4 或 8 | 8 為主，允許 2、4、6、12、20 |
| 動效 | 完全不用位移，或到處用彈簧 | 依畫面：工具只換色與淡入；行銷頁才有進場（`motion.md`） |
| hover 縮放 | 禁止，或 1.05 | 不用。按下可縮到 0.97 |
| 圓角 | 最多 8 / 10 / 12 | 控制項 8，容器 10，不超過 12 |
| 頁籤滑動底色 | 禁止，或推薦 | 工具介面用底線；消費型產品可用 |
| 字體 | 只准一種，或鼓勵襯線配對 | 工具一種；品牌頁可有第二種，但要說得出理由 |
| 襯線、置中首屏、便當格 | 禁止，或可以 | 看內容真假，照 `anti-slop.md` 的「不算」條件 |
| 對比 | 4.5:1 或 7:1 | 4.5:1 為底線，長文盡量 7:1 |
| 強調色用量 | 60-30-10，或幾乎全中性 | 60-30-10 是起點，10% 是上限，工具介面更少 |
| 灰色與陰影 | 純灰、純黑，或帶色相 | 帶一點品牌或背景的色相（`color.md` 第 2、8 節） |
| 觸控目標 | 24 / 44 / 48 | 網頁底線 24，觸控 44，Android 48 |
| 虛擬捲動門檻 | 50 | 列裡有圖或互動 50，純文字 200 |
| 送出按鈕 | 未填完就停用，或保持可按 | 保持可按，按下再指出問題 |
| 通知時間 | 3–5 秒 | 4 秒；錯誤不自動消失 |
| 日期 | 完整日期，或相對時間 | 相對時間；日子本身是重點時才寫日期（`interaction.md` 第 7 節） |
| 刪除 | 先跳確認，或直接做並可復原 | 能復原就直接做加「復原」；不能復原才確認 |

使用者的明確要求永遠優先於這張表。

## 底線

這幾條不因風格或趕工而省略，因為省略的代價由使用者承擔：

- 不常需要的東西不佔畫面；換畫面不卡、不空白。
- 只用鍵盤能完成主要流程，焦點看得到。
- 文字對比 4.5:1，不只靠顏色傳達意思。
- 載入、空、錯誤三種狀態都有。
- 不捏造數字、客戶、見證；不知道就留空並說明。
- 失敗時保留使用者輸入的內容，不可復原的動作先確認。
- 不照抄特定品牌的標誌、角色與完整頁面。
