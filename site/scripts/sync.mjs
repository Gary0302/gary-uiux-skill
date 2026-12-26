/**
 * Copies what the site shows out of the skill itself, so the two cannot drift apart:
 * templates (plus an English copy), tokens, the component index, highlighted source and the numbers in the copy.
 * Everything written here is git-ignored.
 */
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHighlighter } from 'shiki'
import en from './template-en.mjs'

const site = join(dirname(fileURLToPath(import.meta.url)), '..')
const skill = join(site, '..')
const out = join(site, 'src/generated')
const pub = join(site, 'public')

const parseCsv = (text) => {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (cell += '"'), i++
      else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === ',') row.push(cell), (cell = '')
    else if (c === '\n') row.push(cell.replace(/\r$/, '')), rows.push(row), (row = []), (cell = '')
    else cell += c
  }
  if (cell || row.length) rows.push([...row, cell])
  const [head, ...body] = rows
  return body.map((r) => Object.fromEntries(head.map((key, i) => [key, r[i] ?? ''])))
}

const stripComments = (code) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '')
const toEnglish = (name, code) => {
  let next = code
  for (const [from, to] of en[name] ?? []) {
    const hit = typeof from === 'string' ? next.includes(from) : next.search(from) >= 0
    if (!hit) console.warn(`[sync] ${name}: “${from}” is no longer in the template; update template-en.mjs`)
    next = typeof from === 'string' ? next.replaceAll(from, () => to) : next.replace(from, to)
  }
  const left = stripComments(next).match(/[\u4e00-\u9fff][^\n]*/g)
  if (left) console.warn(`[sync] ${name}: still Chinese on the English page: ${left.join(' | ')}`)
  return next
}

await Promise.all([out, join(pub, 'data'), join(pub, 'code'), join(pub, 'templates')].map((dir) => rm(dir, { recursive: true, force: true })))
await Promise.all(
  [join(out, 'templates/zh'), join(out, 'templates/en'), join(out, 'styles'), join(pub, 'data'), join(pub, 'code'), join(pub, 'templates')].map(
    (dir) => mkdir(dir, { recursive: true }),
  ),
)

const files = (await readdir(join(skill, 'assets/templates'))).filter((f) => /\.tsx?$/.test(f))
const highlighter = await createHighlighter({ themes: ['github-light-high-contrast', 'github-dark-high-contrast'], langs: ['tsx'] })
const lines = {}
const needs = {}
// Versions the skill pins (references/components.md)
const PIN = { 'embla-carousel-react': '@8', 'embla-carousel-autoplay': '@8' }
for (const file of files) {
  const name = file.replace(/\.tsx?$/, '')
  const code = await readFile(join(skill, 'assets/templates', file), 'utf8')
  lines[name] = code.trimEnd().split('\n').length
  const imports = [...code.matchAll(/^(?:import|\} from)\s[^'\n]*'([^']+)'/gm)].map((m) => m[1])
  needs[name] = [
    ...new Set(
      imports
        .filter((path) => path !== 'react')
        .map((path) => {
          if (path.startsWith('./')) return `${path.slice(2)}.${path === './cn' ? 'ts' : 'tsx'}`
          const pkg = path.split('/').slice(0, path.startsWith('@') ? 2 : 1).join('/')
          return pkg + (PIN[pkg] ?? '')
        }),
    ),
  ].sort((a, b) => Number(/\.tsx?$/.test(b)) - Number(/\.tsx?$/.test(a)))
  await writeFile(join(out, 'templates/zh', file), code)
  await writeFile(join(out, 'templates/en', file), toEnglish(name, code))
  await writeFile(join(pub, 'templates', file), code)
  await writeFile(
    join(pub, 'code', `${name}.html`),
    highlighter.codeToHtml(code.trimEnd(), {
      lang: 'tsx',
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    }),
  )
}
for (const file of ['tokens.css', 'typography.css']) await cp(join(skill, 'assets/styles', file), join(out, 'styles', file))

const rows = parseCsv(await readFile(join(skill, 'data/components.csv'), 'utf8'))
await writeFile(join(pub, 'data/components.json'), JSON.stringify(rows))
await writeFile(join(out, 'components.json'), JSON.stringify(rows))

const skillText = await readFile(join(skill, 'SKILL.md'), 'utf8')
const rulings = skillText.split('## 已經裁決的衝突')[1].split('\n## ')[0].split('\n').filter((l) => l.startsWith('| ')).length - 1
const count = (test) => rows.filter(test).length
const facts = {
  parts: rows.length,
  mit: count((r) => r.license === 'MIT'),
  micro: count((r) => r.tier),
  tiers: Object.fromEntries(['S', 'A', 'B', 'C'].map((t) => [t, count((r) => r.tier === t)])),
  templates: files.filter((f) => f.endsWith('.tsx')).length,
  references: (await readdir(join(skill, 'references'))).filter((f) => f.endsWith('.md')).length,
  rulings,
  lines,
  needs,
}
await writeFile(join(out, 'facts.json'), JSON.stringify(facts, null, 2))
console.log('[sync]', JSON.stringify({ ...facts, lines: undefined, needs: undefined }))
