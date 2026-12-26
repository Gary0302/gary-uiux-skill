/** The browser versions of the skill's two tools must give the same answers as the Python ones. */
import { execFile } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { promisify } from 'node:util'
import { audit, buildScale, themeFrom } from '../src/lib/color.ts'
import { find } from '../src/lib/find.ts'

const run = promisify(execFile)
const py = (script, ...args) => run('python3', [`../scripts/${script}`, ...args]).then((r) => r.stdout, (e) => e.stdout ?? '')
const parts = JSON.parse(await readFile('src/generated/components.json', 'utf8'))
let bad = 0
const check = (label, a, b) => {
  if (JSON.stringify(a) === JSON.stringify(b)) return
  bad++
  console.error(`✗ ${label}\n  python ${JSON.stringify(a)}\n  site   ${JSON.stringify(b)}`)
}

const queries = ['拖放上傳', 'drag and drop upload', '送出 按鈕', 'text reveal on scroll', 'otp', '刪除確認', 'loading', 'number counter', '日期區間', 'kanban', 'AI thinking', 'tooltip', 'carousel thumbnails', '複製', 'zzzz', 'background particles', '表格篩選', 'verification code', 'buttons']
const filters = [{}, { tier: 'S' }, { tier: 'S,A', mit: true }]
const jobs = []
for (const q of queries) for (const f of filters)
  jobs.push(async () => {
    const args = [q, '--limit', '6', ...(f.tier ? ['--tier', f.tier] : []), ...(f.mit ? ['--license', 'mit'] : [])]
    const names = [...(await py('find_component.py', ...args)).matchAll(/^\n?(\S.*?)  \[/gm)].map((m) => m[1])
    check(`find ${JSON.stringify(q)} ${JSON.stringify(f)}`, names, find(parts, q, f).map((p) => p.name))
  })
const colors = ['#0f766e', '#2563eb', '#ff5a1f', '#facc15', '#111111', '#ffffff', '#c026d3', '#7a9e7e', '#e11d48', '#808080']
for (const c of colors)
  jobs.push(async () => {
    const css = await py('color.py', 'scale', c, '--css')
    const row = (name) => [...css.matchAll(new RegExp(`--${name}-\\d+: (#\\w+)`, 'g'))].map((m) => m[1])
    const s = buildScale(c)
    check(`scale ${c}`, [row('brand'), row('grey')], [s.brand, s.grey])
  })
const total = jobs.length
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.pop()() }))

// Any brand colour must give a theme with no failing pair, in both modes.
let themes = 0
for (let r = 0; r <= 255; r += 51) for (let g = 0; g <= 255; g += 51) for (let b = 0; b <= 255; b += 51) {
  const hex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
  const t = themeFrom(hex)
  themes++
  for (const mode of ['light', 'dark']) {
    const { failed } = audit(t[mode])
    if (failed.length) { bad++; console.error(`✗ theme ${hex} ${mode}`, failed.map((f) => `${f.pair} ${f.ratio.toFixed(2)}`).join(', ')) }
  }
}
console.log(`${total} comparisons with the Python tools, ${themes} generated themes: ${bad} problems`)
process.exit(bad ? 1 : 0)
