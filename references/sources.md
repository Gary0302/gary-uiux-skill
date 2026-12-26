# 來源、授權、取捨

整理日：2026-12-26。

## 1. 每個來源用在哪裡

| 來源 | 怎麼用 | 授權 |
|---|---|---|
| cuvii.dev 字体排版 | 重寫進 typography.md | 頁面未標示授權，只取觀念與數值，未收原文 |
| iA, Web Design is 95% Typography（2006） | typography.md 的立場：文字就是介面 | 同上 |
| Apple HIG, Layout（2026-09 版） | layout.md 第 4、6 節 | 同上 |
| Atlassian Spacing | layout.md 的尺度與三段範圍 | 同上 |
| Ant Design 規範（layout，以及表單、回饋、資料格式、陰影、導覽、工作台、例外頁、互動原則等相鄰頁） | layout.md、interaction.md、ux.md、tokens.css 的兩級陰影 | MIT |
| ui-ux-pro-max | 規則併入各檔；搜尋程式與資料原樣放在 vendor/ | MIT |
| Isaac（@isaacdsign），Color for Designers（X 長文，2026-12-09） | color.md 的主幹：壓低大部分顏色、60-30-10、色階、可點同色、灰階測試、帶色相的灰與陰影 | 頁面未標示授權，只取觀念，未收原文與圖 |
| no-slop-ui 0.8.3 | anti-slop.md、checklist.md、color.md 的色票 | MIT |
| design-anti-slop | anti-slop.md 的分層與代號、workflows.md | README 標 MIT，repo 沒有 LICENSE 檔 |
| cmdk、input-otp、NumberFlow、Embla、dnd-kit、DayPicker、react-dropzone、TanStack Table、Floating UI、Sonner | components.md、模板、官方範例 | 全部 MIT |
| Motion Primitives、Cult UI、Libraries.dev | components.csv 索引 | MIT（Libraries.dev 的模型另計） |
| Animate UI | 索引與安裝指令；motion.md 的部分原則 | MIT + Commons Clause，不可再散布元件 |
| React Bits | 只有索引與安裝指令 | MIT + Commons Clause，不可再散布元件 |
| Aceternity UI | 只有索引與連結 | 自訂：可商用，不可再散布或做成模板販售 |

授權全文在 `licenses/`。

## 2. 去掉的重複

- typography 連結給了兩次，算一個。
- 「不要紫色漸層、毛玻璃、眉標、卡中卡、空話」在三個 skill 各寫一遍，合成 anti-slop.md 一份。
- 間距尺度在 Atlassian、Ant、ui-ux-pro-max、no-slop-ui 各有一套，合成 layout.md 一張表。
- 對比、焦點、觸控尺寸、減少動態在四處重複：對比放 color.md，焦點與觸控放 interaction.md，動態放 motion.md。
- 交付檢查表原本有三份，合成 checklist.md。
- Cult UI 索引裡 17 個 `animated-*` 是已停用的別名，和 `halo-*`、`rolling-number`、`prompt-composer` 重複，移除。
- 各家重複的微動畫（例如數字滾動）留在清單裡，但 micro-animations.md 第 3 節指定只選一個。
- shadcn 已經提供的元件，components.md 給對照，不要兩邊都裝。
- 「最高原則：不浪費使用者的注意力」是 Gary 2026-12-26 指定的，優先於所有來源。因此改掉兩條舊規則：首頁放 5–9 個區塊、超過 24 小時改用日期。

每條規則只有一個出處；其他檔要用時寫「見某檔」。更新時改那一處。

## 3. 沒有採用的

- Color for Designers 用「黑底疊透明度」取深色階：那是 Figma 的手法，只做得出偏暗的一側；改用 `color.py` 在 OKLCH 裡展開。它示範的淡藍焦點框和背景不到 3:1，也沒有照用。
- ui-ux-pro-max 附帶的 banner、logo、簡報、品牌、社群圖子技能，以及附的字型檔：不是介面工作。
- 原生桌面框架（WPF、JavaFX 等）的規則只留在資料庫裡，可用 `--stack` 查。
- Ant Design 的 24 欄當作選項，不當作規定。
- no-slop-ui 禁止 Segoe UI、Arial：改用 `system-ui`，Windows 上仍會落到系統字，這是合理結果。

## 4. 沒讀到的

- `https://x.com/i/history` 是個人瀏覽紀錄頁，要登入才看得到，沒有納入。要收錄的貼文請給單則網址。
- Aceternity 的安裝名稱沒有公開清單，索引只有網址代稱；安裝前開頁面確認。
- Ant Design「常用尺度」的兩組數列只有圖片，沒有抄錄；文字寫明的公式是 `8 + 8n`。

## 5. 更新方法

- 套件版本：`npm view <名稱> version`，主版號變了就改 components.md 該段、模板，並重跑型別檢查。
- 元件索引：React Bits 的 `https://reactbits.dev/r/registry.json`、Motion Primitives 的 `/c/registry.json`、Cult UI repo 的 `apps/www/registry.json`，欄位對應到 `data/components.csv`。
- 微動畫分級：新增項目先看原始碼有沒有處理減少動態、有沒有 WebGL，套 micro-animations.md 第 1 節的封頂規則；`components.csv` 的 tier、group、purpose_zh、reduced_motion、verified、note 欄與清單要一起改。
- 罐頭設計目錄會過期。某一條不再常見就刪，新的套路補到 V12。
