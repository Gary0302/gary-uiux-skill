import { GROUP_EN, LOCAL_EN, TEMPLATES, type Lang } from './content'
import type { Part } from './find'

export const LOCAL = '本機模板'
const hasCjk = (text: string) => /[\u4e00-\u9fff]/.test(text)
export const slug = (part: Part) => `${part.library === LOCAL ? 'template' : part.library}-${part.name}`.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-').replace(/^-|-$/g, '')

/** What to copy: a path inside the skill, an install command, or the page that has the command. */
export function source(part: Part) {
  const path = /assets\/[^\s（]+/.exec(part.install)?.[0]
  if (part.library === LOCAL && path) return path
  const command = part.install.split('  #')[0].replace(/^照文件組合：/, '').trim()
  return hasCjk(command) ? part.url : command
}
export function describe(part: Part, lang: Lang) {
  const name = part.name.replace(/^(primitive|recipe):/, '').replace(/ \(.*$|, .*$/, '')
  if (lang === 'zh') return { name, text: part.purpose_zh || part.description }
  const [title, text] = LOCAL_EN[part.name] ?? [name, part.description]
  return { name: title, text: hasCjk(text) ? (GROUP_EN[part.group] ?? '') : text }
}
export const demoFor = (part: Part) => (part.library !== LOCAL ? undefined : TEMPLATES.find(([name]) => name === part.name)?.[0])
