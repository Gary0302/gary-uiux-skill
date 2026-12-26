# 文字排版

> 畫面大部分是字。字排好，就完成大半。

## 必守

- **手機輸入框的字至少 16px。** 再小，iOS 會自動放大整頁。
- **數字、金額、日期不能被截斷。**
- **長字串要能斷行。** 編號、網址、使用者輸入的字用 `overflow-wrap: anywhere`。
- **標出語言。** 繁中 `lang="zh-Hant"`，字形和標點位置才會對；裡面的英文段落標 `lang="en"`。

## 預設

- **一套系統 3–5 種字級，最多三種字重。** 內文 400、標籤 500、標題 600。
- **先用距離和字重分層級，再用字級，最後才用顏色。**
- **標題至少比內文大 1.25 倍。** 很密的清單可以改用字重。
- **主標題在每個寬度都不超過兩行。** 放不下就縮小。英文五個詞以上用 40–64px，80px 以上只給很短的標題。
- **一行中文約 40 字，英文 45–75 字元。** `max-width` 寫在設定字級的那個元素上，`ch` 才算得對。
- **行高用倍數，不用固定 px。** 一行越長，行高越大。
- **標題 `text-wrap: balance`，內文 `text-wrap: pretty`。**
- **靠左對齊，不要兩端對齊。** 瀏覽器會把字距拉得忽大忽小。
- **會變動或要比較的數字用 `tabular-nums`。**
- **中英之間的空隙交給 `text-autospace: normal`。** 資料裡不要塞空格，會影響複製和搜尋。
- **字體先寫拉丁，再寫中文。** `Inter, system-ui, 'PingFang TC', 'Noto Sans TC'`。
- **中文內文用系統字。** 一套中文字型動輒數 MB，要用就用切片的版本。
- **用到的粗體和斜體都要有檔案。** 缺了，瀏覽器會自己造一個假的。標題加 `font-synthesis: none` 就看得出來。
- **換字型時不跳行。** `font-display: swap`，備用字型用 `size-adjust` 對齊寬度。
- **字距只動拉丁字。** 48px 以上約 -0.03em，不超過 -0.04em。中文不動。
- **整句不要全大寫。**
- **等寬字只給程式碼、數據和編號。** 行內程式碼縮成 0.875em，看起來才一樣大。
- **使用者打的名字加 `dir="auto"`。** 阿拉伯文的名字才不會亂掉。

## 看情況

| 情況 | 做法 |
|---|---|
| 長文 | 16px，行高中文 1.75、英文 1.6 |
| 一般產品介面 | 15px，行高 1.6 |
| 密集工具、表格 | 14px，行高 22px |
| 次要說明 | 13px；標籤和時間 12px，不再小 |
| 工具的標題 | 固定大小。行銷頁才用 `clamp()` 隨寬度變 |
| 一行放不下 | 能換行就換行。檔名、路徑、編號截中間，標題截尾，都要有看到全文的方法 |
| 品牌頁選字體 | 用品牌自己的。Inter、Geist、Space Grotesk 留給工具 |

## 大公司怎麼做

| 公司 | 做法 |
|---|---|
| Apple | iPhone 內文 17pt、最小 11pt；Mac 內文 13pt、最小 10pt。 [出處](https://developer.apple.com/design/human-interface-guidelines/typography) |
| Google | 任何視窗寬度，一行都在 40–60 個字元。 [出處](https://m3.material.io/foundations/layout/breakpoints/overview) |
| Microsoft | Windows 一般字不小於 12px，半粗體不小於 14px。 [出處](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography) |
| IBM | 產品畫面以 14px 為底，網頁以 16px 為底。 [出處](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets) |
| Atlassian | 長文至少 16px；整套系統最小 12px。 [出處](https://atlassian.design/foundations/typography/applying-typography) |
| Ant Design | 展示頁以外，一個產品只用三到五種字級。 [出處](https://ant.design/docs/spec/font/) |

## 現成的

- 樣式：`assets/styles/typography.css`
- 細節：[type-details.md](../type-details.md)
