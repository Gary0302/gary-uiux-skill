import { LoaderCircle, Search as Glass } from 'lucide-react'
import * as React from 'react'
import { content, type Lang } from '../lib/content'
import type { Part } from '../lib/find'
import type { CommandAction, CommandGroupData } from '../generated/templates/en/command-menu'

type Level = 'must' | 'default' | 'depends'
type Menu = React.ComponentType<{
  pages: { root: CommandGroupData[] }
  onSearch: (query: string, signal: AbortSignal) => Promise<CommandAction[]>
  placeholder: string
  open: boolean
  onOpenChange: (open: boolean) => void
}>
type Loaded = { Menu: Menu; pages: { root: CommandGroupData[] }; onSearch: (query: string) => Promise<CommandAction[]> }

let parts: Promise<Part[]> | undefined
const loadParts = () =>
  (parts ??= fetch('/data/components.json')
    .then((r) => (r.ok ? (r.json() as Promise<Part[]>) : Promise.reject(new Error(String(r.status)))))
    .catch((error) => {
      parts = undefined
      throw error
    }))

/** The menu and the guide's titles. The index of parts follows with the first search. */
async function load(lang: Lang): Promise<Loaded> {
  const [menu, topics, kinds, { find }, { describe, slug }] = await Promise.all([
    lang === 'zh' ? import('../generated/templates/zh/command-menu') : import('../generated/templates/en/command-menu'),
    (lang === 'zh' ? import('../generated/topics.zh.json') : import('../generated/topics.en.json')).then((m) => m.default),
    import('../generated/kinds.json').then((m) => m.default),
    import('../lib/find'),
    import('../lib/part'),
  ])
  const t = content[lang].search
  const levels = Object.fromEntries(content[lang].guide.levels.map(([id, name]) => [id, name])) as Record<Level, string>
  const root = lang === 'zh' ? '/zh/' : '/'
  const colon = lang === 'zh' ? '：' : ': '
  const go = (path: string) => () => location.assign(root + path)
  return {
    Menu: menu.CommandMenu as Menu,
    pages: {
      root: [
        { heading: t.guide, items: [{ id: 'guide-companies', label: content[lang].guide.companies, keywords: content[lang].companies.list.map(([name]) => name), onSelect: go('guide/companies/') }, ...topics.map((x) => ({ id: `guide-${x.id}`, label: x.title, keywords: [x.id, ...x.names], onSelect: go(`guide/${x.id}/`) }))] },
        { heading: t.parts, items: kinds.map((k) => ({ id: `kind-${k.id}`, label: k[lang], keywords: [k.zh, k.en, k.zhWhat, k.enWhat], onSelect: go(`parts/${k.id}/`) })) },
      ],
    },
    onSearch: async (query) => {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean)
      const has = (text: string) => words.every((w) => text.toLowerCase().includes(w))
      const all = topics.flatMap((x) => (x.rules as [Level, number, string, string][]).map(([level, n, title, text]) => ({ x, level, n, title, text })))
      // A match in the rule itself comes before one in its explanation
      const rules = [...all.filter((r) => has(`${r.x.title} ${r.title}`)), ...all.filter((r) => !has(`${r.x.title} ${r.title}`) && has(`${r.x.title} ${r.title} ${r.text}`))].slice(0, 6)
      // Without the index the rules still answer
      const hits = await loadParts().then((all) => find(all, query, { limit: 8 }), (error) => (rules.length ? [] : Promise.reject(error)))
      return [
        ...rules.map(({ x, level, n, title }) => ({ id: `rule-${x.id}-${level}-${n}`, label: `${x.title}${colon}${title}`, shortcut: levels[level], onSelect: go(`guide/${x.id}/#${level}-${n}`) })),
        ...hits.map((part) => {
          const { name, text } = describe(part, lang)
          return { id: slug(part), label: `${name}${colon}${text}`, shortcut: part.tier, onSelect: go(`parts/${part.kind}/#${slug(part)}`) }
        }),
      ]
    },
  }
}

const demoOnScreen = () => {
  const box = document.querySelector('[data-demo="command-menu"]')?.getBoundingClientRect()
  return !!box && box.bottom > 0 && box.top < innerHeight
}

export default function Search({ lang }: { lang: Lang }) {
  const t = content[lang].search
  const [open, setOpen] = React.useState(false)
  const [ready, setReady] = React.useState<Loaded | null>(null)
  const [failed, setFailed] = React.useState(false)
  const [mac, setMac] = React.useState(true)
  React.useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), [])
  const started = React.useRef<Promise<void> | null>(null)

  const prepare = React.useCallback(() => {
    started.current ??= load(lang).then(setReady, () => {
      started.current = null
      setFailed(true)
      setOpen(false)
    })
  }, [lang])
  // With a keyboard, ⌘K and typing come in one go, so the menu has to be here already
  React.useEffect(() => {
    if (matchMedia('(hover: hover)').matches) prepare()
  }, [prepare])
  const show = React.useCallback(() => {
    setFailed(false)
    prepare()
    setOpen(true)
  }, [prepare])
  // ⌘K belongs to one menu at a time: the template on show when it is on screen, this one otherwise.
  // Caught before the template hears it, and the menu below exists only while it is open.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return
      if (!open && demoOnScreen()) return
      event.preventDefault()
      event.stopPropagation()
      if (open) setOpen(false)
      else show()
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [open, show])

  return (
    <>
      <button
        type="button"
        aria-label={t.open}
        aria-haspopup="dialog"
        aria-busy={open && !ready}
        onPointerEnter={prepare}
        onFocus={prepare}
        onClick={show}
        className="inline-flex size-11 shrink-0 items-center justify-center gap-2 rounded-control text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:h-9 sm:w-auto sm:border sm:border-input sm:bg-card sm:px-3"
      >
        {open && !ready ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : <Glass aria-hidden className="size-4" />}
        <span aria-hidden className="max-sm:hidden">{t.label}</span>
        <kbd aria-hidden className="text-xs max-sm:hidden">{mac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>
      {failed && <span role="alert" className="sr-only">{t.failed}</span>}
      {ready && open && (
        <ready.Menu
          pages={ready.pages}
          onSearch={ready.onSearch}
          placeholder={t.placeholder}
          open
          onOpenChange={setOpen}
        />
      )}
    </>
  )
}
