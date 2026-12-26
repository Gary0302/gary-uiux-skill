'use client'

/**
 * 產品介面外框：寬螢幕固定側欄 + 可伸縮工作區；窄螢幕改成原生 <dialog> 抽屜。
 * 導覽項目請用「使用者要做的事」命名，不要照抄 Overview / Analytics / Reports。
 */
import { Menu, X } from 'lucide-react'
import * as React from 'react'
import { cn } from './cn'

export type NavGroup = { label?: string; items: { href: string; label: string; icon?: React.ReactNode }[] }

type AppShellProps = {
  brand: React.ReactNode
  nav: NavGroup[]
  currentPath: string
  /** 頁首右側：每頁最多一個主要動作 */
  title: string
  actions?: React.ReactNode
  children: React.ReactNode
}

export function AppShell({ brand, nav, currentPath, title, actions, children }: AppShellProps) {
  const drawer = React.useRef<HTMLDialogElement>(null)
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-(--z-toast) focus:bg-card focus:p-3"
      >
        跳到主要內容
      </a>

      <aside className="sticky top-0 hidden h-dvh overflow-y-auto border-r bg-card p-3 lg:block">
        <div className="flex h-11 items-center px-2 font-semibold">{brand}</div>
        <Nav nav={nav} currentPath={currentPath} />
      </aside>

      <dialog
        ref={drawer}
        aria-label="選單"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r bg-card p-3 text-foreground backdrop:bg-black/40"
      >
        <div className="flex h-11 items-center justify-between pl-2 font-semibold">
          {brand}
          <button
            type="button"
            aria-label="關閉選單"
            onClick={() => drawer.current?.close()}
            className="grid size-11 place-items-center"
          >
            <X className="size-5" />
          </button>
        </div>
        <Nav nav={nav} currentPath={currentPath} onNavigate={() => drawer.current?.close()} />
      </dialog>

      <div className="min-w-0">
        <header className="sticky top-0 z-(--z-sticky) flex min-h-14 items-center gap-2 border-b bg-background px-4 lg:px-6">
          <button
            type="button"
            aria-label="開啟選單"
            onClick={() => drawer.current?.showModal()}
            className="-ml-3 grid size-11 place-items-center lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <h1 className="min-w-0 flex-1 truncate text-lg font-semibold">{title}</h1>
          {actions}
        </header>
        {/* scroll-margin 讓鍵盤焦點不會被固定頁首蓋住 */}
        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl p-4 outline-none lg:p-6 [&_:focus-visible]:scroll-mt-20">
          {children}
        </main>
      </div>
    </div>
  )
}

function Nav({
  nav,
  currentPath,
  onNavigate,
}: Pick<AppShellProps, 'nav' | 'currentPath'> & { onNavigate?: () => void }) {
  return (
    <nav aria-label="主選單" className="mt-2 grid gap-4 text-sm">
      {nav.map((group, i) => (
        <div key={group.label ?? i}>
          {group.label && <p className="px-2 pb-1 text-muted-foreground">{group.label}</p>}
          <ul className="grid gap-0.5">
            {group.items.map((item) => {
              const current = currentPath === item.href
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    onClick={onNavigate}
                    className={cn(
                      'flex h-11 items-center gap-3 rounded-control px-2 transition-colors hover:bg-accent lg:h-9 [&_svg]:size-4',
                      current && 'bg-accent font-medium',
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
