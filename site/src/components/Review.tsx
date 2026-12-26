import { ArrowRight, RotateCcw } from 'lucide-react'
import * as React from 'react'
import { flushSync } from 'react-dom'
import { content, type Lang } from '../lib/content'

/** The specimen is deliberately bad at first; its colours are fixed so the brand picker does not rescue it. */
const COPY = {
  en: {
    pill: 'Introducing FlowBill AI',
    title: ['Supercharge your billing workflow', 'Send the invoice before the customer leaves'], // ui-ok: specimen
    sub: ['The seamless all-in-one platform that empowers teams to unlock their potential.', 'Type a name and an amount. The PDF goes out from your own email address.'], // ui-ok: specimen
    cta: ['Get started', 'Write an invoice'],
    second: ['Learn more', 'See a sample'],
    stats: ['10,000+ teams', '3x faster', '99.9% uptime'],
    generic: [['Fast', 'Built for speed at any scale'], ['Secure', 'Enterprise-grade protection'], ['Scalable', 'Grows with your business']],
    list: 'Waiting to be paid',
    real: [['Harbour Coffee', 'NT$18,640', 'Due Wednesday'], ['Lin Ceramics', 'NT$7,250', '3 days late'], ['North Pier Studio', 'NT$42,900', 'Due next week']],
    late: 1,
  },
  zh: {
    pill: '全新登場 FlowBill AI',
    title: ['重新定義你的帳務流程', '客人還沒走，發票就開好了'], // ui-ok: specimen
    sub: ['無縫整合的一站式平台，賦能團隊、釋放無限潛能。', '填名字和金額，PDF 從你自己的信箱寄出。'], // ui-ok: specimen
    cta: ['立即開始', '開立發票'],
    second: ['了解更多', '看範例'],
    stats: ['10,000+ 團隊', '快 3 倍', '99.9% 穩定'],
    generic: [['快速', '為任何規模打造的速度'], ['安全', '企業級防護'], ['可擴充', '與你的事業一起成長']],
    list: '等待付款',
    real: [['港邊咖啡', 'NT$18,640', '週三到期'], ['林家陶作', 'NT$7,250', '逾期 3 天'], ['北堤工作室', 'NT$42,900', '下週到期']],
    late: 1,
  },
}
const part = (name: string) => ({ viewTransitionName: `spec-${name}` }) as React.CSSProperties

function Specimen({ lang, step }: { lang: Lang; step: number }) {
  const t = COPY[lang]
  const words = step >= 1 ? 1 : 0
  const laid = step >= 2
  const calm = step >= 3
  const order = laid ? [t.late, ...t.real.keys()].filter((v, i, all) => all.indexOf(v) === i) : [0, 1, 2]
  return (
    <div
      className="flex min-h-[31rem] flex-col justify-center overflow-hidden rounded-surface border p-5 sm:min-h-[27rem] sm:p-8"
      style={calm ? { background: 'var(--card)' } : { background: 'linear-gradient(135deg,#ede9fe,#fae8ff 55%,#e0e7ff)', color: '#1e1b4b' }} // ui-ok: specimen
    >
      <div className={laid ? 'max-w-md' : 'mx-auto max-w-md text-center'}>
        {words === 0 && (
          <p style={{ ...part('pill'), background: '#ffffffb3', color: '#6d28d9' /* ui-ok: specimen */ }} className="mx-auto mb-3 w-fit rounded-full px-3 py-1 text-xs font-medium">
            {t.pill}
          </p>
        )}
        <p
          style={{ ...part('title'), ...(calm ? {} : { color: '#6d28d9' /* ui-ok: specimen */ }) }}
          className={`text-balance font-semibold leading-tight ${laid ? 'text-2xl' : 'text-[1.75rem]'}`}
        >
          {t.title[words]}
        </p>
        <p style={part('sub')} className={`mt-2 text-sm ${calm ? 'text-muted-foreground' : ''}`}>{t.sub[words]}</p>
        <div className={`mt-4 flex gap-2 text-sm font-medium ${laid ? '' : 'justify-center'}`}>
          <span
            style={{ ...part('cta'), ...(calm ? { background: 'var(--primary)', color: 'var(--primary-foreground)' } : { background: 'linear-gradient(90deg,#7c3aed,#c026d3)', color: '#fff', boxShadow: '0 8px 24px -6px #7c3aed99' /* ui-ok: specimen */ }) }}
            className={`px-4 py-2.5 ${calm ? 'rounded-control' : 'rounded-full'}`}
          >
            {t.cta[words]}
          </span>
          {!laid && <span style={{ ...part('second'), background: '#ffffffb3' /* ui-ok: specimen */ }} className="rounded-full px-4 py-2.5">{t.second[words]}</span>}
        </div>
        {words === 0 && (
          <p style={part('stats')} className="mt-4 flex justify-center gap-4 text-xs font-medium">
            {t.stats.map((s) => <span key={s}>{s}</span>)}
          </p>
        )}
      </div>

      <div className={laid ? 'mt-6' : 'mt-6 sm:mt-7'}>
        {laid && <p style={part('list')} className="mb-2 text-sm font-medium">{t.list}</p>}
        <div className={laid ? (calm ? 'divide-y rounded-control border' : 'grid gap-1.5') : 'grid grid-cols-3 gap-2 sm:gap-3'}>
          {order.map((i) => {
            const late = laid && i === t.late
            return (
              <div
                key={i}
                style={{ ...part(`item-${i}`), ...(calm ? {} : { background: '#ffffffd9', boxShadow: '0 4px 16px -4px #6d28d933' /* ui-ok: specimen */ }) }}
                className={`${calm ? '' : laid ? 'rounded-xl' : 'rounded-2xl'} text-sm ${laid ? 'grid grid-cols-[minmax(0,1fr)_auto_6.5rem] items-baseline gap-3 px-4 py-2.5' : 'p-3 text-center'}`} // ui-ok: specimen
              >
                {words === 0 ? (
                  <>
                    <p className="font-semibold">{t.generic[i][0]}</p>
                    <p className="mt-1 text-xs">{t.generic[i][1]}</p>
                  </>
                ) : (
                  <>
                    <p className="font-medium">{t.real[i][0]}</p>
                    <p className="tabular-nums">{t.real[i][1]}</p>
                    <p className={`${laid ? 'text-right' : 'mt-1 text-xs'} ${late ? 'font-medium' : calm ? 'text-muted-foreground' : ''} ${late && calm ? 'text-destructive' : ''}`}>{t.real[i][2]}</p>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Review({ lang }: { lang: Lang }) {
  const r = content[lang].review
  const [step, setStep] = React.useState(0)
  const go = (next: number) => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !document.startViewTransition) return setStep(next)
    document.startViewTransition(() => flushSync(() => setStep(next)))
  }
  const last = step === r.steps.length - 1
  // On a phone the specimen sits right under the tabs, so a change is always in view
  return (
    <div className="mt-8 grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:grid-rows-[auto_1fr]">
      <div role="group" aria-label={r.title} className="flex min-w-0 self-start overflow-x-auto border-b">
        {r.steps.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={step === i}
            onClick={() => go(i)}
            className="min-h-11 shrink-0 border-b-2 border-transparent px-3 text-sm text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-foreground aria-pressed:font-medium aria-pressed:text-foreground"
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <Specimen lang={lang} step={step} />
      </div>
      <div className="flex flex-col items-start">
        <div aria-live="polite" className="pt-5 lg:min-h-52">
          <p className="font-medium">{r.notes[step].lead}</p>
          <ul className="mt-3 grid gap-2">
            {r.notes[step].items.map(([code, text]) => (
              <li key={code} className="flex items-baseline gap-3">
                <code className="w-7 shrink-0 text-muted-foreground">{code}</code>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <button type="button" onClick={() => go(last ? 0 : step + 1)} className="btn btn-quiet mt-5">
          {last ? <RotateCcw aria-hidden /> : <ArrowRight aria-hidden />}
          {last ? r.restart : r.next}
        </button>
      </div>
    </div>
  )
}
