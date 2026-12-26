import guideData from '../generated/guide.json'
import kindData from '../generated/kinds.json'
import partData from '../generated/components.json'
import type { Lang } from './content'
import type { Part } from './find'
import { LOCAL } from './part'

// Pages only: this pulls in the whole guide and index. Code for the browser uses part.ts.
export * from './part'

export type Rule = { title: string; text: string }
export type Topic = {
  title: string; lede: string; must: Rule[]; default: Rule[]
  depends: { when: string; then: string }[]; companies: { who: string; says: string; url: string }[]
}
export type Ready = { templates: string[]; kinds: string[]; files: string[] }
export type Kind = { id: string; zh: string; en: string; zhWhat: string; enWhat: string }

export const groups = guideData.groups as { id: string; zh: string; en: string; topics: string[] }[]
export const topics = guideData.topics as unknown as Record<string, Record<Lang, Topic> & { ready: Ready }>
export const topicIds = groups.flatMap((g) => g.topics)
export const kinds = kindData as Kind[]
export const parts = partData as Part[]
export const GRADES = ['S', 'A', 'B', 'C'] as const

export const base = (lang: Lang) => (lang === 'zh' ? '/zh/' : '/')
export const topicUrl = (lang: Lang, id: string) => `${base(lang)}guide/${id}/`
export const kindUrl = (lang: Lang, id: string) => `${base(lang)}parts/${id}/`
export const inKind = (id: string) =>
  parts.filter((p) => p.kind === id).sort((a, b) => GRADES.indexOf(a.tier as 'S') - GRADES.indexOf(b.tier as 'S') || Number(b.library === LOCAL) - Number(a.library === LOCAL))

/** The small part of Markdown the guide uses: `code` and [links](url). Everything else is escaped. */
export const inline = (text: string) =>
  text
    .replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a class="link" href="$2">$1</a>')
