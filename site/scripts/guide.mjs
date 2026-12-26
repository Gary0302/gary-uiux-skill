/**
 * Reads the design guide: references/guide/*.md (Chinese, what agents read) and site/guide/*.md (English, for the site).
 * Both use the same shape, so the build fails when one language has a rule, a case or a company the other lacks.
 */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const HEADS = {
  zh: { 必守: 'must', 預設: 'default', 看情況: 'depends', 大公司怎麼做: 'companies', 現成的: 'parts', 細節: 'detail' },
  en: { Must: 'must', Default: 'default', 'It depends': 'depends', 'How the big companies do it': 'companies', 'Ready-made': 'parts', Details: 'detail' },
}
const cells = (line) => line.replace(/^\|\s*|\s*\|\s*$/g, '').split(/\s*(?<!\\)\|\s*/).map((c) => c.replaceAll('\\|', '|'))
const table = (lines) => lines.filter((l) => l.startsWith('|')).slice(2).map(cells)

function parse(text, lang, id) {
  const fail = (why) => {
    throw new Error(`[guide] ${lang}/${id}.md: ${why}`)
  }
  const lines = text.trim().split('\n')
  const title = lines[0].match(/^# (.+)$/)?.[1] ?? fail('the first line must be “# Title”')
  const lede = lines.find((l) => l.startsWith('> '))?.slice(2) ?? fail('needs one “> ” line with the short answer')
  const parts = {}
  let key
  for (const line of lines) {
    const head = line.match(/^## (.+)$/)?.[1]
    if (head) {
      key = HEADS[lang][head] ?? fail(`unknown heading “${head}”`)
      parts[key] = []
    } else if (key) parts[key].push(line)
  }
  const rules = (name) =>
    (parts[name] ?? []).filter((l) => l.startsWith('- ')).map((l) => {
      const [, name_, text_] = l.match(/^- \*\*(.+?)\*\*\s*(.*)$/) ?? fail(`a rule must look like “- **Rule.** Detail”: ${l}`)
      return { title: name_, text: text_ }
    })
  const companies = table(parts.companies ?? []).map(([who, says]) => {
    const [, text_, url] = says.match(/^(.*?)\s*\[(?:出處|Source)\]\((https:\/\/[^)]+)\)$/) ?? fail(`a company row must end with its source link: ${says}`)
    return { who, says: text_, url }
  })
  return {
    title,
    lede,
    must: rules('must'),
    default: rules('default'),
    depends: table(parts.depends ?? []).map(([when, then]) => ({ when, then })),
    companies,
    parts: (parts.parts ?? []).filter((l) => l.startsWith('- ')).map((l) => l.slice(2)),
  }
}

const FILES = 'https://github.com/Gary0302/gary-uiux-skill/blob/main/references/'
/** Links between topics stay on the site; links to deeper files go to the repository. */
const relink = (value, lang) =>
  JSON.parse(
    JSON.stringify(value)
      .replace(/\]\(([a-z]+)\.md\)/g, `](${lang === 'zh' ? '/zh' : ''}/guide/$1/)`)
      .replace(/\]\((?:\.\.\/\.\.\/references|\.\.)\/([^)]+)\)/g, `](${FILES}$1)`),
  )
/** The “ready-made” section names templates, kinds and files; the page turns them into links. */
const ready = (lines) => {
  const text = lines.join('\n')
  return {
    templates: [...(lines.find((l) => l.startsWith('模板：')) ?? '').matchAll(/`([^`]+)`/g)].map((m) => m[1]),
    kinds: [...text.matchAll(/--kind ([a-z]+)/g)].map((m) => m[1]),
    files: [...text.matchAll(/\]\(\.\.\/([^)]+)\)/g)].map((m) => m[1]),
  }
}

export async function readGuide(skill, site) {
  const groups = JSON.parse(await readFile(join(skill, 'data/guide.json'), 'utf8'))
  const topics = {}
  for (const id of groups.flatMap((g) => g.topics)) {
    const zh = parse(await readFile(join(skill, `references/guide/${id}.md`), 'utf8'), 'zh', id)
    const en = parse(await readFile(join(site, `guide/${id}.md`), 'utf8'), 'en', id)
    for (const key of ['must', 'default', 'depends', 'companies'])
      if (zh[key].length !== en[key].length) throw new Error(`[guide] ${id}: “${key}” has ${zh[key].length} entries in Chinese and ${en[key].length} in English`)
    zh.companies.forEach((c, i) => {
      if (c.url !== en.companies[i].url || c.who !== en.companies[i].who) throw new Error(`[guide] ${id}: company row ${i + 1} differs between the languages`)
    })
    const links = ready(zh.parts)
    delete zh.parts
    delete en.parts
    topics[id] = { zh: relink(zh, 'zh'), en: relink(en, 'en'), ready: links }
  }
  return { groups, topics }
}
