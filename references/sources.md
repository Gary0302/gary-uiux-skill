# 來源、授權、取捨

整理日：2026-12-27。

## 1. 六大設計系統

讀官方網站，每一句都比對過原文，連結在各主題頁的「大公司怎麼做」。只取觀念與數字，用自己的話寫，沒有收錄原文或圖。

| 公司 | 讀了什麼 |
|---|---|
| Apple | [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) |
| Google | [Material 3](https://m3.material.io)、Android 設計指南、[People + AI Guidebook](https://pair.withgoogle.com/guidebook) |
| Microsoft | [Fluent 2](https://fluent2.microsoft.design)、Windows 應用程式設計；圖表取自 Power BI 的說明 |
| IBM | [Carbon](https://www.carbondesignsystem.com) |
| Atlassian | [Atlassian Design System](https://atlassian.design) |
| Ant Design | [設計規範](https://ant.design/docs/spec/introduce)與 `design.md`；AI 取自 Ant Design X |

要留意：Material 3 正在從時間與曲線改成彈簧系統；Atlassian 的動效頁標示 Early Access、圓角標示可能會變；Carbon 的首次使用還沒有專屬規範。公司之間互相矛盾時，照 SKILL.md 的裁決表。

## 2. 其他 skill

| 來源 | 收了什麼 | 授權 |
|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable)（Paul Bakaus） | 63 條檢查對過一遍，收進沒有的：對齊、溢出、觸控、去 AI 味；部分變成 `scan_ui.py` 的規則 | Apache-2.0 |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill)（Leonxlnx） | 行銷頁：照片、標題、段落間距、送出後的說法 | MIT |
| [Emil Kowalski Skills](https://github.com/emilkowalski/skills) | 動效、拖曳、抽屜、跳版 | MIT |
| motion-craft（作者自己的 skill） | motion-recipes.md 與 recipes/：情境、時間、CSS 與 Compose 做法 | MIT |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 規則併入各主題；搜尋程式與資料原樣放在 vendor/ | MIT |
| no-slop-ui 0.8.3 | anti-slop.md、palettes.md 的色票 | MIT |
| design-anti-slop | anti-slop.md 的分層、workflows.md | README 標 MIT，repo 沒有 LICENSE 檔 |

各家的指令、評分、種子、風格配方沒有收。只收能檢查的規則，用自己的話重寫。

## 3. 文章

| 來源 | 用在哪 |
|---|---|
| cuvii.dev 字体排版 | typography、type-details.md |
| iA, Web Design is 95% Typography（2006） | 「畫面大部分是字」的立場 |
| Isaac（@isaacdsign），Color for Designers（2026-12-09） | colour 的主幹：壓低大部分顏色、60-30-10、色階、可點同色、灰階測試、帶色相的灰與陰影 |

三篇都沒有標示授權，只取觀念與數值，未收原文與圖。

## 4. 元件

| 來源 | 怎麼用 | 授權 |
|---|---|---|
| cmdk、input-otp、NumberFlow、Embla、dnd-kit、DayPicker、react-dropzone、TanStack Table、Floating UI、Sonner | components.md、模板、官方範例 | 全部 MIT |
| shadcn/ui、Magic UI、Motion Primitives、Cult UI、Libraries.dev | 索引；recipes/ 參考 Libraries.dev 的參數重寫 | MIT（Libraries.dev 的模型另計） |
| Animate UI、React Bits | 只有索引與安裝指令 | MIT + Commons Clause，不可再散布元件 |
| Aceternity UI | 只有索引與連結 | 自訂：可商用，不可再散布或做成模板販售 |

授權全文在 `licenses/`。

## 5. 每條規則只有一個出處

- 規則只寫在 `guide/` 的一個主題裡，其他檔要用時連過去。更新時改那一處，英文版 `site/guide/` 同名的檔案一起改；兩邊條數不同，網站會建置失敗。
- Cult UI 索引裡 17 個 `animated-*` 是已停用的別名，移除。各家重複的微動畫留在清單裡，但 micro-animations.md 第 3 節指定只選一個。
- 「最高原則：不浪費使用者的注意力」是作者自己定的，優先於所有來源。

## 6. 沒有採用的

- Taste 要求每頁都有動效、輸入框邊框 2:1、送出時才檢查；Impeccable 完全禁止標題上的小標與 Inter：和其他來源或 WCAG 衝突，照裁決表。
- Apple 建議必填欄位填完前停用「下一步」、不用會自己消失的訊息：列在主題頁供參考，沒有採用。
- Color for Designers 用「黑底疊透明度」取深色階：那是 Figma 的手法，只做得出偏暗的一側；改用 `color.py` 在 OKLCH 裡展開。它示範的淡藍焦點框和背景不到 3:1，也沒有照用。
- ui-ux-pro-max 附帶的 banner、logo、簡報、品牌、社群圖子技能，以及附的字型檔：不是介面工作。
- 原生桌面框架（WPF、JavaFX 等）的規則只留在資料庫裡，可用 `--stack` 查。
- Ant Design 的 24 欄當作選項，不當作規定。
- no-slop-ui 禁止 Segoe UI、Arial：改用 `system-ui`，Windows 上仍會落到系統字，這是合理結果。

## 7. 沒讀到的

- Aceternity 的安裝名稱沒有公開清單，索引只有網址代稱；安裝前開頁面確認。
- Ant Design「常用尺度」的兩組數列只有圖片，沒有抄錄；文字寫明的公式是 `8 + 8n`。

## 8. 更新方法

- 套件版本：`npm view <名稱> version`，主版號變了就改 components.md 該段、模板，並重跑型別檢查。
- 元件索引：React Bits 的 `https://reactbits.dev/r/registry.json`、Motion Primitives 的 `/c/registry.json`、Cult UI repo 的 `apps/www/registry.json`，欄位對應到 `data/components.csv`。
- 大公司的做法：官方改版後連結可能失效，先開頁面確認那句話還在，再改中英兩份主題檔。
- 微動畫分級：新增項目先看原始碼有沒有處理減少動態、有沒有 WebGL，套 micro-animations.md 第 1 節的封頂規則；`components.csv` 的 tier、group、purpose_zh、reduced_motion、verified、note 欄與清單要一起改。
- 罐頭設計目錄會過期。某一條不再常見就刪，新的套路補到 anti-slop.md。
