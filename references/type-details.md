# 字體與中英混排的細節

規則在 [guide/typography.md](guide/typography.md)，文案在 [guide/writing.md](guide/writing.md)。要套用的 CSS 已寫在 `assets/styles/typography.css`。

## 1. 字級的細節

- 介面的起手尺度：11、13、14、15，加上 20 與 30 兩級標題。展示頁另外算。
- 要新增一級之前，先試字重或間距。
- 表格的單行標籤可收到 18px 行高，出現多段文字就放回 24px。
- 行高很緊又 `overflow: hidden` 時，g、y、p 的下緣會被切掉。
- 內文用 Inter 這類可變字體時，字重可以用 450。
- 同樣 16px，不同字體看起來的大小差很多（x 高度約 7–8.7px）。混用時以看起來一樣大為準，不是數字一樣。
- 覺得字太重時，先降字重，再考慮改顏色。
- 同字級的 15px 標題，上 22px、下 6px 就足以讀成標題。
- 11px 全大寫只給真的分類，字距 +0.09em 左右。

## 2. 欄寬

- 中文約 40 字：`max-width: 40ic`（退回 `40em`）。英文預設 `65ch`。手機 35–60 字元。
- 寬螢幕多出來的空間給旁欄、目錄或留白，不要讓段落貼滿。

## 3. 中文與斷行

- 中文幾乎每個字之間都能斷。關鍵詞可用 `white-space: nowrap` 包住，但寬、中、窄三種寬度都要看過；使用者產生的內容不要加。
- 行銷標題照語意斷行，不要為了兩行等長把詞切開。
- 數字與單位黏在一起：`128&nbsp;GB`。
- 一般文章不要用 `word-break: break-all`。
- `text-autospace: normal` 支援 Chrome 140+、Safari 18.4+、Firefox 145+，預設關閉。要支援舊瀏覽器的靜態文案，才手動加半形空格。間距上限約四分之一個中文字寬。
- 句號、逗號這類全形標點的墨色只占半格。置中的標題若以句號結尾會偏左，拿掉句號，或補償約半個字。
- 拉丁字在中文旁邊看起來偏小時微調大一點，看起來偏重就降字重。

## 4. 選字體

- 一套主要字體，加最多一套等寬。要第二套得說得出它負責什麼（例如只有大標用襯線）。
- 起點：無襯線 Inter、Geist；襯線 Newsreader、Lora、Halant；等寬 Geist Mono、JetBrains Mono；中文 Noto Sans TC、Noto Serif TC。這些是起點，不是答案。
- 介面小字要分得出 I、l、1，也要分得出 rn 與 m。
- 要配對：`python3 vendor/ui-ux-pro-max/scripts/search.py "editorial serif" --domain typography`。

## 5. 載入

- 中文網頁字型用按 `unicode-range` 切片的版本，固定文案的頁面做子集化。
- 一個孤立的字（例如語言切換鈕）改用系統字或 SVG，免得為它下載整片。
- 備用字型用 `size-adjust` 對齊寬度。Safari 27.3 以前只支援 `size-adjust`。

## 6. 日期與數字

- 相對時間：`new Intl.RelativeTimeFormat('zh-TW', { numeric: 'auto' })`，`format(-1, 'week')` 就是「上週」。單位要自己選：滿 7 天用週、滿一個月用月、滿一年用年，週、月、年照日曆算，不要拿天數硬除。
- 靜態頁面：HTML 裡寫 `<time datetime="2026-12-26">` 加完整日期，在瀏覽器裡才換成相對時間。
- 同一年省略年份。區間 `2026-12-01 ~ 2026-12-31`。
- 信箱遮蔽：留前三碼與網域。
