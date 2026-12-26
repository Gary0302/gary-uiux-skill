# 元件：選哪個、怎麼裝、哪裡會踩雷

版本核對日：2026-12-26（npm 最新穩定版）。裝之前跑 `npm view <套件> version`，主版號不同就先看該套件的遷移說明。

## 目錄
1. 選擇順序
2. 需求對照表
3. 各套件要點（cmdk、input-otp、NumberFlow、Embla、dnd-kit、DayPicker、dropzone、TanStack Table、Floating UI、Sonner）
4. 不在清單上的常見需求
5. 什麼時候可以自己寫
6. 設計與檢查用的工具

## 1. 選擇順序

由上往下，第一個能滿足需求的就停：

1. **專案裡已經有的元件**。先搜 `components/`、`ui/`，再看 `package.json`。兩套同功能的函式庫比一套不完美的更糟。
2. **原生 HTML**。`<dialog>`、`popover` 屬性、`<details>`、`<input type="date">`、`<progress>`、`<select>` 自帶鍵盤與螢幕閱讀器支援。
3. **專案既有元件系統的 CLI**。有 `components.json` 就是 shadcn：`npx shadcn@latest add command input-otp carousel calendar sonner popover tooltip table`。
4. **本 skill 的模板**（`assets/templates/`）。適合沒有 shadcn、或需要繁中與完整狀態處理的情況。
5. **官方範例**（`assets/upstream/`）。需要特定變化時用，例如縮圖輪播、遮蔽驗證碼、樹狀拖曳。
6. **直接用底層套件**。依下方要點自己組。
7. **自己寫**。只在第 5 節的條件成立時。

使用者沒要求新增依賴時，先說會加什麼、多大、為什麼，再安裝。他已經說要用某個套件，就直接裝。

## 2. 需求對照表

| 需求 | 原生做得到嗎 | 套件 | shadcn 名稱 | 模板 |
|---|---|---|---|---|
| ⌘K、可搜尋的選單 | 否 | `cmdk` | `command` | `command-menu.tsx` |
| 一次性驗證碼 | 否（`autocomplete="one-time-code"` 只管單格） | `input-otp` | `input-otp` | `otp-form.tsx` |
| 會變動的數字 | 不需動畫就用 `Intl.NumberFormat` | `@number-flow/react` | 無 | `stat.tsx` |
| 輪播 | 簡單橫滑用 `scroll-snap` | `embla-carousel-react` | `carousel` | `carousel.tsx` |
| 拖曳排序、看板 | 否 | `@dnd-kit/react` | 無 | `sortable-list.tsx`、`kanban-board.tsx` |
| 日期、區間 | 單日、手機為主用 `<input type="date">` | `@daypicker/react` | `calendar` | `date-picker.tsx` |
| 拖放上傳 | 只要按鈕就用 `<input type="file">` | `react-dropzone` | 無 | `file-upload.tsx` |
| 排序、篩選、分頁的表 | 靜態資料用 `<table>` | `@tanstack/react-table` | `table` 只有外觀 | `data-table.tsx` |
| 提示、浮層 | 簡單的用 `popover` 屬性 | `@floating-ui/react` | `tooltip`、`popover` | `tooltip.tsx`、`popover.tsx` |
| 短暫通知 | 否 | `sonner` | `sonner` | `toaster.tsx` |
| 進場、文字、背景效果 | CSS 做得到就用 CSS | 見 effects.md | | `find_component.py` 搜尋 |

不確定有沒有現成的：`python3 scripts/find_component.py "描述"`。

## 3. 各套件要點

每段只寫查型別看不出來、實際會出錯的事。完整 props 看安裝後的 `.d.ts`。

### cmdk 1.1.1（MIT）
- 每個 `Command.Item` 的 `value` 必須唯一。同名項目會一起被選取，所以模板把 id 接在 label 後面。
- 中文項目補 `keywords`（英文、縮寫、常見別名），不然只有完全打對才找得到。
- 遠端結果：把目前的搜尋字放進 `keywords`，cmdk 就會命中、計數、自動選第一筆。**不要用 `forceMount`**：那種項目不會註冊，看得到但 Enter 選不到，還會同時出現「找不到」。
- `Command.Dialog` 底層是 Radix Dialog，在 document 的 capture 階段就處理 Escape。子頁面要「Escape 回上一層」，得在 `window` capture 先攔。
- 輸入法組字時 Enter 已由 cmdk 擋掉；自己加的 Backspace、Escape 要另外檢查 `isComposing`。
- 整張清單由伺服器篩選時，才在根節點設 `shouldFilter={false}`。
- 超過約 2,000 項要改伺服器搜尋或虛擬捲動。

### input-otp 1.5.0（MIT）
- 只有一個真正的 `<input>`，外觀由 `render` 畫。簡訊自動填入、部分貼上、復原都靠這點；不要拆成六個 input。
- `onChange` 收到字串，不是事件。`onComplete` 在填滿那一刻觸發一次。
- 驗證失敗：清空、顯示錯誤、聚焦回輸入框。聚焦要等 `disabled` 解除後的 effect，否則無效。
- `pasteTransformer={(t) => t.replace(/\D/g, '')}` 才收得到「123-456」。
- 英數混合用 `REGEXP_ONLY_DIGITS_AND_CHARS`，並設 `inputMode="text"`（預設是數字鍵盤）。
- 固定寬度的 6 格在 320px 螢幕放大 200% 會爆版，格子用 `flex-1 min-w-0`。
- 假游標需要 `caret-blink` 動畫，tokens.css 已含。

### @number-flow/react 0.6.2（MIT）
- 用在「值在使用者眼前改變」的地方。靜態數字、只出現一次的數字不要用。
- 格式一律走 `format`（`Intl.NumberFormat` 選項）與 `locales`；前後綴用 `prefix`、`suffix`，不要拼字串。
- 相鄰而且會互相推擠的數字用 `NumberFlowGroup` 包起來，位移才同步。
- 容器加 `tabular-nums`，寬度才不會抖。倒數計時設 `trend={-1}`，分秒的十位設 `digits={{ 1: { max: 5 } }}`。
- 預設遵守減少動態設定，不要關掉。

### embla-carousel-react 8.6.0（MIT）
- **8 是穩定版，9 還在 rc**。官網同時有兩版文件，方法名不同：`scrollNext → goToNext`、`scrollPrev → goToPrev`、`scrollTo → goTo`、`canScrollNext → canGoToNext`、`selectedScrollSnap → selectedSnap`、`scrollSnapList → snapList`。裝的時候鎖 `@8`。
- 張與張的間距做在 slide 的 `padding-left`，容器用等量負 margin。用 `gap` 配 `loop` 會在接縫處少一段。
- 容器要有 `touch-action: pan-y`，手機才能從輪播上直向捲動頁面。
- 卸載時 `api.off` 要傳同一個函式參照。
- 自動播放預設關閉。要開就得有暫停鈕、聚焦與滑入時停、減少動態時不啟動。
- 圖片設寬高或 `aspect-ratio`，否則載入前量到的寬度是錯的。

### @dnd-kit/react 0.5.4（MIT）
- **新專案用 `@dnd-kit/react`**，不是 `@dnd-kit/core` + `@dnd-kit/sortable`（最後更新在 2024-12）。API 完全不同，網路上多數範例是舊版。版本號還在 0.x，升級前看 changelog；既有專案用舊版就繼續用，不要混裝。
- 舊 → 新：`DndContext → DragDropProvider`；`active / over → event.operation.source / target`；`onDragCancel →` 在 `onDragEnd` 檢查 `event.canceled`；`arrayMove →` `@dnd-kit/helpers` 的 `move(items, event)`。
- 拖曳中 DOM 已先樂觀更新，`source` 與 `target` 會是同一個元素，不能拿兩者 id 比較。用 `move`，或讀 `source.initialIndex / index / initialGroup / group`。
- 跨欄：`onDragOver` 更新畫面、`onDragEnd` 才存檔、`onDragStart` 先存快照供取消還原。欄位的 `collisionPriority` 設 `Low`，不然卡片排序會一直跳到欄尾。
- 沒有把手時，整個元素會變成 `role="button"`；裡面若有按鈕或選單就成了巢狀互動元件。用 `handleRef`，再以 `PointerSensor.configure({ activatorElements })` 讓滑鼠仍可抓整張卡。
- 鍵盤拖曳內建（Space 拿起、方向鍵移動、Space 放下、Escape 取消）。WCAG 2.2 另外要求「單指、不拖曳」的替代方式，所以要有上移/下移按鈕或「移到…」選單。
- 可排序的樹看 `assets/upstream/dnd-kit/tree/`。

### @daypicker/react 10.0.3（MIT）
- 套件改名了：新專案裝 `@daypicker/react`，`react-day-picker` 是同一套的相容名稱。兩個不要同時裝。
- v10 移除 `fromDate / toDate / fromYear / toYear / initialFocus`。改用 `startMonth / endMonth`、`disabled={{ before, after }}`、`autoFocus`。
- 語系：`import { zhTW } from '@daypicker/react/locale'`。這個語系以週一開頭，要週日開頭加 `weekStartsOn={0}`。
- 一定要能打字輸入，月曆只是輔助。生日這類遠日期加 `captionLayout="dropdown"`。
- 區間跨過不可選日期時加 `excludeDisabled`。
- 日期字串不要用 `new Date('2026-12-26')`，那是 UTC 午夜，在台灣會變成早上八點、在美洲會變前一天。用 `date-fns` 的 `parse`。
- 外觀改 `--rdp-*` 變數接語意 token，不要覆寫內部 class。
- 放進浮層時，浮層要用 `strategy: 'fixed'`，不然自動聚焦會讓整頁跳到頂端。

### react-dropzone 20.2.3（MIT）
- 所有要加在外框的 props 都要從 `getRootProps({...})` 傳進去，直接寫在元素上會互相蓋掉。`<input {...getInputProps()} />` 不能省。
- `accept` 是物件：`{ 'image/*': ['.png', '.jpg'] }`。
- 拖曳途中只知道 MIME 類型，大小、副檔名要放開才驗得到，所以 `isDragReject` 不會因為檔案太大而亮。
- 錯誤訊息用 `getErrorMessage` 換成中文，並寫出上限是多少。
- 預設支援貼上檔案（截圖），在文案上告訴使用者。
- `URL.createObjectURL` 要在移除與卸載時 `revokeObjectURL`。
- 要跟著表單送出時，另放一個隱藏的檔案 input，用 `DataTransfer` 塞進去。
- 前端驗證只是體驗，伺服器一定要再驗類型與大小。

### @tanstack/react-table 9.3.8（MIT）
- **v9 改了起手式**：`useReactTable → useTable`；功能要用 `tableFeatures({...})` 明確註冊，row model 與排序/篩選函式也放進去；`table.getState() → table.state`；`getSortedRowModel() → createSortedRowModel()`。網路上（和 vendor 資料庫裡）的 v8 範例不能直接貼。
- 只註冊用到的功能與單一函式（`sortFn_text`、`filterFn_includesString`）；`stockFeatures` 會全部打包。
- 方法掛在 prototype 上，不能解構：寫 `row.getValue('x')`，不要 `const { getValue } = row`。
- `data` 與 `columns` 要有穩定參照（模組層或 `useMemo`）。否則每次重繪都重算，開了分頁還會因為自動跳回第一頁而無限重繪。
- 給 `getRowId`。預設用索引，排序或換頁後勾選會跑掉。
- 中文排序用 `Intl.Collator('zh-Hant-TW', { numeric: true })`，內建的 `alphanumeric` 是照碼位。
- 伺服器分頁設 `manualPagination` 與 `rowCount`；此時 `getSelectedRowModel()` 只含本頁，要拿全部勾選讀 `table.state.rowSelection`。
- 它只管邏輯，不含樣式與虛擬捲動。每頁列數多時配 `@tanstack/react-virtual`，看 `assets/upstream/tanstack-table/virtualized-rows.tsx`。

### @floating-ui/react 0.27.20（MIT）
- 它是底層工具。官方文件自己也建議：要成品元件就用 Base UI（或專案已有的 Radix），不要從這層重組選單、下拉、combobox。
- 固定組合：`offset + flip + shift`，加 `whileElementsMounted: autoUpdate`。內容可能很長時再加 `size` 限高。
- 互動用 hook 組：popover = `useClick + useDismiss + useRole`；tooltip = `useHover + useFocus + useDismiss + useRole({ role: 'tooltip' })`。
- popover 外面要包 `FloatingFocusManager`；非強制回應時 `modal={false}`。
- 用 `FloatingPortal` 才不會被 `overflow: hidden` 切掉。
- 有連結或按鈕 → popover；純文字補充 → tooltip。觸控裝置看不到 tooltip，重要資訊不能只放那裡。

### sonner 2.0.8（MIT）
- `<Toaster />` 全站只放一個。預設 4 秒消失、同時最多 3 則。
- 只給「不擋流程的短確認」。表單錯誤放欄位旁、需要決定的事用對話框、整頁載入失敗用頁內錯誤狀態。
- 錯誤設 `duration: Infinity` 並附重試；可復原的刪除用「先移除畫面，通知關閉才真的送出」。
- `toast.promise` 讓同一則依序顯示進行中與結果，不要連發三則。
- 顏色接 `--normal-bg / --normal-text / --normal-border`。

## 4. 不在清單上的常見需求

| 需求 | 用什麼 |
|---|---|
| 對話框、抽屜、下拉、combobox、頁籤、手風琴 | 專案既有的 Radix / Base UI / React Aria；都沒有就 `<dialog>`、`<details>`，或裝 `@base-ui/react` |
| 手機底部抽屜 | 新專案用 `@base-ui/react` 的 Drawer（滑動關閉、停靠點、焦點都內建）；已經用 `vaul`（shadcn 的 `drawer`）就沿用 |
| 長清單 | `@tanstack/react-virtual` |
| 表單狀態與驗證 | 專案既有的；沒有就 React Hook Form 或 TanStack Form，搭 Zod |
| 圖表 | 專案既有的；選圖型先查 `vendor/ui-ux-pro-max` 的 `--domain chart` |
| 圖示 | `lucide-react`，整個產品一套 |

## 5. 什麼時候可以自己寫
6. 設計與檢查用的工具

全部成立才自己寫：
- 找過上面 1–6 層都沒有，或現成的要改掉一半以上。
- 沒有鍵盤導覽、焦點管理、定位、觸控手勢、輸入法這幾類問題。這幾類看起來 50 行，實際要處理的例外有好幾倍。
- 純呈現，或邏輯在 100 行內。

自己寫的時候在檔案開頭用一行註明找過什麼、為什麼不合用。

## 6. 設計與檢查用的工具

不是元件，是做的過程會用到的。專案已經有就沿用，沒有就不必為了一個畫面裝齊。

| 工具 | 什麼時候用 | 授權 |
|---|---|---|
| [Tailwind CSS](https://tailwindcss.com) | 樣式與語意變數，模板用的是 v4 | MIT |
| [Radix UI](https://www.radix-ui.com)、[Base UI](https://base-ui.com) | 沒有樣式的底層元件，處理焦點與鍵盤 | MIT |
| [Motion](https://motion.dev) | 要能中途打斷、共用元素的動效 | MIT |
| [Recharts](https://recharts.org) | React 的一般圖表；shadcn 的 `chart` 用的就是它 | MIT |
| [Lucide](https://lucide.dev) | 圖示 | ISC |
| [Storybook](https://storybook.js.org) | 一個元件的所有狀態排在一起看，元件庫才值得 | MIT |
| [Playwright](https://playwright.dev) | 真的開瀏覽器走流程、截不同寬度的圖 | Apache-2.0 |
| [Penpot](https://penpot.app) | 需要設計稿，又想用開源的 | MPL-2.0 |
