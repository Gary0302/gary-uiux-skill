/** 空、錯誤、載入三種狀態。每個會抓資料的區塊都要接上這三個。 */
import * as React from 'react'
import { cn } from './cn'

type StateProps = { title: string; description?: string; action?: React.ReactNode }

/** title 說明現況，description 說明下一步，action 給一個可以按的東西 */
export function EmptyState({ title, description, action }: StateProps) {
  return (
    <div className="grid justify-items-center gap-1 px-4 py-10 text-center text-sm">
      <p className="font-medium">{title}</p>
      {description && <p className="max-w-prose text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

export function ErrorState({ title, description, onRetry }: Omit<StateProps, 'action'> & { onRetry?: () => void }) {
  return (
    <div role="alert" className="grid justify-items-center gap-1 px-4 py-10 text-center text-sm">
      <p className="font-medium text-destructive">{title}</p>
      {description && <p className="max-w-prose text-muted-foreground">{description}</p>}
      {onRetry && (
        <button type="button" onClick={onRetry} className="mt-2 h-10 rounded-control border bg-card px-4 hover:bg-accent">
          重試
        </button>
      )}
    </div>
  )
}

/** 高度與最終內容一致，載入完成時版面才不會跳 */
export function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div aria-hidden className={cn('animate-pulse rounded bg-accent', className)} {...props} />
}
