import { Check, TriangleAlert } from 'lucide-react'
import * as React from 'react'
import { applyBrand, brandCss, DEFAULT_BRAND } from '../lib/brand'
import { audit, buildScale, contrast, onWhite, parseHex, STEPS, themeFrom, toHex } from '../lib/color'
import { content, type Lang } from '../lib/content'
import { Copy } from './Copy'

export default function Colour({ lang }: { lang: Lang }) {
  const t = content[lang]
  const c = t.colour
  const [hex, setHex] = React.useState(DEFAULT_BRAND)
  const [draft, setDraft] = React.useState(DEFAULT_BRAND)
  const [error, setError] = React.useState(false)

  React.useEffect(() => {
    let saved: string | null = null
    try {
      saved = sessionStorage.getItem('brand')
    } catch {}
    if (saved && parseHex(saved)) {
      setHex(saved)
      setDraft(saved)
    }
  }, [])
  const use = (value: string) => {
    const rgb = parseHex(value)
    if (!rgb) return
    const next = toHex(rgb)
    setHex(next)
    setError(false)
    applyBrand(next === DEFAULT_BRAND ? null : next)
  }

  const { anchor, brand, grey } = React.useMemo(() => buildScale(hex), [hex])
  const result = React.useMemo(() => {
    const { light, dark } = themeFrom(hex)
    const [a, b] = [audit(light), audit(dark)]
    return { solid: brand.indexOf(light.primary), checked: a.checked + b.checked, failed: a.failed.length + b.failed.length }
  }, [hex, brand])

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
      <div className="grid content-start gap-4">
        <div>
          <label htmlFor="brand-hex" className="text-sm font-medium">{c.label}</label>
          <div className="mt-1.5 flex gap-2">
            <input
              type="color"
              aria-label={c.label}
              value={hex}
              onChange={(event) => {
                setDraft(event.target.value)
                use(event.target.value)
              }}
              className="h-11 w-14 shrink-0 cursor-pointer rounded-control border border-input bg-card p-1"
            />
            <input
              id="brand-hex"
              value={draft}
              spellCheck={false}
              autoComplete="off"
              aria-invalid={error}
              aria-describedby="brand-note"
              onChange={(event) => {
                setDraft(event.target.value)
                if (/^#?[0-9a-f]{6}$/i.test(event.target.value.trim())) use(event.target.value)
              }}
              onBlur={() => (parseHex(draft) ? use(draft) : setError(true))}
              onKeyDown={(event) => event.key === 'Enter' && !event.nativeEvent.isComposing && (parseHex(draft) ? use(draft) : setError(true))}
              className="h-11 w-full min-w-0 rounded-control border border-input bg-card px-3 font-mono aria-invalid:border-destructive"
            />
          </div>
          <p id="brand-note" role={error ? 'alert' : undefined} className={error ? 'mt-1.5 text-sm text-destructive' : 'sr-only'}>{error ? c.invalid : ''}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {c.presets.map(([value, name]) => (
            <button
              key={value}
              type="button"
              aria-pressed={hex === value}
              onClick={() => {
                setDraft(value)
                use(value)
              }}
              className="flex min-h-9 items-center gap-2 rounded-control border bg-card px-2.5 text-sm transition-colors hover:bg-accent aria-pressed:border-foreground aria-pressed:font-medium pointer-coarse:min-h-11"
            >
              <span aria-hidden className="size-3.5 rounded-full" style={{ background: value }} />
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        {[[c.brand, brand], [c.grey, grey]].map(([name, row]) => (
          <div key={name as string} className="mb-5">
            <p className="mb-1.5 text-sm text-muted-foreground">{name as string}</p>
            <ol className="grid grid-cols-5 overflow-hidden rounded-surface border sm:grid-cols-10">
              {(row as string[]).map((color, i) => {
                const ink = contrast(parseHex(color)!, [1, 1, 1]) >= 4.5 ? '#ffffff' : '#000000'
                return (
                  <li key={STEPS[i]} className="grid content-between gap-4 p-2 text-xs tabular-nums sm:h-24" style={{ background: color, color: ink }}>
                    <span className={row === brand && i === result.solid ? 'font-semibold underline underline-offset-4' : ''}>{STEPS[i]}</span>
                    <span title={c.onWhite}><span className="sr-only">{c.onWhite} </span>{onWhite(color).toFixed(1)}</span>
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p role="status" className="flex items-center gap-2 text-sm">
            {result.failed ? <TriangleAlert aria-hidden className="size-4 text-destructive" /> : <Check aria-hidden className="size-4 text-success" />}
            {result.failed ? c.fail(result.checked, result.failed) : c.pass(result.checked)}
          </p>
          <p className="text-sm text-muted-foreground">{c.button} {STEPS[result.solid]}</p>
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            {hex !== DEFAULT_BRAND && (
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => {
                  setDraft(DEFAULT_BRAND)
                  use(DEFAULT_BRAND)
                }}
              >
                {c.reset}
              </button>
            )}
            <Copy text={brandCss(hex)} label={c.copy} done={t.copied} failed={t.copyFailed} />
          </div>
        </div>
        {anchor < result.solid && <p className="mt-3 max-w-prose text-sm text-muted-foreground">{c.own(STEPS[anchor])}</p>}
      </div>
    </div>
  )
}
