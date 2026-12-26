import { Search } from 'lucide-react'
import * as React from 'react'
import { content, GROUP_EN, LOCAL_EN, TEMPLATES, type Lang } from '../lib/content'
import { find, type Part } from '../lib/find'
import { Copy, iconButton } from './Copy'

const LIMIT = 4
const LOCAL = '本機模板'
const hasCjk = (text: string) => /[\u4e00-\u9fff]/.test(text)

/** What to copy: a path inside the skill, an install command, or the page that has the command. */
function source(part: Part) {
  const path = /assets\/[^\s（]+/.exec(part.install)?.[0]
  if (part.library === LOCAL && path) return path
  const command = part.install.split('  #')[0].trim()
  return hasCjk(command) ? part.url : command
}
function describe(part: Part, lang: Lang) {
  if (lang === 'zh') return { name: part.name, text: part.purpose_zh || part.description }
  const [name, text] = LOCAL_EN[part.name] ?? [part.name, part.description]
  return { name, text: hasCjk(text) ? (GROUP_EN[part.group] ?? '') : text }
}
const demoFor = (part: Part) =>
  part.library !== LOCAL ? undefined : TEMPLATES.find(([name]) => name === part.name)?.[0]

export default function Finder({ lang, initial }: { lang: Lang; initial: Part[] }) {
  const t = content[lang]
  const f = t.finder
  const [query, setQuery] = React.useState(f.start)
  const [tier, setTier] = React.useState('')
  const [mit, setMit] = React.useState(false)
  const [parts, setParts] = React.useState<Part[] | null>(null)
  const [failed, setFailed] = React.useState(false)
  const touched = React.useRef(false)
  const input = React.useRef<HTMLInputElement>(null)
  const deferred = React.useDeferredValue(query)

  const load = React.useCallback(async () => {
    setFailed(false)
    try {
      const response = await fetch('/data/components.json')
      if (!response.ok) throw new Error(String(response.status))
      setParts(await response.json())
    } catch {
      setFailed(true)
    }
  }, [])
  React.useEffect(() => {
    const params = new URLSearchParams(location.search)
    // Someone on a slow connection may have typed before this script arrived
    const typed = input.current?.value
    if (typed && typed !== f.start) {
      touched.current = true
      setQuery(typed)
    } else if (params.get('q')) setQuery(params.get('q')!)
    if (f.tiers.some(([value]) => value === params.get('tier'))) setTier(params.get('tier')!)
    if (params.get('license') === 'mit') setMit(true)
    load()
  }, [])
  // Keep the search in the address so it can be shared
  React.useEffect(() => {
    if (!touched.current) return
    const timer = setTimeout(() => {
      const params = new URLSearchParams()
      if (query.trim()) params.set('q', query.trim())
      if (tier) params.set('tier', tier)
      if (mit) params.set('license', 'mit')
      history.replaceState(history.state, '', `${location.pathname}${params.size ? `?${params}` : ''}${location.hash}`)
    }, 300)
    return () => clearTimeout(timer)
  }, [query, tier, mit])

  const change = (action: () => void) => {
    touched.current = true
    action()
  }
  const text = deferred.trim()
  const hits = React.useMemo(() => (parts && text ? find(parts, text, { tier, mit, limit: LIMIT }) : null), [parts, text, tier, mit])
  const shown = hits ?? (parts ? [] : initial)
  const command = `find_component.py "${query.trim()}"${tier ? ` --tier ${tier}` : ''}${mit ? ' --license mit' : ''}`

  return (
    <div className="min-w-0 rounded-surface border bg-card">
      <div className="border-b p-4 sm:p-5">
        <label htmlFor="need" className="font-medium">{f.label}</label>
        <div className="relative mt-2">
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            ref={input}
            id="need"
            type="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => change(() => setQuery(event.target.value))}
            className="h-12 w-full rounded-control border border-input bg-card pl-10 pr-3 text-base"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {f.tries.map((q) => (
            <button key={q} type="button" onClick={() => change(() => setQuery(q))} className="min-h-9 rounded-control bg-secondary px-3 transition-colors hover:bg-accent pointer-coarse:min-h-11">
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b px-4 py-2 text-sm sm:px-5">
        <label className="flex items-center gap-2">
          <span className="text-muted-foreground">{f.tier}</span>
          <select value={tier} onChange={(event) => change(() => setTier(event.target.value))} className="h-9 rounded-control border border-input bg-card px-2 pointer-coarse:h-11">
            {f.tiers.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="flex min-h-9 items-center gap-2 pointer-coarse:min-h-11">
          <input type="checkbox" checked={mit} onChange={(event) => change(() => setMit(event.target.checked))} className="size-4 accent-primary" />
          {f.mit}
        </label>
      </div>

      {/* Room for every result, so the page below never moves while typing */}
      <div className="min-h-[19.25rem]">
        {failed && !parts && query !== f.start ? (
          <p role="alert" className="grid justify-items-start gap-3 p-5 text-sm">
            {t.templates.failed}
            <button type="button" onClick={load} className="btn btn-quiet">{t.templates.retry}</button>
          </p>
        ) : text && parts && shown.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">{f.none(text)}</p>
        ) : (
          <ul>
            {shown.map((part) => {
              const { name, text: about } = describe(part, lang)
              const demo = demoFor(part)
              return (
                <li key={part.library + part.name} className="flex min-w-0 items-center gap-2 border-b py-2 pl-4 pr-2 last:border-0 sm:pl-5">
                  <div className="min-w-0 flex-1">
                    <p className="flex min-w-0 items-baseline gap-2 text-sm">
                      <span className="truncate font-mono font-medium">{name}</span>
                      {demo && <a href={`#${demo}`} className="link shrink-0">{f.open}</a>}
                      <span className="ml-auto shrink-0 text-muted-foreground max-sm:hidden">
                        {part.library === LOCAL ? f.template : part.library}, {part.license.replace(' License', '')}
                      </span>
                      {part.tier && (
                        <span className="shrink-0 rounded border px-1.5 text-xs leading-5 max-sm:ml-auto">
                          <span className="sr-only">{f.grade} </span>{part.tier}
                        </span>
                      )}
                    </p>
                    <p className="truncate text-sm text-muted-foreground">{about}</p>
                    <p className="truncate font-mono text-xs leading-5 text-muted-foreground">{source(part)}</p>
                  </div>
                  <Copy icon text={source(part)} label={f.copy(name)} done={t.copied} failed={t.copyFailed} className={iconButton} />
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <p role="status" className="sr-only">{hits && touched.current ? f.results(hits.length) : ''}</p>

      <p className="flex min-w-0 items-baseline gap-2 rounded-b-surface border-t bg-muted px-4 py-3 text-xs sm:px-5">
        <span className="shrink-0 text-muted-foreground">{f.same}</span>
        <code className="min-w-0 truncate text-xs">{command}</code>
      </p>
    </div>
  )
}
