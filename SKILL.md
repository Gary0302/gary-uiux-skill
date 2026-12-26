---
name: gary-uiux-skill
description: 做任何前端介面時使用：網頁、儀表板、後台、App 畫面、表單、表格、圖表、⌘K、驗證碼、輪播、拖曳、日期、上傳、通知、浮層、載入與空狀態、配色、深色模式、動效、轉場、UX 流程、介面文案、中英排版。29 個主題的設計規範，附六大設計系統的做法；先用成熟開源元件與現成模板，不重造輪子。也用於規劃或檢查 UX、審查介面、去除 AI 罐頭感、挑選微動畫、把手刻元件換成套件。只要會產生或修改看得見的介面就用，即使使用者沒提到設計。不用於純後端、資料管線或簡報。Use for any visible interface work such as web pages, dashboards, apps, forms, tables, charts, colour, dark mode, loading states, motion, interface copy, UX review, design guidelines, replacing hand-built widgets with libraries. Not for back-end code, data pipelines or slides.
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

拿不準就先不放。一個畫面只有一個最顯眼的東西；紅點、動畫、提示只留給現在就要處理的事。顏色也一樣：大部分用中性色，鮮豔只給那一處（[顏色](references/guide/colour.md)）。

**二、讓人看一眼就懂，不必換算。** 時間寫「上週」「2 週前」，不寫一長串日期（[文字與格式](references/guide/writing.md)）。其他內容也一樣，直接給結論：寫「還剩 3 天」，不要讓人自己拿日期去減。

**三、從 A 畫面到 B 畫面必須順。** 不能延遲、卡住、空白，也不能停在一個等待畫面。A 和 B 各自再精緻，中間轉得差，整個設計就是有 bug。做法與驗證在[換畫面](references/guide/transitions.md)。

## 規範怎麼讀

三層，只讀需要的那一層：

1. **這份檔案**：原則、順序、目錄。
2. **主題** `references/guide/<主題>.md`：一個主題一頁，格式都一樣，約一分鐘讀完。
3. **細節**：主題頁最後的「現成的」會指到模板、元件和更深的檔案。

每條規範都有等級：

| 等級 | 意思 |
|---|---|
| **必守** | 沒做到就是 bug，修好才能交 |
| **預設** | 照做。要改，說得出理由 |
| **看情況** | 一張「情況 → 做法」的對照表，挑符合的那列 |

每個現成元件也有等級，說的是「多常可以用」，不是做得好不好：

| 級 | 用在哪 | 用量 |
|---|---|---|
| **S 放心用** | 任何介面，包括後台 | 不限 |
| **A 重點用** | 重要的那一步 | 一個流程 1–2 個 |
| **B 看場合** | 行銷頁、慶祝時刻 | 一頁一個 |
| **C 慎用** | 作品集、活動頁 | 使用者點名才用 |

## 每次都照這個順序

1. **看專案**。讀 `package.json`、`components.json`、樣式 token、一個相鄰的畫面。既有的框架、元件、命名、設計系統優先於本 skill 的任何建議。
2. **判斷是哪種工作**：新做、審查、打磨、換輪子。流程與輸出格式在 `references/workflows.md`。只要求審查時不改檔。
3. **寫下三行**：誰、要完成什麼、怎麼知道做完。接著列出這個畫面打算放的每個元素和每句話，逐一過「最高原則」的表，過不了的現在就拿掉。
4. **從下面的目錄挑出相關主題，先讀它們的「必守」**。一個畫面通常是 3–5 個主題；新做一頁至少讀版面、文字排版、顏色。
5. **列出需要的互動元件，逐一找現成的**。
   ```bash
   python3 <skill>/scripts/find_component.py "拖放上傳"
   ```
6. **先做能用的版本**：真實內容、所有狀態、沒有動畫。再決定配色、風格與動效。
7. **檢查**：跑 `scripts/scan_ui.py`，照 `references/checklist.md` 的十趟實際操作（換畫面要真的切過，截圖看不出來）。必守沒過不交，回報測了什麼、沒測什麼。

## 目錄：規範

都在 `references/guide/`。

**版面與視覺**

| 主題 | 在做這些事時讀 |
|---|---|
| [版面](references/guide/layout.md) | 版面結構、對齊、響應式、溢出、層疊 |
| [間距](references/guide/spacing.md) | 間距的數字、分組、頁邊 |
| [文字排版](references/guide/typography.md) | 字級、行高、欄寬、斷行、中英混排、字型載入 |
| [顏色](references/guide/colour.md) | 配色、用量、對比、一個顏色一個意思 |
| [深色模式](references/guide/dark.md) | 重新配色、分層、防閃白、標誌 |
| [邊框、圓角、陰影](references/guide/depth.md) | 邊框、圓角、陰影、毛玻璃 |
| [圖示](references/guide/icons.md) | 圖示、標誌 |
| [圖片與影片](references/guide/media.md) | 照片、插圖、影片、頭像、圖上的字 |
| [動效](references/guide/motion.md) | 動不動、動多久、減少動態 |

**元件**

| 主題 | 在做這些事時讀 |
|---|---|
| [按鈕](references/guide/buttons.md) | 主次、文字、狀態、停用、複製 |
| [表單](references/guide/forms.md) | 標籤、驗證、錯誤、選哪種輸入元件、設定頁 |
| [導覽](references/guide/navigation.md) | 頂部、側欄、底部列、頁籤、網址、返回 |
| [對話框與浮層](references/guide/dialogs.md) | 對話框、抽屜、浮層、提示、刪除確認、詳情怎麼開 |
| [表格與清單](references/guide/lists.md) | 表格、清單、篩選、批次、分頁、虛擬捲動 |
| [數字與圖表](references/guide/charts.md) | 指標、圖表、儀表板、地圖 |
| [搜尋與指令](references/guide/search.md) | 搜尋、⌘K、沒有結果 |

**狀態與操作**

| 主題 | 在做這些事時讀 |
|---|---|
| [載入與等待](references/guide/loading.md) | 等多久給什麼、骨架、進度、逾時、先更新畫面 |
| [換畫面](references/guide/transitions.md) | 從 A 到 B、返回、共用元素 |
| [回饋與通知](references/guide/feedback.md) | 通知、成功、失敗、狀態放哪裡 |
| [空狀態與例外頁](references/guide/empty.md) | 空狀態、404、403、500、離線 |
| [觸控與手勢](references/guide/touch.md) | 觸控目標、拖曳、滑動、安全區、鍵盤彈出 |
| [鍵盤與無障礙](references/guide/access.md) | 鍵盤、焦點、縮放、螢幕閱讀器 |

**流程與文字**

| 主題 | 在做這些事時讀 |
|---|---|
| [流程](references/guide/flow.md) | 步驟、付款、登入、取消、首頁 |
| [第一次使用](references/guide/onboarding.md) | 第一次使用、導覽、要權限 |
| [文字與格式](references/guide/writing.md) | 介面文案、日期、金額、翻譯 |
| [AI 功能](references/guide/ai.md) | 標示、來源、停止、預覽再執行 |

**品質**

| 主題 | 在做這些事時讀 |
|---|---|
| [去掉 AI 味](references/guide/slop.md) | 看起來像 AI 做的 |
| [速度](references/guide/performance.md) | 載入、跳版、捲動順不順 |
| [設計系統](references/guide/tokens.md) | 設計系統、變數命名 |

要照某一家的做法，或想知道六家差在哪：

```bash
grep '^| Apple' <skill>/references/guide/*.md   # Google、Microsoft、IBM、Atlassian、Ant Design
```

## 目錄：現成的元件

索引在 `data/components.csv`，每一筆都有種類、等級、用途、安裝方式和授權。

```bash
python3 <skill>/scripts/find_component.py --list                    # 種類 × 等級的總表
python3 <skill>/scripts/find_component.py --kind form               # 列出一整類
python3 <skill>/scripts/find_component.py "送出 按鈕" --tier S,A     # 依用途找
python3 <skill>/scripts/find_component.py --micro --tier S          # 只看微動畫
```

種類：`form` 表單與輸入、`button` 按鈕、`nav` 導覽與版面、`overlay` 浮層與對話框、`list` 清單、表格、拖曳、`status` 通知與狀態、`loading` 載入與進度、`data` 數字與圖表、`ai` AI 介面、`media` 圖片與輪播、`card` 卡片、`section` 頁面區塊與裝置外框、`motion` 進場與捲動、`text` 文字效果、`cursor` 游標與滑入、`background` 背景、`art` 插圖與裝飾。

工具介面只從 S 選，A 要說得出理由。同功能只裝一個，選哪個照 `references/micro-animations.md` 第 3 節。用到 Motion Primitives 時，先照第 4 節包 `MotionConfig`，否則系統開了「減少動態」它照樣會動。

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

## 細節檔

| 正在做 | 讀 |
|---|---|
| 裝或改任何互動元件 | `references/components.md`（只讀該套件那段） |
| 挑按鈕、開關、狀態、清單的小動作 | `references/micro-animations.md` |
| 自己寫動效：骨架、掃描、打勾、展開、角色 | `references/motion-recipes.md`（CSS 與 Compose） |
| 背景、首屏、文字大效果 | `references/effects.md` |
| 色票、色階、對比的數字 | `references/palettes.md` |
| 中文字體、斷行、日期格式的細節 | `references/type-details.md` |
| 原生 App、電視、公共螢幕 | `references/platforms.md` |
| 審查「像不像 AI 做的」 | `references/anti-slop.md` |
| 簡報、審查報告、打磨、流程要用哪個元件 | `references/workflows.md` |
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

查詢用英文、2–5 個詞、一個重點。查不到就換一次說法，仍沒有就直說沒有依據，不要編。它給的是候選：和使用者需求、專案既有設計、本 skill 的規範衝突時，以後者為準。它的 TanStack Table 範例還是 v8。

## 已經裁決的衝突

來源之間、大公司之間互相矛盾的地方，一律照這裡：

| 題目 | 說法 | 採用 |
|---|---|---|
| 內文字級 | 14 / 15 / 16 / 17 | 工具 14、一般 15、長文 16；手機輸入框至少 16 |
| 行高 | 1.5、1.6、1.75 | 介面 1.6，中文長文 1.75 |
| 間距基準 | 4 或 8 | 8 為主，允許 2、4、6、12、20 |
| 大段落間距 | 64–80，或 128 | 工具 32–48、內容頁 64–80、行銷頁 96–128 |
| 滿版高度 | `dvh`，或 `svh` | App 外框 `dvh`，行銷首屏 `svh` |
| 動效 | 完全不用位移，或到處用彈簧 | 依畫面：工具只換色與淡入；行銷頁才有進場 |
| hover 縮放 | 禁止，或 1.05 | 不用，按下縮到 0.97。唯一例外是行銷頁上本身是連結的照片，在固定框內到 1.06 |
| 圓角 | 最多 4 / 8 / 10 / 12 | 控制項 8，容器 10，不超過 12 |
| 頁籤滑動底色 | 禁止，或推薦 | 頁籤用底線；2–5 個選項的分段控制可以滑 |
| 字體 | 禁用 Inter、Geist，或推薦 | 工具可以用；品牌頁用品牌自己的 |
| 襯線、置中首屏、便當格 | 禁止，或可以 | 看內容真假，照 `references/anti-slop.md` 的「不算」條件 |
| 對比 | 4.5:1 或 7:1 | 4.5:1 為底線，長文盡量 7:1 |
| 強調色用量 | 60-30-10、幾乎全中性，或一色占滿 | 10% 是上限，工具更少；品牌頁可以 30–60% |
| 深色模式切換 | 跟隨系統，或自己做開關 | 網站跟隨系統再給切換；原生 App 只跟隨系統 |
| 觸控目標 | 24 / 40 / 44 / 48 | 網頁底線 24，觸控 44，Android 48 |
| 主要按鈕放哪 | 左、右 | 單頁表單靠左，對話框靠右 |
| 送出按鈕 | 未填完就停用，或保持可按 | 保持可按，按下再指出問題 |
| 何時顯示載入 | 0.2、1 或 3 秒後 | 0.3 秒；1 秒以上才用骨架，再久就說明 |
| 通知時間 | 3–10 秒，或不自動消失 | 4 秒起，字多就久一點；錯誤不自動消失 |
| 日期 | 完整日期，或相對時間 | 相對時間；日子本身是重點時才寫日期 |
| 沒有值 | `--`，或不顯示 | 表格寫 `--`，卡片整行不顯示 |
| 刪除 | 先跳確認，或直接做並可復原 | 能復原就直接做加「復原」；不能復原才確認 |
| 虛擬捲動門檻 | 50 | 列裡有圖或互動 50，純文字 200 |

使用者的明確要求永遠優先於這張表。

## 底線

趕時間也不能省，因為代價由使用者承擔：

- 不常需要的東西不佔畫面；換畫面不卡、不空白。
- 只用鍵盤能完成主要流程，焦點看得到。
- 文字對比 4.5:1，不只靠顏色傳達意思。
- 載入、空、錯誤三種狀態都有。
- 不捏造數字、客戶、見證；不知道就留空並說明。
- 失敗時保留使用者輸入的內容，不可復原的動作先確認。
- 不照抄特定品牌的標誌、角色與完整頁面。
