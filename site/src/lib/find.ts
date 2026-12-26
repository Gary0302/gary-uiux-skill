/** Same scoring as scripts/find_component.py. scripts/parity.mjs compares the two. */
export type Part = {
  library: string; name: string; category: string; description: string; install: string; dependencies: string
  license: string; url: string; kind: string; tier: string; group: string; purpose_zh: string; reduced_motion: string
  verified: string; note: string
}
export type Filters = { tier?: string; mit?: boolean; limit?: number }

const SYNONYMS: Record<string, string> = {
  "上傳": "upload dropzone",
  "拖放": "drop drag dropzone",
  "拖曳": "drag drop sortable",
  "排序": "sort sortable",
  "看板": "kanban board",
  "表格": "table",
  "資料表": "table",
  "日期": "date calendar",
  "日曆": "calendar date",
  "月曆": "calendar date",
  "時間": "time",
  "驗證碼": "otp code",
  "指令": "command",
  "搜尋": "search",
  "輪播": "carousel slider",
  "圖片": "image gallery",
  "相簿": "gallery",
  "通知": "toast notification",
  "提示": "tooltip hint",
  "浮層": "popover floating",
  "彈出": "popover",
  "對話框": "dialog modal",
  "抽屜": "drawer sheet",
  "選單": "menu dropdown",
  "導覽": "nav navigation",
  "側欄": "sidebar",
  "分頁籤": "tabs",
  "頁籤": "tabs",
  "按鈕": "button",
  "卡片": "card",
  "輸入": "input",
  "表單": "form field",
  "開關": "switch toggle",
  "進度": "progress",
  "載入": "loading loader skeleton",
  "骨架": "skeleton",
  "數字": "number counter",
  "倒數": "countdown timer",
  "文字": "text",
  "標題": "heading headline title",
  "打字": "typing typewriter",
  "背景": "background",
  "漸層": "gradient",
  "粒子": "particles",
  "游標": "cursor pointer",
  "滾動": "scroll",
  "捲動": "scroll",
  "視差": "parallax",
  "進場": "reveal entrance fade",
  "動畫": "animated animation",
  "邊框": "border",
  "光": "glow light beam",
  "語音": "voice audio",
  "思考": "thinking",
  "頭像": "avatar",
  "地圖": "map",
  "地球": "globe",
  "時間軸": "timeline",
  "手風琴": "accordion",
  "折疊": "accordion collapsible disclosure",
  "樹": "tree",
  "比較": "compare comparison",
  "評價": "testimonial",
  "圖表": "chart",
  "程式碼": "code",
  "複製": "copy",
  "空狀態": "empty state",
  "虛擬": "virtual",
  "刪除": "delete destructive",
  "確認": "confirm",
  "復原": "undo",
  "按讚": "like heart",
  "收藏": "favorite like",
  "評分": "rating",
  "權限": "allow permission",
  "引用": "citation source",
  "用量": "usage token",
  "徽章": "badge"
}
const STOP = new Set(['a', 'an', 'the', 'and', 'or', 'of', 'for', 'to', 'on', 'in', 'with', 'its', 'that', '是', '的'])
const TIER_BONUS: Record<string, number> = { S: 1, A: 0.5, B: 0, C: -1.5 }
const isCjk = (text: string) => text[0] >= '\u4e00' && text[0] <= '\u9fff'

function tokens(text: string) {
  const words = text.replace(/(?<=[a-z0-9])(?=[A-Z])/g, ' ').toLowerCase().match(/[a-z0-9]+|[\u4e00-\u9fff]+/g) ?? []
  return words
    .filter((w) => !STOP.has(w))
    .map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w))
}

function expand(query: string) {
  const terms: [string, number][] = tokens(query).map((t) => [t, 1])
  for (const word of tokens(query))
    if (isCjk(word) && word.length > 2)
      for (let i = 0; i < word.length - 1; i++) terms.push([word.slice(i, i + 2), 0.5])
  for (const [zh, en] of Object.entries(SYNONYMS))
    if (query.includes(zh)) {
      for (const t of tokens(en)) terms.push([t, 0.8])
      terms.push([zh, 1])
    }
  const best = new Map<string, number>()
  for (const [term, weight] of terms) best.set(term, Math.max(weight, best.get(term) ?? 0))
  return [...best]
}

type Indexed = { part: Part; name: string[]; body: string[] }
const cache = new WeakMap<Part[], Indexed[]>()
function index(parts: Part[]) {
  let rows = cache.get(parts)
  if (!rows) {
    rows = parts.map((part) => ({
      part,
      name: tokens(part.name),
      body: tokens([part.description, part.category, part.group, part.purpose_zh].join(' ')),
    }))
    cache.set(parts, rows)
  }
  return rows
}

function score({ part, name, body }: Indexed, terms: [string, number][]) {
  let total = 0
  for (const [term, weight] of terms) {
    const cjk = isCjk(term)
    const inName = cjk ? name.some((w) => w.includes(term)) : name.includes(term)
    const inBody = cjk ? body.some((w) => w.includes(term)) : body.includes(term)
    const partial = !cjk && term.length > 3 && name.some((w) => w.startsWith(term))
    total += weight * (inName ? 3 : partial ? 1.5 : 0) + weight * (inBody ? 1 : 0)
  }
  if (total && part.library === '本機模板') total += 2.5
  if (total) total += TIER_BONUS[part.tier] ?? 0
  return total
}

export function find(parts: Part[], query: string, { tier = '', mit = false, limit = 6 }: Filters = {}) {
  const wanted = tier ? new Set(tier.split(',')) : null
  const terms = expand(query)
  return index(parts)
    .filter(({ part }) => (!mit || part.license === 'MIT') && (!wanted || wanted.has(part.tier)))
    .map((row, i) => ({ part: row.part, i, score: score(row, terms) }))
    .filter((hit) => hit.score >= 1)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((hit) => hit.part)
}
