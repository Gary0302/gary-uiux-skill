# 官方範例

原樣取自各套件的官方 repo（MIT），保留英文。為了能單獨使用，只做了下列標明的修改。標「看過」的在瀏覽器裡跑過。

這些是範例，不是成品：顏色多半寫死、文案是英文、有些沒有完整的無障礙處理。成品優先用 `assets/templates/`。

| 資料夾 | 內容 | 注意 |
|---|---|---|
| `cmdk/` | `vercel`、`linear`、`framer` 三種外觀（看過） | 需要 `sass`；先引入 `vars.scss`。它們模仿特定產品，正式上線請換成自己的樣式 |
| `input-otp/` | 19 種：基本、分組、遮蔽、鍵帽、底線、錯誤、貼上轉換、由右至左…（看過 4 種） | 需要 `@/lib/utils` 的 `cn`。`verify-card` 是為深色底設計的，淺色底請用模板 `otp-form.tsx` |
| `number-flow/` | 倒數、價格加漲跌、數字加減、按讚列（看過） | 有 `~text-…` 這種 class，來自 fluid-tailwind，沒裝就換成一般字級 |
| `embla-v8/` | 自動播放加進度條、縮圖、iOS 滾輪、縮放（看過） | 給 8.x 用，不適用 9。引入 `embla.css`；每張寬度改 `.embla` 的 `--slide-size` |
| `day-picker/` | 輸入框、區間輸入、日期加時間（看過）、對話框、最短最長、停用日 | 引入 `@daypicker/react/style.css` |
| `dnd-kit/tree/` | 可巢狀的拖曳樹（看過） | 沒有不靠拖曳的替代操作，要自己補 |
| `tanstack-table/virtualized-rows.tsx` | 20 萬列虛擬捲動 | 需要自備 `makeData` 與樣式 |
| `tanstack-table/shadcn-basic.tsx` | shadcn 外觀的基本表 | 需要 shadcn 的 button、input、select、table |
| `tanstack-table/shadcn-advanced/` | 篩選產生器、多欄排序、固定欄、欄寬、欄位選單、分面篩選 | 見下 |

## shadcn-advanced 的準備

```bash
npx shadcn@latest add badge button calendar checkbox command dialog dropdown-menu input popover progress select table tooltip
npm i @tanstack/react-table @tanstack/match-sorter-utils @tanstack/react-pacer @faker-js/faker date-fns lucide-react \
      @dnd-kit/core @dnd-kit/sortable @dnd-kit/modifiers @dnd-kit/utilities
```
- 真正可重用的是 `components/data-table/`、`components/ui/faceted.tsx`、`components/ui/sortable.tsx`、`hooks/`、`lib/`。`main.tsx`、`columns.tsx`、`lib/make-data.ts` 是示範。
- `main.tsx` 會引用官方的主題切換元件與 devtools，這裡沒附，刪掉那幾行即可。
- `sortable.tsx` 用的是舊版 dnd-kit。專案若已用 `@dnd-kit/react`，改用 `templates/sortable-list.tsx` 的寫法，不要兩代並存。

## 做過的修改
- embla：CSS 由官方 styled-components 改寫成一般 CSS 並接語意 token；IosPicker 外層 class 改名；一處 ref 型別配合 React 19。
- dnd-kit tree：把 stories 內部的 Handle、Remove 換成 `controls.tsx`，顏色接語意 token。
- input-otp：`otp-slot` 的引入路徑改為相對路徑。
- cmdk：抽出三個主題共用的變數成 `vars.scss`。

## 想看更多
cmdk 的 Raycast 主題含第三方品牌圖示，沒有收錄：https://github.com/dip/cmdk/tree/main/website 。
TanStack Table 有 50 多個 React 範例，取單一個：`npx degit TanStack/table/examples/react/<名稱>`。
