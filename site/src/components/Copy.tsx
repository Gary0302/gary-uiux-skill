import { Check, Copy as CopyIcon } from 'lucide-react'
import * as React from 'react'

type Props = {
  text: string | (() => Promise<string>)
  /** Accessible name, and the visible label unless `icon` is set */
  label: string
  done: string
  failed: string
  icon?: boolean
  className?: string
}

/** The icon turns into a check for two seconds. A failed copy says so instead of staying silent. */
export function Copy({ text, label, done, failed, icon, className = 'btn btn-quiet' }: Props) {
  const [state, setState] = React.useState<'idle' | 'done' | 'failed'>('idle')
  React.useEffect(() => {
    if (state !== 'done') return
    const timer = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(timer)
  }, [state])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(typeof text === 'string' ? text : await text())
      setState('done')
    } catch {
      setState('failed')
    }
  }
  const message = state === 'done' ? done : state === 'failed' ? failed : ''
  return (
    <>
      <button type="button" onClick={copy} aria-label={icon ? label : undefined} className={className}>
        {state === 'done' ? <Check aria-hidden /> : <CopyIcon aria-hidden />}
        {!icon && (
          // Both labels share one cell, so the button keeps its width
          <span className="grid">
            <span className={state === 'done' ? 'invisible col-start-1 row-start-1' : 'col-start-1 row-start-1'}>{label}</span>
            <span aria-hidden className={state === 'done' ? 'col-start-1 row-start-1' : 'invisible col-start-1 row-start-1'}>{done}</span>
          </span>
        )}
      </button>
      <span role="status" className={state === 'failed' ? 'col-span-full min-w-0 break-words text-sm text-destructive' : 'sr-only'}>{message}</span>
    </>
  )
}
export const iconButton =
  'grid size-11 shrink-0 place-items-center rounded-control text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:size-9 [&_svg]:size-4'
