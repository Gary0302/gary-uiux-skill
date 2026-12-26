import { ChevronDown } from 'lucide-react'
import * as Tabs from '@radix-ui/react-tabs'
import * as React from 'react'
import { content, TEMPLATES, type Lang, type TemplateName } from '../lib/content'
import facts from '../generated/facts.json'
import { Copy } from './Copy'
import { demos } from './demos'

const modules = import.meta.glob('../generated/templates/*/*.tsx')
const cache = new Map<string, React.LazyExoticComponent<React.ComponentType>>()
const load = (lang: Lang, name: TemplateName) => modules[`../generated/templates/${lang}/${name}.tsx`]?.() as Promise<any>
/** Each template is its own chunk, fetched when its row is pointed at or focused. */
function demo(lang: Lang, name: TemplateName) {
  const key = `${lang}/${name}`
  let Demo = cache.get(key)
  if (!Demo) {
    const Body = demos[name]
    Demo = React.lazy(async () => {
      const T = await load(lang, name)
      return { default: () => <Body T={T} lang={lang} /> }
    })
    cache.set(key, Demo)
  }
  return Demo
}
const isTemplate = (value: string): value is TemplateName => TEMPLATES.some(([name]) => name === value)

export default function Templates({ lang }: { lang: Lang }) {
  const t = content[lang]
  const c = t.templates
  const [name, setName] = React.useState<TemplateName>('kanban-board')
  const [view, setView] = React.useState('preview')
  const [attempt, setAttempt] = React.useState(0)
  // The old demo stays on screen until the next one is ready
  const shown = React.useDeferredValue(name)
  const Demo = demo(lang, shown)
  const file = `${name}.tsx`

  React.useEffect(() => {
    const open = () => {
      const target = location.hash.slice(1)
      if (!isTemplate(target)) return
      setName(target)
      setView('preview')
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])
  const choose = (value: string) => {
    setName(value as TemplateName)
    history.replaceState(history.state, '', `#${value}`)
  }

  return (
    <Tabs.Root value={name} onValueChange={choose} orientation="vertical" className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6">
      <label className="grid gap-1.5 text-sm font-medium lg:hidden">
        {c.pick}
        <span className="relative">
          <select value={name} onChange={(event) => choose(event.target.value)} className="h-11 w-full appearance-none rounded-control border border-input bg-card pl-3 pr-10 text-base font-normal">
            {TEMPLATES.map(([id, en, zh]) => <option key={id} value={id}>{lang === 'zh' ? zh : en}</option>)}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </span>
      </label>
      <Tabs.List aria-label={c.pick} className="hidden content-start gap-0.5 lg:grid">
        {TEMPLATES.map(([id, en, zh]) => (
          <Tabs.Trigger
            key={id}
            value={id}
            onPointerEnter={() => load(lang, id)?.catch(() => {})}
            onFocus={() => load(lang, id)?.catch(() => {})}
            className="rounded-control px-3 py-1.5 text-left text-sm leading-snug transition-colors hover:bg-accent data-[state=active]:bg-secondary data-[state=active]:font-medium"
          >
            {lang === 'zh' ? zh : en}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      <Tabs.Content value={name} forceMount tabIndex={-1} className="min-w-0 rounded-surface border bg-background outline-none" /* ui-ok: the panel is a scroll target, its controls show focus */>
        <Tabs.Root value={view} onValueChange={setView}>
          <div className="flex min-h-14 flex-wrap items-center gap-x-4 rounded-t-surface border-b bg-card pl-4 pr-2">
            <p className="min-w-0 truncate font-mono text-sm max-sm:w-full max-sm:pt-3">{file}</p>
            <Tabs.List aria-label={file} className="flex self-stretch">
              {(['preview', 'code'] as const).map((id) => (
                <Tabs.Trigger
                  key={id}
                  value={id}
                  className="-mb-px min-h-11 border-b-2 border-transparent px-3 text-sm text-muted-foreground transition-colors hover:text-foreground data-[state=active]:border-foreground data-[state=active]:font-medium data-[state=active]:text-foreground"
                >
                  {c[id]}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <span className="ml-auto text-sm text-muted-foreground max-md:hidden">{c.lines(facts.lines[name])}</span>
            <Copy
              text={() => fetch(`/templates/${file}`).then((r) => (r.ok ? r.text() : Promise.reject(r.status)))}
              label={c.copy}
              done={t.copied}
              failed={t.copyFailed}
              className="btn text-sm hover:bg-accent max-sm:ml-auto max-sm:px-3"
            />
          </div>
          {/* One height for every template, so choosing another does not move the page */}
          <Tabs.Content value="preview" data-demo={shown} tabIndex={-1} className="h-[31rem] overflow-auto p-4 outline-none sm:p-6" /* ui-ok */>
            {/* No key here: a boundary that stays mounted keeps the old demo up while the next one loads */}
            <Boundary reset={`${shown}-${attempt}`} fallback={
              <p role="alert" className="grid justify-items-start gap-3 text-sm">
                {c.failed}
                <button type="button" className="btn btn-quiet" onClick={() => { cache.delete(`${lang}/${shown}`); setAttempt(attempt + 1) }}>{c.retry}</button>
              </p>
            }>
              <React.Suspense fallback={null}><Demo /></React.Suspense>
            </Boundary>
          </Tabs.Content>
          <Tabs.Content value="code" tabIndex={-1} className="h-[31rem] overflow-auto rounded-b-surface bg-card outline-none" /* ui-ok */>
            <Code name={name} failed={c.failed} />
          </Tabs.Content>
        </Tabs.Root>
        <p className="border-t px-4 py-3 text-sm">
          <span className="text-muted-foreground">{c.needs}</span>{' '}
          <code className="break-token">{facts.needs[name].join(lang === 'zh' ? '、' : ', ') || c.nothing}</code>
        </p>
      </Tabs.Content>
    </Tabs.Root>
  )
}

function Code({ name, failed }: { name: string; failed: string }) {
  const [html, setHtml] = React.useState('')
  const [error, setError] = React.useState(false)
  React.useEffect(() => {
    const controller = new AbortController()
    setError(false)
    fetch(`/code/${name}.html`, { signal: controller.signal })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then(setHtml, () => !controller.signal.aborted && setError(true))
    return () => controller.abort()
  }, [name])
  if (error) return <p role="alert" className="p-5 text-sm">{failed}</p>
  return <div lang="zh-Hant" dangerouslySetInnerHTML={{ __html: html }} />
}

class Boundary extends React.Component<{ children: React.ReactNode; fallback: React.ReactNode; reset: string }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidUpdate(before: { reset: string }) {
    if (before.reset !== this.props.reset && this.state.failed) this.setState({ failed: false })
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
