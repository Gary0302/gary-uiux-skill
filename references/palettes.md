# 色票、色階、對比

規則在 [guide/colour.md](guide/colour.md) 和 [guide/dark.md](guide/dark.md)。這裡是照著做時要查的數字和工具。

## 1. 現成的配色

沒有既有顏色、也沒有品牌色時才用。一淺一深配成一對，選定後不混用。更多：`python3 vendor/ui-ux-pro-max/scripts/search.py "產品類型 產業" --domain color`。

| 淺色 | 背景 | 表面 | 主色 | 文字 |
|---|---|---|---|---|
| Cloud Canvas | `#fafafa` | `#ffffff` | `#2563eb` | `#0f172a` |
| Pearl Minimal | `#f8f9fa` | `#ffffff` | `#0066cc` | `#212529` |
| Alabaster Pure | `#fcfcfc` | `#ffffff` | `#1d4ed8` | `#1e293b` |
| Frost Bright（tokens.css 的主色與文字） | `#f1f5f9` | `#f8fafc` | `#0f766e` | `#0f172a` |

| 深色 | 背景 | 表面 | 主色 | 文字 |
|---|---|---|---|---|
| Void Space | `#0d1117` | `#161b22` | `#58a6ff` | `#c9d1d9` |
| Slate Noir | `#0f172a` | `#1e293b` | `#38bdf8` | `#f1f5f9` |
| Charcoal Studio | `#1c1c1e` | `#2c2c2e` | `#0a84ff` | `#f2f2f7` |
| Obsidian Depth | `#0f0f0f` | `#1a1a1a` | `#00d4aa` | `#f5f5f5` |

## 2. 色階

```bash
python3 <skill>/scripts/color.py scale "#0f766e"         # 看色票與對比
python3 <skill>/scripts/color.py scale "#0f766e" --css   # 輸出變數，含帶色相的灰
```

| 用途 | 淺色 | 深色 |
|---|---|---|
| 選取底、淡提示底 | 50–100 | 800–900 |
| 主按鈕、連結 | 對白字過 4.5:1 的第一階，多半是 600 | 300 |
| 滑入 → 按下 | 再深一階 → 兩階 | 再淺一階 → 兩階 |

亮度不要信 HSL：黃和藍在 HSL 都是 50%，看起來一個很亮、一個很暗。工具用的 OKLCH 比較接近眼睛（黃 0.97、藍 0.45），但還是要放進畫面看過才算。

## 3. 每個狀態

| 狀態 | 做法 |
|---|---|
| 滑入 | 離背景更遠一階：淺色模式變深，深色模式變淺 |
| 按下 | 再一階 |
| 聚焦 | 2px 外框，離元件 2px，和背景 3:1。只加一圈淡色不夠 |
| 停用 | 退成灰，不留品牌色 |
| 選取 | 淡底加字重或勾 |

```html
<button class="bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed">
```

`tokens.css` 與 `shadcn-bridge.css` 都有這三個變數。

## 4. 對比

| 對象 | 最低 |
|---|---|
| 一般文字，含次要文字、placeholder、錯誤訊息 | 4.5:1 |
| 大字（24px，或 18.66px 粗體以上） | 3:1 |
| 長文內文，有條件時 | 7:1 |
| 輸入框邊框、圖示、焦點框、圖表線條 | 3:1 |

```bash
python3 <skill>/scripts/color.py audit src/globals.css        # 整份 token，明暗一起
python3 <skill>/scripts/color.py check "#526077" "#ffffff"    # 單一組
```

shadcn 的預設主題有幾組過不了（輸入框邊框、焦點框、淡底上的次要文字）。專案已經在用的話，回報後由使用者決定要不要改。

## 5. 顏色做完，測這四件事

1. **灰階**：在瀏覽器主控台跑 `document.documentElement.style.filter = 'grayscale(1)'`。看不出哪個是主按鈕，代表明暗沒拉開。
2. **對比**：`color.py audit` 零不合格，或說明留下哪幾組、為什麼。
3. **寫死的顏色**：`scan_ui.py src/ --only color`。
4. **真的畫面**：明暗都截圖看過，第一眼落在主要動作上。同一個灰在黑底上亮、在白底上暗，不要對著單獨的色塊做決定。
