/**
 * Draws the animated finder at the top of the README, light and dark, from real search results.
 * It plays once and rests on the last search; with reduced motion it is still from the start.
 * Run: node scripts/readme-art.mjs
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { find } from '../src/lib/find.ts'

const parts = JSON.parse(await readFile('src/generated/components.json', 'utf8'))
const content = await readFile('src/lib/content.ts', 'utf8')
const local = Object.fromEntries([...content.matchAll(/^\s+'?([^':\n]+)'?: \['([^']+)', '([^']+)'\],$/gm)].map((m) => [m[1], [m[2], m[3]]]))
const queries = { en: ['undo toast', 'verification code', 'drag and drop upload'], zh: ['復原 通知', '驗證碼', '拖放上傳'] }
const words = { en: { need: 'What do you need?', runs: 'Your agent runs', template: 'template' }, zh: { need: '需要什麼？', runs: 'agent 執行的指令', template: '模板' } }
const themes = {
  light: { bg: '#ffffff', edge: '#dbe2ea', field: '#7f8ca0', text: '#0f172a', soft: '#526077', bar: '#f1f5f9', accent: '#0f766e' },
  dark: { bg: '#1e293b', edge: '#334155', field: '#7a8ba5', text: '#f1f5f9', soft: '#a3b1c6', bar: '#1b2639', accent: '#5eead4' },
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)
const cjk = (s) => /[\u4e00-\u9fff]/.test(s)
const [W, H, ROW, TOP] = [1200, 520, 92, 156]
const SCENE = 4.2 // seconds for each search
const total = SCENE * 3

function row(part, i, lang) {
  const isLocal = part.library === '本機模板'
  const [name, about] = lang === 'en' ? (local[part.name] ?? [part.name, part.description]) : [part.name, part.purpose_zh || part.description]
  const path = /assets\/[^\s（]+/.exec(part.install)?.[0]
  const command = part.install.split('  #')[0]
  const y = TOP + i * ROW
  const from = `${isLocal ? words[lang].template : part.library}, ${part.license.replace(' License', '')}`
  return `<g>
    ${i ? `<path d="M0 ${y}H${W}" class="edge"/>` : ''}
    <text x="40" y="${y + 33}" class="mono name">${esc(name)}</text>
    <text x="40" y="${y + 60}" class="soft">${esc(cut(about, lang === 'en' ? 84 : 48))}</text>
    <text x="40" y="${y + 81}" class="mono small soft">${esc(cut(isLocal && path ? path : cjk(command) ? part.url : command, 100))}</text>
    <text x="${part.tier ? 1108 : 1160}" y="${y + 33}" text-anchor="end" class="soft">${esc(from)}</text>
    ${part.tier ? `<rect x="1126" y="${y + 13}" width="34" height="28" rx="6" class="box"/><text x="1143" y="${y + 33}" text-anchor="middle" class="tier">${part.tier}</text>` : ''}
  </g>`
}

function svg(lang, theme) {
  const c = themes[theme]
  const pct = (s) => `${((s / total) * 100).toFixed(3)}%`
  let css = ''
  let body = ''
  queries[lang].forEach((q, s) => {
    const at = s * SCENE
    const last = s === 2
    const chars = [...q]
    const step = (cjk(q) ? 0.16 : 0.055)
    const typed = at + 0.35 + chars.length * step
    const hits = find(parts, q, { limit: 3 })
    // Each letter appears in turn, so the text needs no measuring and looks the same in every font
    body += `<g class="q q${s}"><text x="92" y="105" class="query">${chars.map((ch, i) => `<tspan class="c${s}-${i}">${esc(ch)}</tspan>`).join('')}</text></g>`
    chars.forEach((_, i) => {
      const t = at + 0.35 + i * step
      css += `.c${s}-${i}{animation:c${s}-${i} ${total}s step-end both}@keyframes c${s}-${i}{0%{fill-opacity:0}${pct(t)}{fill-opacity:1}}`
    })
    body += `<g class="r r${s}">${hits.map((p, i) => row(p, i, lang)).join('')}<text x="40" y="492" class="small soft">${words[lang].runs}</text><text x="${lang === 'en' ? 172 : 200}" y="492" class="mono small">find_component.py "${esc(q)}"</text></g>`
    const gone = at + SCENE
    css += `.q${s}{animation:q${s} ${total}s step-end both}@keyframes q${s}{0%{opacity:${s ? 0 : 1}}${s ? `${pct(at)}{opacity:1}` : ''}${last ? '' : `${pct(gone)}{opacity:0}`}100%{opacity:${last ? 1 : 0}}}`
    css += `.r${s}{animation:r${s} ${total}s linear both}@keyframes r${s}{0%,${pct(typed)}{opacity:0}${pct(typed + 0.2)}{opacity:1}${last ? '' : `${pct(gone - 0.13)}{opacity:1}${pct(gone)}{opacity:0}`}100%{opacity:${last ? 1 : 0}}}`
  })
  const alt = lang === 'en' ? 'Three searches in the component index and what each one finds' : '在零件索引裡搜尋三次，以及各自找到的結果'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${alt}">
<style>
text{font:20px -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;fill:${c.text}}
.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,"PingFang TC","Noto Sans TC",monospace}
.name{font-size:21px;font-weight:600}.query{font-size:25px}.small{font-size:17px}.label{font-weight:600}.tier{font-size:17px}.soft{fill:${c.soft}}
.edge{stroke:${c.edge};fill:none}.box{fill:none;stroke:${c.edge}}
${css}
@media (prefers-reduced-motion:reduce){.q,.r,tspan{animation:none!important}.q0,.r0,.q1,.r1{opacity:0}}
</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="${c.bg}" stroke="${c.edge}"/>
<text x="40" y="44" class="label">${words[lang].need}</text>
<rect x="40" y="64" width="1120" height="64" rx="10" fill="none" stroke="${c.field}"/>
<g fill="none" stroke="${c.soft}" stroke-width="2.4" stroke-linecap="round"><circle cx="66" cy="94" r="8.5"/><path d="m72.500 100.500 6 6"/></g>
<path d="M0 ${TOP - 6}H${W}" class="edge"/>
<path d="M1 452H${W - 1}V${H - 15}a14 14 0 0 1-14 14H15a14 14 0 0 1-14-14Z" fill="${c.bar}"/><path d="M0 452H${W}" class="edge"/>
${body}
</svg>
`
}
await mkdir('../.github/assets', { recursive: true })
for (const lang of ['en', 'zh']) for (const theme of ['light', 'dark']) await writeFile(`../.github/assets/finder-${lang}-${theme}.svg`, svg(lang, theme))
