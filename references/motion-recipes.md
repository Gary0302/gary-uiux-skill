# 動效做法

要不要動、時間多少，規則在 [guide/motion.md](guide/motion.md)。現成的微動畫在 [micro-animations.md](micro-animations.md)。這裡是情境對照，以及自己做時的寫法（CSS 與 Jetpack Compose）。

## 1. 依情境找

| 情境 | 用 | 不要用 | 做法 |
|---|---|---|---|
| 等待 | 晚 0.3 秒才出現、至少留 0.5 秒 | 閃一下的轉圈 | [wait.md](recipes/wait.md) |
| 1–3 秒，知道版面 | 骨架 | 骨架和轉圈一起 | [wait.md](recipes/wait.md) |
| 送出、上傳、付款 | 按鈕變成進度，再變成勾 | 立刻完成的動作也變形 | [wait.md](recipes/wait.md) |
| AI 在想、在搜尋很多來源 | 點陣球 | 一般載入，會讓人以為有 AI | [wait.md](recipes/wait.md) |
| 這一塊正在工作 | 邊緣流光，同時只有一個 | 裝飾；光和底同色 | [edge-light.md](recipes/edge-light.md) |
| 相機或裝置啟動 | 設計過的蓋子，好了就打開 | 黑畫面加轉圈 | [scan.md](recipes/scan.md) |
| 掃描、對準 | 角框跟著目標；沒有座標才用掃描線 | 兩個都放；沒有真的在辨識 | [scan.md](recipes/scan.md) |
| 成功 | 形狀變化、打勾、一句話，0.5–1 秒內往下 | 只變綠色；要人按確定 | [scan.md](recipes/scan.md) |
| 查無資料 | 中性色、下一步 | 搖晃、紅色、錯誤音 | 直接換內容 |
| 真的故障 | 靜態畫面、原因、替代做法 | 任何循環動畫 | 直接換內容 |
| 按下 | 縮到 0.97 加變色 | 放開才有反應 | [touch.md](recipes/touch.md) |
| 2–5 個選項切換 | 滑動的選取塊，字色被邊緣切過去 | 選項很多、會換行 | [touch.md](recipes/touch.md) |
| 列表 → 詳細、縮圖 → 大圖 | 同一個東西展開 | 兩頁內容無關 | [touch.md](recipes/touch.md) |
| 進入相機、全螢幕、換主題 | 從手指的位置展開 | 每一次換頁都用 | [reveal.md](recipes/reveal.md) |
| 待機 | 一個慢的呼吸圈，或會眨眼的角色 | 閃爍、好幾個同時動 | [touch.md](recipes/touch.md)、[character.md](recipes/character.md) |
| 兒童、長輩、公共機器 | 角色用視線指出該看哪裡 | 壞消息、金錢、醫療內容旁邊 | [character.md](recipes/character.md) |
| 浮動按鈕展開 | 液態融合，字放在上面另一層 | 有字的元素、正式表單 | [reveal.md](recipes/reveal.md) |
| 圖片正在生成 | 馬賽克揭開，0.9 秒內 | 圖已經有了還遮住 | [reveal.md](recipes/reveal.md) |
| 單一徽章、獎章 | 每 6–7 秒掃一道反光 | 一直流動的金屬 | [reveal.md](recipes/reveal.md) |

## 2. 時間

| | 手機、電腦 | 看板、長輩、一臂以上的距離 |
|---|---|---|
| 按下 | 100–160ms | 100ms 內有反應，加變色和聲音 |
| 小元件進場 | 150–250 | 200–300 |
| 換頁 | 200–300 | 240–400 |
| 大面積展開 | 300–450 | 400–600 |
| 離場 | 進場的 60–70% | 同左 |
| 依序出現的間隔 | 30–50，總共 300 以內 | 重要文字不依序 |
| 循環一圈 | 至少 1.6 秒 | 至少 2.4 秒 |
| 提示最短停留 | 1 秒 | 每個字約 0.25 秒，至少 1.2 秒 |
| 位移 | 8–16px | 短邊的 1–2.5% |

- 變數在 `tokens.css`：`--duration-feedback`、`--duration-enter`、`--duration-exit`、`--ease-out-ui`、`--ease-in-out-ui`、`--ease-sheet`。
- 彈簧（Compose 的阻尼比 ζ 與剛性 k）：扣住目標 ζ 0.82、k 520；跟著目標 ζ 0.72、k 480；玩味 ζ 0.5–0.6。
- Motion（JS）的 `damping` 不是阻尼比：`damping = 2 × ζ × √(stiffness × mass)`。ζ 0.82、k 520 就是 37。

## 3. 減少動態

「減少」是拿掉位移、縮放、循環，留下淡入和狀態變化，不是全部關掉。

- 網頁：每個循環都要有 `prefers-reduced-motion` 分支，停下來的那一格要看得懂（掃描線停在中間，流光變成一圈亮邊）。`tokens.css` 已處理 CSS 動畫；JS 迴圈、Embla 自動播放、GSAP 要自己判斷；Motion 類元件看 micro-animations.md 第 4 節。
- Android：`animator_duration_scale` 設成 0 時，Compose 的 `InfiniteTransition` 會直接停在終點值，`delay()` 照走。所以終點要能當靜態畫面。

## 4. 用哪個工具

1. CSS transition、`@starting-style`、View Transitions。
2. 專案既有的 Motion（`motion/react`；`framer-motion` 是舊名）。
3. 現成元件：`find_component.py --micro --tier S,A`。
4. GSAP：複雜時間軸或捲動敘事才用。片段：`vendor/ui-ux-pro-max/scripts/search.py "scroll reveal" --domain gsap`。

網頁換畫面優先用 View Transitions：同一頁 `document.startViewTransition`，跨頁 `@view-transition { navigation: auto }`。不支援的瀏覽器直接切換。

## 5. 測到什麼程度

- 時間後面寫「估計」的，是從公開影片逐格看出來的（±1 格）；寫「源」的是讀原始碼。
- CSS 片段在無頭 Chrome 看過，開和不開「減少動態」都看過；改用語意色之後沒有重新截圖。
- Compose 片段用 BOM 2026.12.00、Kotlin 2.5.0 編譯通過，在 API 31 模擬器看過，動畫關閉時也看過；改色之後沒有重新編譯。
- 沒有測：Safari、Firefox、任何實機、長時間播放、實際效能。公共螢幕要在真機跑過一小時，看溫度和掉格。
