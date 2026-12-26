'use client'

/**
 * ⌘K 指令面板（含子頁面、非同步搜尋、中文關鍵字）。底層：cmdk
 * shadcn 專案：先 `npx shadcn@latest add command`，再把這裡的 pages / async 邏輯搬過去。
 */
import { Command } from 'cmdk'
import * as React from 'react'

export type CommandAction = {
  id: string
  label: string
  /** 別名：英文、注音常打錯的字、縮寫。例：['settings', 'preferences'] */
  keywords?: string[]
  icon?: React.ReactNode
  shortcut?: string
  disabled?: boolean
  /** 執行動作；和 page 二選一 */
  onSelect?: () => void
  /** 進入子頁面 */
  page?: string
}
export type CommandGroupData = { heading: string; items: CommandAction[] }

type CommandMenuProps = {
  /** 'root' 必填，其餘 key 對應 item.page */
  pages: { root: CommandGroupData[] } & Record<string, CommandGroupData[]>
  /** 遠端搜尋。回傳前請自行處理權限；signal 會在輸入改變時中止 */
  onSearch?: (query: string, signal: AbortSignal) => Promise<CommandAction[]>
  placeholder?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CommandMenu({
  pages,
  onSearch,
  placeholder = '搜尋指令或頁面',
  open: controlledOpen,
  onOpenChange,
}: CommandMenuProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const open = controlledOpen ?? uncontrolledOpen
  const setOpen = onOpenChange ?? setUncontrolledOpen
  const [search, setSearch] = React.useState('')
  const [stack, setStack] = React.useState<string[]>([])
  const page = stack.at(-1) ?? 'root'
  // 換頁時要自己指定選第一項：cmdk 只在搜尋字改變時重選，返回上一層會變成沒有選取、Enter 沒反應
  const [selected, setSelected] = React.useState('')
  const goTo = (next: string[]) => {
    const first = pages[next.at(-1) ?? 'root']?.flatMap((group) => group.items).find((item) => !item.disabled)
    setStack(next)
    setSearch('')
    setSelected(first ? itemValue(first) : '')
  }
  const goToRef = React.useRef(goTo)
  goToRef.current = goTo
  const remote = useRemoteResults(open && page === 'root' ? search : '', onSearch)

  const openRef = React.useRef(open)
  openRef.current = open
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen(!openRef.current)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [setOpen])

  // Radix Dialog 在 document 的 capture 階段就處理 Escape 並關閉整個面板，
  // 所以「子頁面按 Escape 回上一層」要在 window capture 先攔下來。
  const inSubPage = open && stack.length > 0
  const stackRef = React.useRef(stack)
  stackRef.current = stack
  React.useEffect(() => {
    if (!inSubPage) return
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.isComposing) return
      event.preventDefault()
      event.stopPropagation()
      goToRef.current(stackRef.current.slice(0, -1))
    }
    window.addEventListener('keydown', onEscape, true)
    return () => window.removeEventListener('keydown', onEscape, true)
  }, [inSubPage])

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) goTo([])
  }
  const run = (item: CommandAction) => {
    if (item.page) {
      goTo([...stack, item.page])
      return
    }
    handleOpenChange(false)
    item.onSelect?.()
  }

  return (
    <Command.Dialog
      open={open}
      onOpenChange={handleOpenChange}
      label="指令面板"
      value={selected}
      onValueChange={setSelected}
      loop
      overlayClassName="fixed inset-0 z-(--z-dialog) bg-black/40"
      contentClassName="fixed inset-x-4 top-[12vh] z-(--z-dialog) mx-auto max-w-xl overflow-hidden rounded-surface border bg-popover text-popover-foreground shadow-floating"
      onKeyDown={(event) => {
        // 輸入法選字中的 Backspace 屬於輸入法，不可攔截
        if (event.nativeEvent.isComposing) return
        if (event.key === 'Backspace' && !search && stack.length > 0) {
          event.preventDefault()
          goTo(stack.slice(0, -1))
        }
      }}
    >
      <Command.Input
        value={search}
        onValueChange={setSearch}
        placeholder={placeholder}
        // 面板開著時焦點一定在這個唯一的輸入框，不需要外框
        className="h-12 w-full border-b bg-transparent px-4 text-base outline-none placeholder:text-muted-foreground" // ui-ok
      />
      <Command.List className="max-h-80 scroll-py-2 overflow-y-auto p-2">
        {remote.status === 'loading' && (
          <Command.Loading>
            <p className="px-2 py-3 text-sm text-muted-foreground">搜尋中…</p>
          </Command.Loading>
        )}
        {remote.status !== 'loading' && (
          <Command.Empty className="px-2 py-6 text-center text-sm text-muted-foreground">
            找不到「{search}」。換個關鍵字試試。
          </Command.Empty>
        )}
        {remote.status === 'error' && (
          <p role="alert" className="px-2 py-3 text-sm text-destructive">
            遠端搜尋失敗，以下只有本機指令。
          </p>
        )}
        {(pages[page] ?? []).map((group) => (
          <Group key={group.heading} heading={group.heading}>
            {group.items.map((item) => (
              <Row key={item.id} item={item} onSelect={() => run(item)} />
            ))}
          </Group>
        ))}
        {remote.items.length > 0 && (
          <Group heading="搜尋結果">
            {remote.items.map((item) => (
              // 伺服器已經篩過。把搜尋字放進 keywords，cmdk 就一定命中、會計數、也會自動選第一筆。
              // 不要用 forceMount：那樣的項目不會註冊，鍵盤 Enter 選不到。
              <Row
                key={item.id}
                item={{ ...item, keywords: [...(item.keywords ?? []), search] }}
                onSelect={() => run(item)}
              />
            ))}
          </Group>
        )}
      </Command.List>
    </Command.Dialog>
  )
}

function Group({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <Command.Group
      heading={heading}
      className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground"
    >
      {children}
    </Command.Group>
  )
}

/** value 必須唯一；同名項目只靠 label 會一起被選取 */
const itemValue = (item: CommandAction) => `${item.label} ${item.id}`

function Row({ item, onSelect }: { item: CommandAction; onSelect: () => void }) {
  return (
    <Command.Item
      value={itemValue(item)}
      keywords={item.keywords}
      disabled={item.disabled}
      onSelect={onSelect}
      className="flex min-h-10 cursor-pointer items-center gap-3 rounded-control px-2 text-sm data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent"
    >
      {item.icon && (
        <span aria-hidden className="text-muted-foreground [&_svg]:size-4">
          {item.icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.shortcut && <kbd className="text-xs text-muted-foreground">{item.shortcut}</kbd>}
    </Command.Item>
  )
}

function useRemoteResults(query: string, onSearch: CommandMenuProps['onSearch']) {
  const [state, setState] = React.useState<{
    status: 'idle' | 'loading' | 'error'
    items: CommandAction[]
  }>({ status: 'idle', items: [] })
  const searchRef = React.useRef(onSearch)
  searchRef.current = onSearch

  React.useEffect(() => {
    const q = query.trim()
    if (!q || !searchRef.current) {
      setState({ status: 'idle', items: [] })
      return
    }
    // 一輸入就進入 loading，避免 debounce 期間閃一下「找不到」
    setState((s) => ({ ...s, status: 'loading' }))
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const items = await searchRef.current!(q, controller.signal)
        if (!controller.signal.aborted) setState({ status: 'idle', items })
      } catch {
        if (!controller.signal.aborted) setState({ status: 'error', items: [] })
      }
    }, 200)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  return state
}
