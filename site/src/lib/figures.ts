import type { Lang } from './content'

/** One do and one don't per topic, drawn with the page's own colours. 320 × 180 units. */
type Tone = 'ink' | 'soft' | 'line' | 'fill' | 'card' | 'brand' | 'on' | 'bad' | 'none' | (string & {})
const TONES: Record<string, string> = {
  ink: 'var(--foreground)', soft: 'var(--muted-foreground)', line: 'var(--border)', fill: 'color-mix(in oklab, var(--foreground) 11%, var(--card))', card: 'var(--card)',
  brand: 'var(--primary)', on: 'var(--primary-foreground)', bad: 'var(--destructive)', field: 'var(--input)', none: 'none',
}
const tone = (t: Tone) => TONES[t] ?? t
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!)

type Box = { fill?: Tone; stroke?: Tone; r?: number; w?: number; dash?: string; o?: number }
const box = (x: number, y: number, w: number, h: number, { fill = 'card', stroke = 'none', r = 4, w: sw = 1, dash, o }: Box = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${tone(fill)}" stroke="${tone(stroke)}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}${o ? ` opacity="${o}"` : ''}/>`
/** A line of text you are not meant to read */
const bar = (x: number, y: number, w: number, t: Tone = 'line', h = 7) => box(x, y, w, h, { fill: t, r: h / 2 })
type Text = { size?: number; weight?: number; tone?: Tone; at?: 'start' | 'middle' | 'end'; mono?: boolean }
const text = (x: number, y: number, s: string, { size = 12, weight = 400, tone: t = 'ink', at = 'start', mono }: Text = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${tone(t)}" text-anchor="${at}"${mono ? ' font-family="var(--font-code)"' : ''}>${esc(s)}</text>`
const button = (x: number, y: number, w: number, s: string, kind: 'main' | 'quiet' | 'bad' = 'main', h = 28) =>
  box(x, y, w, h, { fill: kind === 'quiet' ? 'card' : kind === 'bad' ? 'bad' : 'brand', stroke: kind === 'quiet' ? 'field' : 'none', r: 6 }) +
  text(x + w / 2, y + h / 2 + 4, s, { size: 11, weight: 500, tone: kind === 'quiet' ? 'ink' : 'on', at: 'middle' })
const path = (d: string, t: Tone, { w = 2, dash, fill = 'none' }: { w?: number; dash?: string; fill?: Tone } = {}) =>
  `<path d="${d}" fill="${tone(fill)}" stroke="${tone(t)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const dot = (x: number, y: number, r: number, t: Tone) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${tone(t)}"/>`
const panel = (x: number, y: number, w: number, h: number) => box(x, y, w, h, { stroke: 'line', r: 8 })
const trash = (x: number, y: number, t: Tone = 'ink') => path(`M${x} ${y + 4}h14M${x + 5} ${y + 4}v-3h4v3M${x + 2} ${y + 4}l1 12h8l1-12`, t, { w: 1.5 })
const arrow = (x1: number, x2: number, y: number, t: Tone = 'soft') => path(`M${x1} ${y}H${x2}M${x2 - 5} ${y - 4}l5 4l-5 4`, t, { w: 1.5 })

export type Panel = { art: string; note: string }
type Pair = { good: Panel; bad: Panel }

export function figure(topic: string, lang: Lang): Pair | undefined {
  const zh = lang === 'zh'
  const t = (a: string, b: string) => (zh ? a : b)
  const pair = (good: string, goodZh: string, goodEn: string, bad: string, badZh: string, badEn: string): Pair => ({
    good: { art: good, note: t(goodZh, goodEn) },
    bad: { art: bad, note: t(badZh, badEn) },
  })
  const row = (y: number, name: string, value: string, at: 'start' | 'end') => text(72, y, name) + text(at === 'end' ? 250 : 176, y, value, { at }) + box(60, y + 9, 200, 1, { fill: 'line', r: 0 })

  switch (topic) {
    case 'layout':
      return pair(
        box(40, 24, 150, 132, { fill: 'brand', r: 6 }) + box(202, 24, 78, 60, { fill: 'fill' }) + box(202, 96, 78, 60, { fill: 'fill' }),
        '一塊最重要，其他約一半大', 'One block leads, the rest are half its size',
        box(40, 24, 114, 60, { fill: 'fill' }) + box(166, 24, 114, 60, { fill: 'fill' }) + box(40, 96, 114, 60, { fill: 'fill' }) + box(166, 96, 114, 60, { fill: 'fill' }),
        '每塊一樣重，不知道先看哪裡', 'Everything weighs the same',
      )
    case 'spacing': {
      const pairs = (ys: number[]) => ys.map((y, i) => bar(80, y, i % 2 ? 130 : 56, i % 2 ? 'line' : 'soft')).join('')
      return pair(
        pairs([26, 39, 77, 90, 128, 141]), '標籤貼著自己的值，組和組拉開', 'Labels hug their values, groups stand apart',
        pairs([26, 49, 72, 95, 118, 141]), '距離都一樣，看不出誰和誰一組', 'Equal gaps, so nothing belongs together',
      )
    }
    case 'typography':
      return pair(
        text(60, 46, t('九月的發票', 'Invoices for September'), { size: 18, weight: 600 }) + [66, 82, 98, 114].map((y, i) => bar(60, y, [180, 172, 184, 96][i])).join(''),
        '標題夠大，一行不太長', 'A clear heading and a short line',
        text(12, 34, t('九月的發票', 'Invoices for September'), { size: 12 }) + [46, 57, 68, 79, 90, 101].map((y, i) => bar(12, y, [296, 290, 296, 285, 292, 120][i])).join(''),
        '標題和內文一樣大，一行拉滿', 'Heading as small as the body, lines edge to edge',
      )
    case 'colour': {
      const cards = (tones: Tone[], strokes: boolean) => tones.map((c, i) => box(40 + i * 82, 30, 74, 68, { fill: c, stroke: strokes ? 'line' : 'none', r: 6 }) + bar(50 + i * 82, 44, 34, strokes ? 'line' : '#ffffffb0') + bar(50 + i * 82, 60, 50, strokes ? 'line' : '#ffffffb0', 12)).join('')
      return pair(
        cards(['card', 'card', 'card'], true) + button(40, 118, 96, t('開立發票', 'New invoice')), '只有要按的地方有顏色', 'Colour only where you click',
        cards(['#7c3aed', '#ea580c', '#0891b2'], false) + box(40, 118, 96, 28, { fill: '#db2777', r: 6 }) + text(88, 136, t('開立發票', 'New invoice'), { size: 11, weight: 500, tone: '#fff', at: 'middle' }), '每張卡一個顏色，都在搶', 'A colour per card, all competing',
      )
    }
    case 'dark':
      return pair(
        box(0, 0, 320, 180, { fill: '#17191c', r: 0 }) + box(60, 34, 200, 112, { fill: '#25282d', r: 8 }) + bar(80, 56, 90, '#e4e6ea', 9) + bar(80, 78, 150, '#9aa0a8') + bar(80, 94, 120, '#9aa0a8'), '深灰的底，面板再亮一點', 'Dark grey, with a lighter panel',
        box(0, 0, 320, 180, { fill: '#000', r: 0 }) + box(60, 34, 200, 112, { fill: '#050505', r: 8 }) + bar(80, 56, 90, '#fff', 9) + bar(80, 78, 150, '#3f3f46') + bar(80, 94, 120, '#3f3f46'), '純黑配純白，面板和說明看不見', 'Pure black and white; the panel vanishes',
      )
    case 'depth': {
      const shade = (x: number, y: number, w: number, h: number) => [8, 5, 2].map((s) => box(x - s, y - s + 5, w + s * 2, h + s * 2, { fill: '#000', r: 8 + s, o: 0.08 })).join('')
      const card = (x: number, y: number) => bar(x + 12, y + 14, 40, 'soft') + bar(x + 12, y + 30, 72)
      return pair(
        panel(40, 24, 110, 58) + card(40, 24) + panel(40, 96, 110, 58) + card(40, 96) + shade(176, 48, 104, 84) + box(176, 48, 104, 84, { stroke: 'line', r: 8 }) + [64, 86, 108].map((y) => bar(190, y, 66, 'soft')).join(''), '卡片用邊框，浮起來的選單才有陰影', 'Cards get borders, the floating menu a shadow',
        [[40, 24], [170, 24], [40, 100], [170, 100]].map(([x, y]) => shade(x, y, 110, 56) + box(x, y, 110, 56, { r: 8 }) + card(x, y)).join(''), '每張卡都浮著，陰影就沒有意思', 'If every card floats, shadow means nothing',
      )
    }
    case 'icons':
      return pair(
        box(90, 72, 140, 36, { stroke: 'field', r: 6 }) + trash(112, 82) + text(136, 94, t('刪除發票', 'Delete invoice'), { size: 13 }), '圖示加文字，不用猜', 'Icon and word, no guessing',
        [70, 116, 162, 208].map((x) => box(x, 70, 40, 40, { fill: 'brand', r: 8 })).join('') + path('M82 90h16M90 82v16M128 96l8-12l8 12zM176 84h12v12h-12zM222 90a6 6 0 1 0 12 0a6 6 0 1 0-12 0', 'on'), '四個方塊，看不出哪個是什麼', 'Four tiles, no idea which is which',
      )
    case 'media': {
      const hills = box(0, 0, 320, 180, { fill: '#8fb8c9', r: 0 }) + `<path d="M0 110L70 56l58 48l52-66l76 74l64-40V180H0z" fill="#51707c"/><path d="M0 142l90-34l96 30l134-36V180H0z" fill="#e9dfc8"/>`
      const fade = '<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></linearGradient></defs><rect y="84" width="320" height="96" fill="url(#fade)"/>'
      const title = (y: number) => text(20, y, t('週六早上的市集', 'The Saturday market'), { size: 18, weight: 600, tone: '#fff' })
      return pair(hills + fade + title(160), '只暗化字後面那一塊', 'Darken only behind the words', hills + title(148), '白字壓在亮的地方，看不清楚', 'White on the bright part, hard to read')
    }
    case 'motion':
      return pair(
        box(110, 62, 100, 56, { stroke: 'line', dash: '4 4', r: 8, o: 0.7 }) + panel(110, 48, 100, 56) + bar(124, 64, 48, 'soft') + bar(124, 80, 70) + path('M232 108V76M228 81l4-5l4 5', 'soft', { w: 1.5 }) + text(244, 96, '12px', { size: 11, tone: 'soft' }), '移一點點就停，200ms', 'A short move, 200ms',
        box(8, 116, 60, 34, { stroke: 'line', dash: '4 4', r: 8 }) + box(86, 90, 74, 42, { stroke: 'line', dash: '4 4', r: 8 }) + panel(196, 36, 100, 56) + bar(210, 52, 48, 'soft') + bar(210, 68, 70) + path('M44 104C80 60 130 44 184 58M177 52l7 6l-8 5', 'soft', { w: 1.5 }), '從畫面外飛進來，每次都要等', 'Flies in from outside, and you wait every time',
      )
    case 'buttons':
      return pair(
        button(76, 76, 64, t('取消', 'Cancel'), 'quiet') + button(148, 76, 96, t('開立發票', 'Create invoice')), '一個主要按鈕，寫出會做什麼', 'One main button that says what it does',
        button(48, 76, 68, t('取消', 'Cancel')) + button(126, 76, 68, t('確定', 'OK')) + button(204, 76, 68, t('送出', 'Submit')), '三顆一樣重，字也沒說清楚', 'Three alike, and none says what it does',
      )
    case 'forms':
      return pair(
        text(60, 48, t('到期日', 'Due date'), { weight: 500 }) + box(60, 58, 200, 32, { stroke: 'bad', r: 6, w: 1.5 }) + text(72, 79, '12/32') + text(60, 108, t('日期要像 2026-12-26', 'Write it like 2026-12-26'), { size: 11, tone: 'bad' }) + button(60, 124, 72, t('儲存', 'Save')), '標籤一直在，錯誤說怎麼修', 'The label stays, the error says how to fix it',
        box(60, 28, 200, 24, { fill: 'bad', r: 4 }) + text(160, 44, t('輸入錯誤', 'Invalid input'), { size: 11, tone: 'on', at: 'middle' }) + box(60, 64, 200, 32, { stroke: 'field', r: 6 }) + text(72, 85, t('請輸入到期日', 'Please enter due date'), { tone: 'soft' }) + box(60, 108, 200, 32, { stroke: 'field', r: 6 }) + text(72, 129, '12/32'), '不知道哪一欄錯、錯在哪', 'Which field? What is wrong?',
      )
    case 'navigation': {
      const nav = (items: string[], on: number) => panel(60, 22, 128, 136) + items.map((s, i) => (i === on ? box(68, 34 + i * 29, 112, 26, { fill: 'fill', r: 5 }) : '') + text(80, 51 + i * 29, s, { weight: i === on ? 600 : 400, tone: i === on ? 'ink' : 'soft' })).join('') + [40, 58, 76].map((y, i) => bar(208, y, [64, 80, 52][i])).join('')
      return pair(nav([t('開立發票', 'New invoice'), t('催款', 'Reminders'), t('客戶', 'Customers'), t('稅務', 'Tax')], 1), '用要做的事命名，標出現在在哪', 'Named by task, current place marked', nav([t('總覽', 'Overview'), t('分析', 'Analytics'), t('報表', 'Reports'), t('專案', 'Projects')], -1), '哪個產品都一樣，也不知道在哪頁', 'Fits any product, and no sign of where you are')
    }
    case 'dialogs':
      return pair(
        panel(40, 30, 240, 120) + text(58, 60, t('刪除 3 張發票？', 'Delete 3 invoices?'), { size: 14, weight: 600 }) + text(58, 82, t('刪除後無法復原。', 'This cannot be undone.'), { tone: 'soft' }) + button(104, 108, 56, t('保留', 'Keep'), 'quiet') + button(168, 108, 96, t('刪除 3 張', 'Delete 3'), 'bad'), '說出會刪什麼，按鈕寫同一件事', 'Says what goes, and the button repeats it',
        panel(40, 30, 240, 120) + text(160, 74, t('確定嗎？', 'Are you sure?'), { size: 14, weight: 600, at: 'middle' }) + button(92, 108, 60, t('取消', 'Cancel')) + button(168, 108, 60, t('確定', 'OK')), '確定什麼？按了會怎樣？', 'Sure of what? What will happen?',
      )
    case 'lists':
      return pair(
        row(52, t('大安店', 'North'), '1,240.00', 'end') + row(84, t('信義店', 'Harbour'), '980.50', 'end') + row(116, t('中山店', 'Station'), '12,006.00', 'end'), '數字靠右、小數位一致，一眼比大小', 'Right-aligned with equal decimals, easy to compare',
        row(52, t('大安店', 'North'), '1240', 'start') + row(84, t('信義店', 'Harbour'), '980.5', 'start') + row(116, t('中山店', 'Station'), '12006.00', 'start'), '靠左又長短不一，要一個一個讀', 'Left-aligned and uneven, read one by one',
      )
    case 'charts': {
      const grid = [50, 80, 110, 140].map((y) => box(40, y, 240, 1, { fill: 'line', r: 0 })).join('')
      return pair(
        text(40, 32, t('九月起，退貨變多', 'Returns have grown since September'), { weight: 600 }) + grid + path('M40 126L88 128L136 122L184 124L232 118', 'soft', { w: 1.5 }) + path('M40 118L88 116L136 110L184 82L232 62', 'brand', { w: 3 }) + text(240, 66, t('退貨', 'Returns'), { size: 11, weight: 600, tone: 'brand' }) + text(240, 122, t('換貨', 'Swaps'), { size: 11, tone: 'soft' }), '標題就是結論，只強調一條線', 'The title is the point; one line stands out',
        text(40, 32, t('退貨趨勢', 'Return trend')) + grid + (['#7c3aed', '#ea580c', '#0891b2', '#db2777', '#65a30d'] as Tone[]).map((c, i) => path(`M40 ${70 + i * 14}L88 ${120 - i * 12}L136 ${64 + i * 16}L184 ${126 - i * 14}L232 ${72 + i * 12}`, c)).join('') + (['#7c3aed', '#ea580c', '#0891b2', '#db2777', '#65a30d'] as Tone[]).map((c, i) => dot(48 + i * 42, 160, 4, c) + bar(56 + i * 42, 157, 24)).join(''), '五條一樣重，還要回頭對圖例', 'Five equal lines and a legend to decode',
      )
    }
    case 'search': {
      const field = (q: string) => box(50, 26, 220, 34, { stroke: 'field', r: 6 }) + path('M64 43a5 5 0 1 0 10 0a5 5 0 1 0-10 0M73 47l4 4', 'soft', { w: 1.5 }) + text(84, 47, q)
      return pair(field(t('發漂', 'invoive')) + text(50, 90, t('找不到「發漂」', 'Nothing for “invoive”'), { weight: 500 }) + text(50, 112, t('你要找的是', 'Did you mean'), { tone: 'soft' }) + text(zh ? 116 : 134, 112, t('發票', 'invoice'), { tone: 'brand', weight: 500 }) + button(50, 126, 76, t('清除搜尋', 'Clear'), 'quiet'), '說搜了什麼，給下一步', 'Says what was searched and what to do next', field(t('發漂', 'invoive')) + text(160, 112, t('無資料', 'No data'), { tone: 'soft', at: 'middle' }), '是打錯字，還是真的沒有？', 'A typo, or really nothing?')
    }
    case 'loading':
      return pair(
        [30, 72, 114].map((y) => dot(76, y + 16, 14, 'fill') + bar(102, y + 6, 90, 'fill', 9) + bar(102, y + 21, 140, 'fill')).join(''), '骨架和內容同形狀，到了不會跳', 'A skeleton in the shape of the content',
        path('M160 74a16 16 0 1 1-15 11', 'soft', { w: 3 }), '一片空白，不知道在等什麼', 'A blank page, waiting for who knows what',
      )
    case 'transitions': {
      const frame = (x: number, inner: string) => panel(x, 38, 82, 104) + inner
      const list = (x: number) => [52, 76, 100].map((y, i) => box(x + 8, y, 66, 18, { fill: i === 1 ? 'brand' : 'fill', r: 3 })).join('')
      const page = (x: number, full: boolean) => box(x + 8, 48, 66, 26, { fill: 'brand', r: 3 }) + [84, 98, 112].map((y, i) => bar(x + 8, y, [66, 58, 40][i], full ? 'soft' : 'fill')).join('')
      return pair(
        frame(24, list(24)) + arrow(109, 117, 90) + frame(120, page(120, false)) + arrow(205, 213, 90) + frame(216, page(216, true)), '點的那張帶過去，其餘陸續補上', 'What you pressed comes along, the rest fills in',
        frame(24, list(24)) + arrow(109, 117, 90) + frame(120, '') + arrow(205, 213, 90) + frame(216, page(216, true)), '中間白掉一下，每次都要重新找', 'It goes blank, and you start looking again',
      )
    }
    case 'feedback':
      return pair(
        panel(44, 42, 232, 96) + text(60, 70, t('3 張照片沒有上傳', '3 photos did not upload'), { weight: 600 }) + text(60, 90, t('網路斷了，其他 9 張都好了', 'Connection lost. The other 9 are done'), { size: 11, tone: 'soft' }) + button(60, 102, 104, t('重試 3 張照片', 'Retry 3 photos')), '說哪幾張、為什麼，給重試', 'Which ones, why, and a retry',
        box(150, 128, 154, 36, { fill: 'bad', r: 8 }) + text(227, 150, t('發生錯誤', 'Something went wrong'), { tone: 'on', at: 'middle' }) + [40, 56, 72].map((y, i) => bar(40, y, [140, 170, 110][i], 'fill')).join(''), '四秒後消失，什麼也沒說', 'Gone in four seconds, and it said nothing',
      )
    case 'empty':
      return pair(
        text(160, 66, t('還沒有發票', 'No invoices yet'), { size: 15, weight: 600, at: 'middle' }) + text(160, 88, t('開立後會列在這裡', 'New ones are listed here'), { tone: 'soft', at: 'middle' }) + button(108, 104, 104, t('開立第一張', 'Create the first')), '說這裡會有什麼，給第一步', 'What will be here, and the first step',
        text(160, 94, t('沒有資料', 'No data'), { tone: 'soft', at: 'middle' }), '然後呢？', 'And now?',
      )
    case 'touch': {
      const finger = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${tone('brand')}" opacity=".18"/>`
      return pair(
        [104, 160, 216].map((x, i) => box(x - 22, 68, 44, 44, { fill: 'none', stroke: 'field', dash: '3 3', r: 8 }) + box(x - 10, 80, 20, 20, { fill: i === 1 ? 'brand' : 'soft', r: 5 })).join('') + finger(160, 90, 21) + text(160, 134, '44px', { size: 11, tone: 'soft', at: 'middle' }), '看起來小，可以按的範圍夠大', 'Looks small, but the hit area is not',
        [140, 160, 180].map((x) => box(x - 8, 82, 16, 16, { fill: 'soft', r: 4 })).join('') + finger(160, 90, 21) + text(160, 134, '16px', { size: 11, tone: 'soft', at: 'middle' }), '手指一次蓋住三個', 'One finger covers all three',
      )
    }
    case 'access':
      return pair(
        button(56, 76, 96, t('儲存', 'Save'), 'quiet') + button(172, 76, 96, t('寄出', 'Send')) + box(168, 72, 104, 36, { fill: 'none', stroke: 'brand', w: 2, r: 9 }), '看得出按 Enter 會按到哪一顆', 'You can see what Enter will press',
        button(56, 76, 96, t('儲存', 'Save'), 'quiet') + button(172, 76, 96, t('寄出', 'Send')), '焦點在哪？只能用猜的', 'Where is the focus? Guess',
      )
    case 'flow': {
      const line = (y: number, a: string, b: string, strong = false) => text(64, y, a, { weight: strong ? 600 : 400, tone: strong ? 'ink' : 'soft' }) + text(256, y, b, { at: 'end', weight: strong ? 600 : 400 })
      return pair(
        panel(48, 18, 224, 146) + line(44, t('專業版，一個月', 'Pro, one month'), 'NT$285') + line(64, t('稅', 'Tax'), 'NT$14') + line(88, t('總額', 'Total'), 'NT$299', true) + text(64, 108, t('1 月 26 日續訂，設定裡可取消', 'Renews 26 Jan. Cancel in settings'), { size: 10.5, tone: 'soft' }) + button(64, 120, 192, t('支付 NT$299', 'Pay NT$299')), '付多少、何時續訂、怎麼取消', 'How much, when it renews, how to cancel',
        panel(48, 18, 224, 146) + text(160, 62, t('開始使用專業版', 'Start using Pro'), { size: 14, weight: 600, at: 'middle' }) + button(64, 84, 192, t('繼續', 'Continue')) + bar(84, 128, 152, 'fill', 4) + bar(100, 137, 120, 'fill', 4), '價錢藏在小字裡', 'The price hides in the small print',
      )
    }
    case 'onboarding':
      return pair(
        panel(44, 26, 232, 128) + text(62, 54, t('匯入客戶名單', 'Import your customers'), { weight: 600 }) + text(62, 74, t('貼上，或拖一個檔案進來', 'Paste them, or drop a file'), { size: 11, tone: 'soft' }) + box(62, 86, 196, 30, { fill: 'none', stroke: 'field', dash: '4 4', r: 6 }) + text(62, 138, t('先用範例資料試試', 'Try it with sample data'), { size: 11, tone: 'brand', weight: 500 }), '第一個畫面就能做一件事', 'The first screen lets you do something',
        [44, 62, 80, 98].map((y, i) => bar(36, y, [120, 150, 90, 140][i], 'fill', 9)).join('') + box(130, 60, 158, 92, { fill: 'ink', r: 8 }) + text(144, 84, t('歡迎！認識側欄', 'Welcome! The sidebar'), { size: 11, weight: 600, tone: 'card' }) + text(144, 104, t('側欄可以切換頁面', 'It switches pages'), { size: 11, tone: 'card' }) + text(144, 138, '1 / 9', { size: 11, tone: 'card' }) + text(274, 138, t('下一步', 'Next'), { size: 11, weight: 600, tone: 'card', at: 'end' }), '九步導覽，而且跳不過', 'Nine steps, and no way to skip',
      )
    case 'writing': {
      const lines = (rows: [string, string][]) => rows.map(([a, b], i) => text(56, 48 + i * 40, a, { size: 11, tone: 'soft' }) + text(56, 65 + i * 40, b, { size: 13, weight: 500 })).join('')
      const labels = [t('上次登入', 'Last sign-in'), t('儲存空間', 'Storage'), t('付款', 'Payment')]
      return pair(lines([[labels[0], t('昨天', 'Yesterday')], [labels[1], t('還剩 3 天會滿', 'Full in 3 days')], [labels[2], t('卡片過期了，請換一張', 'Card expired. Add another')]]), '直接給結論和下一步', 'The conclusion and what to do', lines([[labels[0], '2026-12-26T06:08:41Z'], [labels[1], '97.4%'], [labels[2], 'ERR_402']]), '要自己換算，還要查代碼', 'You do the maths and look up the code')
    }
    case 'ai':
      return pair(
        panel(44, 24, 232, 132) + text(60, 50, t('正在讀 3 份合約', 'Reading 3 contracts'), { weight: 600 }) + path('M62 68l4 4l7-8', 'brand') + text(82, 73, t('租約，第 4 條', 'Lease, clause 4'), { size: 11, tone: 'brand' }) + path('M62 88l4 4l7-8', 'brand') + text(82, 93, t('附件二', 'Annex 2'), { size: 11, tone: 'brand' }) + dot(67, 109, 3, 'soft') + text(82, 113, t('補充協議', 'Amendment'), { size: 11, tone: 'soft' }) + button(208, 118, 54, t('停止', 'Stop'), 'quiet', 26), '看得到做到哪、讀了什麼，能停', 'Where it is, what it read, and a way to stop',
        dot(160, 78, 22, 'brand') + `<circle cx="153" cy="71" r="8" fill="#fff" opacity=".5"/>` + text(160, 126, t('思考中…', 'Thinking…'), { tone: 'soft', at: 'middle' }), '在想什麼？還要多久？', 'About what? For how long?',
      )
    case 'slop':
      return pair(
        text(28, 48, t('10 秒開好發票', 'An invoice in 10 seconds'), { size: 18, weight: 600 }) + button(28, 64, 92, t('開一張試試', 'Create one')) + panel(28, 108, 264, 46) + text(42, 136, t('大安花店', 'Harbour Flowers')) + text(214, 136, 'NT$3,480', { at: 'end' }) + text(280, 136, t('已付', 'Paid'), { at: 'end', tone: 'brand', weight: 500 }), '真的句子、真的資料、一顆按鈕', 'A true line, real data, one button',
        `<defs><linearGradient id="slop" x1="0" x2="1" y2="1"><stop stop-color="#6d28d9"/><stop offset="1" stop-color="#4f46e5"/></linearGradient></defs><rect width="320" height="180" fill="url(#slop)"/>` + box(118, 20, 84, 16, { fill: '#ffffff30', r: 8 }) + text(160, 60, t('重新定義你的工作方式', 'Reimagine how you work'), { size: 16, weight: 600, tone: '#fff', at: 'middle' }) + box(100, 74, 54, 20, { fill: '#fff', r: 10 }) + box(164, 74, 54, 20, { fill: 'none', stroke: '#fff', r: 10 }) + [32, 122, 212].map((x) => box(x, 112, 76, 52, { fill: '#ffffff26', r: 10 }) + box(x + 10, 120, 14, 14, { fill: '#ffffff80', r: 4 }) + bar(x + 10, 142, 50, '#ffffff80', 5)).join(''), '換個名字，任何公司都能用', 'Swap the name and it fits any company',
      )
    case 'performance':
      return pair(
        box(48, 24, 224, 74, { fill: 'fill', r: 6 }) + path('M132 74l22-24l18 18l10-8l16 14', 'soft', { w: 1.5 }) + [112, 128, 144].map((y, i) => bar(48, y, [210, 196, 120][i], 'soft')).join(''), '圖還沒到，位置已經留好', 'The space is there before the picture',
        [30, 46, 62].map((y, i) => bar(48, y, [210, 196, 120][i], 'soft')).join('') + [112, 128, 144].map((y, i) => bar(48, y, [210, 196, 120][i], 'line')).join('') + path('M288 40V120M283 114l5 6l5-6', 'bad') + box(48, 78, 224, 24, { fill: 'none', stroke: 'field', dash: '4 4' }), '圖一到，讀到一半的字被推走', 'The picture arrives and pushes your line away',
      )
    case 'tokens':
      return pair(
        box(14, 72, 88, 36, { stroke: 'line', r: 6 }) + dot(30, 90, 7, 'brand') + text(43, 94, 'teal-700', { size: 9.5, mono: true }) + arrow(106, 118, 90) + box(122, 72, 76, 36, { stroke: 'line', r: 6 }) + text(160, 94, '--primary', { size: 10.5, mono: true, at: 'middle' }) + arrow(202, 214, 90) + button(218, 50, 76, t('儲存', 'Save')) + bar(218, 88, 56, 'brand', 4) + box(218, 102, 76, 26, { fill: 'none', stroke: 'brand', w: 2, r: 6 }), '改一個地方，全部跟著變', 'Change one place and everything follows',
        [[40, '#0f766e'], [80, '#0e7a70'], [120, '#0f766d']].map(([y, c]) => box(60, Number(y), 26, 26, { fill: c as string, r: 6 }) + text(100, Number(y) + 18, String(c), { mono: true })).join('') + text(260, 98, t('是同一色嗎？', 'The same?'), { size: 11, tone: 'soft', at: 'end' }), '寫死的色碼，換色要一個一個找', 'Fixed codes to hunt down one by one',
      )
  }
}
