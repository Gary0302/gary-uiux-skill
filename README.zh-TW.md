# gary-uiux-skill

[English](README.md) | **繁體中文**

**先找現成的，最後才自己寫。** 做介面用的 Claude Code skill。agent 照 29 個主題的設計指南做，先從 784 個現成元件裡找，找不到才自己寫。

<a href="https://uiux.garyyang.in/zh/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/finder-zh-dark.svg">
    <img src=".github/assets/finder-zh-light.svg" width="100%" alt="在元件索引裡搜尋：「復原通知」找到 toaster 模板，「驗證碼」找到 otp-form，「拖放上傳」找到 file-upload">
  </picture>
</a>

**[在 uiux.garyyang.in 試用](https://uiux.garyyang.in/zh/)**，搜尋、模板、配色工具都直接在瀏覽器裡跑。

## 安裝

在 Claude Code 裡輸入：

```
/plugin marketplace add Gary0302/gary-uiux-skill
/plugin install gary-uiux-skill@gary-uiux
```

<details>
<summary>複製資料夾，或用在其他 agent</summary>

```sh
# 當成一般 skill 資料夾，之後用 git pull 更新
git clone https://github.com/Gary0302/gary-uiux-skill ~/.claude/skills/gary-uiux-skill

# Codex、Cursor 等，用 skills CLI 安裝
npx skills add Gary0302/gary-uiux-skill
```

</details>

裝好後，照平常的方式要介面：

> 做一個讓主管核准請假的頁面

> 看一下這個畫面，只要評論，不要改檔

> 把我們手刻的下拉選單換成套件

## 設計指南

29 個主題，531 條規範，每條都標出有多嚴格：

| 等級 | 條數 | 意思 |
|---|---|---|
| **必守** | 101 | 沒做到就是 bug |
| **預設** | 275 | 照做；要改，說得出理由 |
| **看情況** | 155 | 找到你的情況，照那一列做 |

| | 主題 |
|---|---|
| 版面與視覺 | [版面](https://uiux.garyyang.in/zh/guide/layout/)、[間距](https://uiux.garyyang.in/zh/guide/spacing/)、[文字排版](https://uiux.garyyang.in/zh/guide/typography/)、[顏色](https://uiux.garyyang.in/zh/guide/colour/)、[深色模式](https://uiux.garyyang.in/zh/guide/dark/)、[邊框、圓角、陰影](https://uiux.garyyang.in/zh/guide/depth/)、[圖示](https://uiux.garyyang.in/zh/guide/icons/)、[圖片與影片](https://uiux.garyyang.in/zh/guide/media/)、[動效](https://uiux.garyyang.in/zh/guide/motion/) |
| 元件 | [按鈕](https://uiux.garyyang.in/zh/guide/buttons/)、[表單](https://uiux.garyyang.in/zh/guide/forms/)、[導覽](https://uiux.garyyang.in/zh/guide/navigation/)、[對話框與浮層](https://uiux.garyyang.in/zh/guide/dialogs/)、[表格與清單](https://uiux.garyyang.in/zh/guide/lists/)、[數字與圖表](https://uiux.garyyang.in/zh/guide/charts/)、[搜尋與指令](https://uiux.garyyang.in/zh/guide/search/) |
| 狀態與操作 | [載入與等待](https://uiux.garyyang.in/zh/guide/loading/)、[換畫面](https://uiux.garyyang.in/zh/guide/transitions/)、[回饋與通知](https://uiux.garyyang.in/zh/guide/feedback/)、[空狀態與例外頁](https://uiux.garyyang.in/zh/guide/empty/)、[觸控與手勢](https://uiux.garyyang.in/zh/guide/touch/)、[鍵盤與無障礙](https://uiux.garyyang.in/zh/guide/access/) |
| 流程與文字 | [流程](https://uiux.garyyang.in/zh/guide/flow/)、[第一次使用](https://uiux.garyyang.in/zh/guide/onboarding/)、[文字與格式](https://uiux.garyyang.in/zh/guide/writing/)、[AI 功能](https://uiux.garyyang.in/zh/guide/ai/) |
| 品質 | [去掉 AI 味](https://uiux.garyyang.in/zh/guide/slop/)、[速度](https://uiux.garyyang.in/zh/guide/performance/)、[設計系統](https://uiux.garyyang.in/zh/guide/tokens/) |

其中 24 個主題附上 Apple、Google、Microsoft、IBM、Atlassian、Ant Design 的做法和官方連結，也可以[依公司看](https://uiux.garyyang.in/zh/guide/companies/)。

## 找元件

每個連結都會在網站上跑一次真的搜尋。agent 用 `scripts/find_component.py` 跑的是同一套。

| 我需要 | 搜尋 |
|---|---|
| 把檔案拖進頁面 | [拖放上傳](https://uiux.garyyang.in/zh/?q=拖放上傳) |
| 簡訊驗證碼欄位 | [驗證碼](https://uiux.garyyang.in/zh/?q=驗證碼) |
| 刪除不跳確認，可以復原 | [復原通知](https://uiux.garyyang.in/zh/?q=復原通知) |
| 會滾動的數字 | [數字滾動，任何介面都能用](https://uiux.garyyang.in/zh/?q=數字滾動&tier=S) |
| 可以放進要賣的模板 | [按鈕，只看 MIT](https://uiux.garyyang.in/zh/?q=按鈕&license=mit) |

784 個元件，分成 17 類：[表單與輸入](https://uiux.garyyang.in/zh/parts/form/) 67、[按鈕](https://uiux.garyyang.in/zh/parts/button/) 45、[導覽與版面](https://uiux.garyyang.in/zh/parts/nav/) 44、[浮層與對話框](https://uiux.garyyang.in/zh/parts/overlay/) 41、[清單、表格、拖曳](https://uiux.garyyang.in/zh/parts/list/) 26、[通知與狀態](https://uiux.garyyang.in/zh/parts/status/) 20、[載入與進度](https://uiux.garyyang.in/zh/parts/loading/) 19、[數字與圖表](https://uiux.garyyang.in/zh/parts/data/) 25、[AI 介面](https://uiux.garyyang.in/zh/parts/ai/) 29、[圖片與輪播](https://uiux.garyyang.in/zh/parts/media/) 49、[卡片](https://uiux.garyyang.in/zh/parts/card/) 53、[頁面區塊與裝置外框](https://uiux.garyyang.in/zh/parts/section/) 37、[進場與捲動](https://uiux.garyyang.in/zh/parts/motion/) 28、[文字效果](https://uiux.garyyang.in/zh/parts/text/) 91、[游標與滑入](https://uiux.garyyang.in/zh/parts/cursor/) 36、[背景](https://uiux.garyyang.in/zh/parts/background/) 127、[插圖與裝飾](https://uiux.garyyang.in/zh/parts/art/) 47。

每一個都有等級，說的是多常可以用，不是做得好不好：

| 等級 | 個數 | 用在 |
|---|---|---|
| **S 放心用** | 124 | 任何介面，包括後台 |
| **A 重點用** | 148 | 一個流程一兩個 |
| **B 看場合** | 400 | 行銷頁、慶祝的時候 |
| **C 慎用** | 112 | 作品集，或有人點名要 |

78 個在瀏覽器裡實際跑過，114 個讀過原始碼再分級。其餘 592 個只看名稱和說明，用之前先打開頁面看過。

## 用模板

15 個 React 19 + Tailwind v4 檔案，鍵盤操作和空、載入、錯誤狀態都做好了。選一個，在網站上直接用、看程式碼。

<table>
  <tr>
    <td width="50%"><a href="https://uiux.garyyang.in/zh/#kanban-board"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/kanban-board-dark.webp"><img src=".github/assets/kanban-board-light.webp" alt="三欄看板，放著咖啡訂單"></picture><br><code>kanban-board</code></a></td>
    <td width="50%"><a href="https://uiux.garyyang.in/zh/#data-table"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/data-table-dark.webp"><img src=".github/assets/data-table-light.webp" alt="訂單表格，選了兩列並出現批次操作"></picture><br><code>data-table</code></a></td>
  </tr>
  <tr>
    <td><a href="https://uiux.garyyang.in/zh/#file-upload"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/file-upload-dark.webp"><img src=".github/assets/file-upload-light.webp" alt="上傳三個檔案，其中一個失敗、可以重試"></picture><br><code>file-upload</code></a></td>
    <td><a href="https://uiux.garyyang.in/zh/#form-field"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/form-field-dark.webp"><img src=".github/assets/form-field-light.webp" alt="表單的信箱欄位下方寫出怎麼修正"></picture><br><code>form-field</code></a></td>
  </tr>
  <tr>
    <td><a href="https://uiux.garyyang.in/zh/#command-menu"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/command-menu-dark.webp"><img src=".github/assets/command-menu-light.webp" alt="分組的指令面板"></picture><br><code>command-menu</code></a></td>
    <td><a href="https://uiux.garyyang.in/zh/#otp-form"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/otp-form-dark.webp"><img src=".github/assets/otp-form-light.webp" alt="六位數驗證碼欄位，已輸入三碼"></picture><br><code>otp-form</code></a></td>
  </tr>
</table>

還有：[date-picker](https://uiux.garyyang.in/zh/#date-picker)、[sortable-list](https://uiux.garyyang.in/zh/#sortable-list)、[toaster](https://uiux.garyyang.in/zh/#toaster)、[stat](https://uiux.garyyang.in/zh/#stat)、[carousel](https://uiux.garyyang.in/zh/#carousel)、[popover](https://uiux.garyyang.in/zh/#popover)、[tooltip](https://uiux.garyyang.in/zh/#tooltip)、[states](https://uiux.garyyang.in/zh/#states)、[app-shell](https://uiux.garyyang.in/zh/#app-shell)。

## 審查從文字開始

標題沒內容，換顏色也沒用，所以順序是內容、結構、視覺。[一步一步看怎麼修](https://uiux.garyyang.in/zh/#review)。

| 生成的樣子 | 修過三層 |
|---|---|
| <img src=".github/assets/review-before.webp" alt="紫色漸層頁面，空洞的標題下面是三張一樣的卡片"> | <img src=".github/assets/review-after.webp" alt="同一頁：標題說的是發票，一顆按鈕，清單把逾期的排最前面"> |

## 一個顏色，配好一整套

```console
$ python3 scripts/color.py scale "#0f766e"        # 十階色票，加上同色相的灰
$ python3 scripts/color.py audit src/globals.css  # 量每一組文字和底色，深淺色都算
```

[在網站上選一個顏色](https://uiux.garyyang.in/zh/#colour)，整頁會跟著換。

## agent 會怎麼做

1. 先看你的專案。你的元件、token、命名，優先於 skill 的任何建議。
2. 判斷是哪種工作：新做、審查、打磨、換掉手刻元件。只要求審查時不改檔。
3. 寫下誰在用、要完成什麼、怎麼知道做完。對這件事沒幫助的東西不放。
4. 從目錄挑出相關主題，先讀「必守」。
5. 逐一找互動元件：你的專案、原生 HTML、shadcn、模板、官方範例、底層套件，最後才自己寫。
6. 先做能用的版本，有真實內容和所有狀態，再加配色與動效。
7. 掃描程式碼、照檢查表實際操作一遍。必守沒過不交，並回報哪些沒測到。

<details>
<summary>來源互相矛盾時，採用哪個（23 條裡的 10 條）</summary>

| 題目 | 各家說法 | 採用 |
|---|---|---|
| 內文字級 | 14、15 或 16 px | 工具 14、一般 15、長文 16 |
| 滑入放大 | 禁止，或 1.05 | 不用。按下可縮到 0.97 |
| 送出按鈕 | 未填完就停用，或保持可按 | 保持可按，按下再指出問題 |
| 刪除 | 先跳確認，或直接做並可復原 | 能復原就不問，不能復原才確認 |
| 日期 | 完整日期，或相對時間 | 相對時間；日子本身是重點才寫日期 |
| 頁籤滑動底色 | 禁止，或推薦 | 頁籤用底線；2–5 個選項的分段控制可以滑 |
| 何時顯示載入 | 0.2、1 或 3 秒後 | 0.3 秒後；1 秒以上用骨架 |
| 通知停多久 | 3–10 秒，或等人關掉 | 4 秒起，字多就久一點；錯誤不自動消失 |
| 主要按鈕放哪 | 左邊，或右邊 | 單頁靠左，對話框靠右 |
| 觸控目標 | 24、40、44 或 48 px | 44；網頁底線 24，Android 48 |

其他在 [SKILL.md](SKILL.md)。

</details>

<details>
<summary>資料夾裡有什麼</summary>

| 路徑 | 內容 |
|---|---|
| [`SKILL.md`](SKILL.md) | 工作順序、目錄、裁決與底線 |
| [`references/guide/`](references/guide) | 29 個主題的規範，一個主題一頁 |
| [`references/`](references) | 更深的細節：配色、動效做法、各平台數值、罐頭設計代號、檢查表 |
| [`data/components.csv`](data/components.csv) | 索引：784 個元件，來自八個元件庫與這裡的模板 |
| [`assets/templates/`](assets/templates) | 15 個模板 |
| [`assets/upstream/`](assets/upstream) | 七個套件的官方範例，需要變化時用 |
| [`scripts/`](scripts) | `find_component.py`、`color.py`、`scan_ui.py`，只需要 Python 3 |
| [`vendor/ui-ux-pro-max/`](vendor/ui-ux-pro-max) | 可查詢的風格、配色、字體配對、圖表建議 |
| [`site/`](site) | 網站 |

</details>

## 安裝前

- 規則以繁體中文撰寫，agent 會用你的語言回答。
- 模板的文字是繁體中文；產品是別的語言時，agent 會一起翻譯。
- 模板是 React 19 + Tailwind v4；其他框架可以用規則和套件對照。
- 不適合後端、資料管線、簡報。
- 平常每個 session 多約 130 tokens，用到時再加約 2,300，另計 agent 打開的主題頁。

## 來源與授權

本專案採 [MIT](LICENSE)。規則都重新寫過、合併過，每一條只放在一個地方；大公司的內容只摘要，沒有照抄；第三方程式碼依各自的授權，列在 [licenses/](licenses/NOTICE.md)。

<details>
<summary>每個來源、用在哪裡、授權</summary>

| 來源 | 用在哪裡 | 授權 |
|---|---|---|
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 搜尋程式與設計資料，原樣放在 vendor/ | MIT |
| [Impeccable](https://github.com/pbakaus/impeccable) | 對齊、溢出、觸控、去 AI 味的規則與檢查 | Apache-2.0 |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | 行銷頁、照片、標題的規則 | MIT |
| [Emil Kowalski Skills](https://github.com/emilkowalski/skills) | 動效、拖曳、抽屜的規則 | MIT |
| [no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) | 罐頭設計目錄、檢查表、色票 | MIT |
| [design-anti-slop](https://github.com/prathameshagrawal/design-anti-slop) | 罐頭設計的分層與代號、審查流程 | MIT（寫在 README） |
| [Ant Design](https://ant.design/docs/spec/introduce) | 設計規範，每一條附出處；陰影值 | MIT |
| [cmdk](https://github.com/dip/cmdk) | ⌘K 模板與三種外觀範例 | MIT |
| [TanStack Table](https://github.com/TanStack/table) | 資料表模板與範例 | MIT |
| [dnd-kit](https://github.com/clauderic/dnd-kit) | 看板、排序模板與樹狀範例 | MIT |
| [input-otp](https://github.com/guilhermerodz/input-otp) | 驗證碼模板與 19 種範例 | MIT |
| [DayPicker](https://github.com/gpbl/react-day-picker) | 日期模板與範例 | MIT |
| [Embla](https://github.com/davidjerleke/embla-carousel) | 輪播模板與範例 | MIT |
| [NumberFlow](https://github.com/barvian/number-flow) | 數字模板與範例 | MIT |
| [react-dropzone](https://github.com/react-dropzone/react-dropzone) | 上傳模板的底層 | MIT |
| [Floating UI](https://github.com/floating-ui/floating-ui) | 浮層與提示模板的底層 | MIT |
| [Sonner](https://github.com/emilkowalski/sonner) | 通知模板的底層 | MIT |
| [shadcn/ui](https://ui.shadcn.com) | 索引 | MIT |
| [Magic UI](https://magicui.design) | 索引 | MIT |
| [Motion Primitives](https://motion-primitives.com) | 索引 | MIT |
| [Cult UI](https://www.cult-ui.com) | 索引 | MIT |
| [Libraries.dev](https://libraries.dev) | 索引 | MIT，模型另計 |
| [React Bits](https://reactbits.dev) | 索引 | MIT + Commons Clause，只收索引 |
| [Animate UI](https://animate-ui.com) | 索引 | MIT + Commons Clause，只收索引 |
| [Aceternity UI](https://ui.aceternity.com) | 索引 | 自訂授權，只收索引 |
| [Color for Designers](https://x.com/isaacdsign) | 配色規則的主幹（@isaacdsign） | 沒有標示授權，只取觀念與數值 |
| [Web Design is 95% Typography](https://ia.net/topics/the-web-is-all-about-typography-period) | 文字就是介面的立場（iA） | 沒有標示授權，只取觀念與數值 |
| [cuvii.dev](https://cuvii.dev) | 排版數值 | 沒有標示授權，只取觀念與數值 |
| [Apple](https://developer.apple.com/design/human-interface-guidelines) | Human Interface Guidelines，每一條附出處 | 沒有標示授權，只取觀念與數值 |
| [Google](https://m3.material.io) | Material 3, Android, People + AI Guidebook，每一條附出處 | 沒有標示授權，只取觀念與數值 |
| [Microsoft](https://fluent2.microsoft.design) | Fluent 2, Windows, Power BI，每一條附出處 | 沒有標示授權，只取觀念與數值 |
| [IBM](https://www.carbondesignsystem.com) | Carbon，每一條附出處 | 沒有標示授權，只取觀念與數值 |
| [Atlassian](https://atlassian.design) | Atlassian Design System，每一條附出處 | 沒有標示授權，只取觀念與數值 |

沒有採用哪些、為什麼，寫在 [references/sources.md](references/sources.md)。

</details>

## 修改

網站顯示的就是 skill 自己的檔案，改了模板、token 或索引，下次建置就會更新。

```sh
cd site
npm install
npm run dev     # http://localhost:4700
npm test        # 瀏覽器版的搜尋與配色，結果要和 Python 版一致
```

規則有錯、模板壞掉，請[開 issue](https://github.com/Gary0302/gary-uiux-skill/issues)。

作者：[Gary Yang](https://garyyang.in/)
