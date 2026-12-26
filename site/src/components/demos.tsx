import { FileText, Inbox, Package, Settings, Truck } from 'lucide-react'
import * as React from 'react'
import type { Lang, TemplateName } from '../lib/content'

/** T is the template module in the page's language. The data below is made up for a small coffee roaster. */
type Demo = (props: { T: any; lang: Lang }) => React.ReactNode
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const button = 'btn btn-quiet text-sm'

const Kanban: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const cards = {
    a: { id: 'a', title: zh ? '衣索比亞 谷吉 12 kg' : 'Ethiopia Guji, 12 kg', meta: zh ? '港邊咖啡' : 'Harbour Coffee' },
    b: { id: 'b', title: zh ? '瓜地馬拉 薇薇特南果 8 kg' : 'Guatemala Huehue, 8 kg', meta: zh ? '北堤工作室' : 'North Pier Studio' },
    c: { id: 'c', title: zh ? '低因配方 3 kg' : 'Decaf blend, 3 kg', meta: zh ? '林家陶作' : 'Lin Ceramics' },
    d: { id: 'd', title: zh ? '濃縮配方 20 kg' : 'Espresso blend, 20 kg', meta: zh ? '港邊咖啡' : 'Harbour Coffee' },
    e: { id: 'e', title: zh ? '肯亞 AA 5 kg' : 'Kenya AA, 5 kg', meta: zh ? '週六市集' : 'Saturday market' },
  }
  const [order, setOrder] = React.useState({ roast: ['a', 'b', 'c'], pack: ['d'], sent: ['e'] })
  const columns = zh
    ? [{ id: 'roast', title: '待烘焙' }, { id: 'pack', title: '包裝中' }, { id: 'sent', title: '已寄出' }]
    : [{ id: 'roast', title: 'To roast' }, { id: 'pack', title: 'Packing' }, { id: 'sent', title: 'Sent' }]
  return <T.KanbanBoard columns={columns} cards={cards} order={order} onOrderChange={setOrder} />
}

const Table: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const names = zh ? ['港邊咖啡', '北堤工作室', '林家陶作', '週六市集', '樓梯下書店', '早安旅店', '南街麵包'] : ['Harbour Coffee', 'North Pier Studio', 'Lin Ceramics', 'Saturday market', 'Understairs Books', 'Morning Hotel', 'South Street Bakery']
  const states = zh ? ['待烘焙', '包裝中', '已寄出'] : ['To roast', 'Packing', 'Sent']
  const [rows, setRows] = React.useState(() =>
    Array.from({ length: 23 }, (_, i) => ({ id: `A${1048 - i}`, customer: names[(i * 3) % 7], kg: [12, 8, 3, 20, 5.5, 16, 2.5][(i * 5) % 7], state: states[i % 3] })))
  const columns = React.useMemo(() => {
    const col = T.dataTableColumns()
    return col.columns([
      col.accessor('id', { header: zh ? '訂單' : 'Order', sortFn: 'text' }),
      col.accessor('customer', { header: zh ? '客戶' : 'Customer', sortFn: 'text' }),
      col.accessor('kg', { header: zh ? '公斤' : 'Weight (kg)', sortFn: 'basic' }),
      col.accessor('state', { header: zh ? '進度' : 'Status', sortFn: 'text' }),
    ])
  }, [T, zh])
  const labels = zh ? { id: '訂單', customer: '客戶', kg: '公斤', state: '進度' } : { id: 'Order', customer: 'Customer', kg: 'Weight (kg)', state: 'Status' }
  return (
    <T.DataTable
      caption={zh ? '訂單' : 'orders'} columns={columns} data={rows} getRowId={(r: any) => r.id} numericColumns={['kg']} columnLabels={labels} pageSize={7}
      bulkActions={(picked: any[], clear: () => void) => (
        <button type="button" className={button} onClick={() => {
          const ids = new Set(picked.map((r) => r.id))
          setRows((all) => all.map((r) => (ids.has(r.id) ? { ...r, state: states[2] } : r)))
          clear()
        }}>{zh ? '標為已寄出' : 'Mark as sent'}</button>
      )}
    />
  )
}

const Command: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [open, setOpen] = React.useState(false)
  const [last, setLast] = React.useState('')
  const pick = (label: string) => ({ label, onSelect: () => setLast(label) })
  const pages = {
    root: [
      { heading: zh ? '訂單' : 'Orders', items: [
        { id: 'new', ...pick(zh ? '新增訂單' : 'New order'), keywords: ['new', 'order', 'add'], icon: <FileText /> },
        { id: 'late', ...pick(zh ? '看逾期的訂單' : 'Show late orders'), keywords: ['late', 'overdue'], icon: <Inbox /> },
      ] },
      { heading: zh ? '設定' : 'Settings', items: [{ id: 'move', label: zh ? '移動到…' : 'Move to…', keywords: ['move'], icon: <Package />, page: 'move' }] },
    ],
    move: [{ heading: zh ? '移動到' : 'Move to', items: (zh ? ['待烘焙', '包裝中', '已寄出'] : ['To roast', 'Packing', 'Sent']).map((label) => ({ id: label, ...pick(label) })) }],
  }
  return (
    <div className="grid h-full place-content-center justify-items-center gap-3 text-center">
      <button type="button" className={button} onClick={() => setOpen(true)}>{zh ? '開啟指令面板' : 'Open the menu'} <kbd className="text-muted-foreground">⌘K</kbd></button>
      <p role="status" className="min-h-6 text-sm text-muted-foreground">{last && (zh ? `已選：${last}` : `Chosen: ${last}`)}</p>
      <T.CommandMenu pages={pages} open={open} onOpenChange={setOpen} />
    </div>
  )
}

const Upload: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const tries = React.useRef(new Set<string>())
  return (
    <div className="mx-auto max-w-lg">
      <T.FileUpload
        label={zh ? '上傳發票' : 'Upload invoices'}
        accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.webp'], 'application/pdf': ['.pdf'] }}
        acceptLabel={zh ? 'PNG、JPG、PDF' : 'PNG, JPG or PDF'}
        maxFiles={5}
        upload={async (file: File, { signal, onProgress }: any) => {
          // Nothing leaves the browser. The second file fails once, so the retry button has something to do.
          const fail = tries.current.size === 1 && !tries.current.has(file.name)
          tries.current.add(file.name)
          for (let p = 0; p <= 1; p += 0.05) {
            if (signal.aborted) throw new Error('aborted')
            if (fail && p > 0.6) throw new Error(zh ? '連線中斷' : 'Connection lost')
            onProgress(p)
            await wait(70)
          }
        }}
      />
      <p className="mt-3 text-sm text-muted-foreground">{zh ? '檔案不會離開你的瀏覽器' : 'Files stay in your browser'}</p>
    </div>
  )
}

const Dates: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [day, setDay] = React.useState<Date | undefined>()
  const [range, setRange] = React.useState<any>()
  const from = (days: number) => ({ from: new Date(Date.now() - days * 864e5), to: new Date() })
  return (
    <div className="mx-auto grid max-w-sm gap-6">
      <T.DatePicker label={zh ? '取貨日' : 'Pickup day'} value={day} onChange={setDay} disabled={{ dayOfWeek: [0] }} hint={zh ? '週日公休' : 'Closed on Sundays'} />
      <T.DateRangePicker label={zh ? '訂單日期' : 'Order dates'} value={range} onChange={setRange} presets={[{ label: zh ? '最近 7 天' : 'Last 7 days', range: from(6) }, { label: zh ? '最近 30 天' : 'Last 30 days', range: from(29) }]} />
    </div>
  )
}

const Otp: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  return (
    <div className="mx-auto max-w-xs">
      <T.OtpForm
        destination="0912 *** 678"
        resendSeconds={10}
        onVerify={async (code: string) => {
          await wait(700)
          if (code !== '246810') throw new Error(zh ? '驗證碼不對，請再輸入一次' : 'That code is wrong. Enter it again.')
        }}
        onResend={() => wait(300)}
      />
      <p className="mt-4 text-sm text-muted-foreground">{zh ? '正確的驗證碼是 246810，其他都會出錯' : 'The right code is 246810. Any other fails.'}</p>
    </div>
  )
}

const Field: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [saved, setSaved] = React.useState(false)
  const check = (data: FormData) => {
    const next: Record<string, string> = {}
    if (!String(data.get('name')).trim()) next.name = zh ? '填上客戶名稱' : 'Add the customer’s name'
    if (!/^\S+@\S+\.\S+$/.test(String(data.get('email')).trim())) next.email = zh ? '信箱格式要像 mei@example.com' : 'Use an address like mei@example.com'
    return next
  }
  const field = (id: string, label: string, props: object, extra: object = {}) => (
    <T.FormField label={label} error={errors[id]} {...extra}>
      {(control: any) => <input {...control} name={id} data-field={id} className={T.inputClass} {...props} />}
    </T.FormField>
  )
  const form = React.useRef<HTMLFormElement>(null)
  const summary = Object.entries(errors).map(([id, message]) => ({ fieldId: form.current?.querySelector<HTMLElement>(`[data-field=${id}]`)?.id ?? id, message }))
  const memo = React.useMemo(() => summary, [errors])
  return (
    <form
      ref={form}
      noValidate
      className="mx-auto grid max-w-md gap-5"
      onChange={(event) => {
        setSaved(false)
        // Once an error is showing, it clears as soon as the field is right
        if (Object.keys(errors).length) {
          const fresh = check(new FormData(event.currentTarget))
          const still = Object.fromEntries(Object.entries(errors).filter(([id]) => fresh[id]))
          if (Object.keys(still).length !== Object.keys(errors).length) setErrors(still)
        }
      }}
      onSubmit={(event) => {
        event.preventDefault()
        const next = check(new FormData(event.currentTarget))
        setErrors(next)
        setSaved(Object.keys(next).length === 0)
      }}
    >
      {memo.length > 1 && <T.ErrorSummary errors={memo} />}
      {field('name', zh ? '客戶名稱' : 'Customer', { autoComplete: 'off' }, { required: true })}
      {field('email', zh ? '寄送發票的信箱' : 'Invoice email', { type: 'email', autoComplete: 'off' }, { required: true, hint: zh ? '發票只寄到這裡' : 'Invoices go only to this address' })}
      {field('tax', zh ? '統一編號' : 'Tax number', { inputMode: 'numeric' })}
      <div className="flex items-center gap-3">
        <button type="submit" className={button}>{zh ? '儲存客戶' : 'Save customer'}</button>
        <p role="status" className="text-sm text-success">{saved && (zh ? '已儲存' : 'Saved')}</p>
      </div>
    </form>
  )
}

const Sortable: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [items, setItems] = React.useState((zh ? ['預熱烘豆機', '烘衣索比亞 谷吉', '烘濃縮配方', '清理集塵桶', '寫杯測紀錄'] : ['Preheat the roaster', 'Roast Ethiopia Guji', 'Roast the espresso blend', 'Empty the chaff bin', 'Write tasting notes']).map((name, i) => ({ id: String(i), name })))
  return (
    <div className="mx-auto max-w-md">
      <T.SortableList label={zh ? '今天的順序' : 'Today’s order'} items={items} onChange={setItems} getName={(i: any) => i.name} renderItem={(i: any) => <span className="block truncate">{i.name}</span>} />
    </div>
  )
}

const Toasts: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [count, setCount] = React.useState(3)
  const dark = useDark()
  const track = (ok: boolean) => T.notify.track(wait(1600).then(() => (ok ? 1 : Promise.reject(new Error()))), zh ? { loading: '寄出發票中…', success: '發票已寄出', error: '沒寄出去' } : { loading: 'Sending the invoice…', success: 'Invoice sent', error: 'Not sent' })
  return (
    <div className="grid h-full place-content-center justify-items-center gap-4">
      <p className="text-sm tabular-nums">{zh ? `草稿 ${count} 份` : `${count} drafts`}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" disabled={count === 0} className={`${button} disabled:opacity-50`} onClick={() => {
          setCount((n) => n - 1)
          T.notify.undoable(zh ? '已刪除 1 份草稿' : '1 draft deleted', { undo: () => setCount((n) => n + 1), commit: () => {} })
        }}>{zh ? '刪除草稿' : 'Delete a draft'}</button>
        <button type="button" className={button} onClick={() => track(true)}>{zh ? '寄出發票' : 'Send an invoice'}</button>
        <button type="button" className={button} onClick={() => T.notify.error(zh ? '沒有存到，連線中斷' : 'Not saved. The connection dropped.', { retry: () => track(true) })}>{zh ? '模擬斷線' : 'Lose the connection'}</button>
      </div>
      <T.AppToaster theme={dark ? 'dark' : 'light'} />
    </div>
  )
}

const StatDemo: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [i, setI] = React.useState(0)
  const weeks = zh ? ['本週', '上週', '2 週前'] : ['This week', 'Last week', '2 weeks ago']
  const kg = [186.5, 172, 158.5, 164]
  const waste = [0.031, 0.044, 0.038, 0.04]
  return (
    <div className="mx-auto grid max-w-md gap-8">
      <div role="group" aria-label={zh ? '週次' : 'Week'} className="flex border-b">
        {weeks.map((name, n) => <button key={name} type="button" aria-pressed={i === n} onClick={() => setI(n)} className="-mb-px min-h-11 border-b-2 border-transparent px-3 text-sm text-muted-foreground aria-pressed:border-foreground aria-pressed:font-medium aria-pressed:text-foreground">{name}</button>)}
      </div>
      <T.Stat label={zh ? '烘焙量' : 'Roasted'} value={kg[i]} format={{ style: 'unit', unit: 'kilogram', minimumFractionDigits: 1 }} change={kg[i] / kg[i + 1] - 1} context={zh ? '和前一週比，目標 180 公斤' : 'Against the week before. Target 180 kg'} />
      <T.Stat label={zh ? '耗損' : 'Waste'} value={waste[i]} format={{ style: 'percent', minimumFractionDigits: 1 }} change={waste[i] / waste[i + 1] - 1} higherIsBetter={false} context={zh ? '和前一週比，正常範圍 3% 到 4%' : 'Against the week before. Normal range 3% to 4%'} />
    </div>
  )
}

const CarouselDemo: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const beans = zh
    ? [['衣索比亞 谷吉', '柑橘、紅茶', '1,950 m'], ['瓜地馬拉 薇薇特南果', '可可、焦糖', '1,700 m'], ['肯亞 AA', '黑醋栗、番茄', '1,800 m'], ['哥倫比亞 娜玲瓏', '紅蘋果、蜂蜜', '2,000 m'], ['低因配方', '堅果、黑糖', '1,400 m']]
    : [['Ethiopia Guji', 'Citrus, black tea', '1,950 m'], ['Guatemala Huehue', 'Cocoa, caramel', '1,700 m'], ['Kenya AA', 'Blackcurrant, tomato', '1,800 m'], ['Colombia Nariño', 'Red apple, honey', '2,000 m'], ['Decaf blend', 'Nuts, brown sugar', '1,400 m']]
  return (
    <T.Carousel label={zh ? '本月豆單' : 'This month’s beans'} slideClassName="basis-4/5 sm:basis-1/2">
      {beans.map(([name, notes, height]) => (
        <article key={name} className="flex h-40 flex-col rounded-surface border bg-card p-5">
          <h3 className="text-lg">{name}</h3>
          <p className="text-muted-foreground">{notes}</p>
          <p className="mt-auto text-sm tabular-nums">{height}</p>
        </article>
      ))}
    </T.Carousel>
  )
}

const Floating: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [sort, setSort] = React.useState(0)
  const options = zh ? ['最近的訂單', '重量', '客戶名稱'] : ['Newest order', 'Weight', 'Customer name']
  return (
    <div className="flex h-full flex-wrap items-center justify-center gap-3">
      <T.Popover label={zh ? '排序方式' : 'Sort by'} trigger={<button type="button" className={button}>{zh ? '排序：' : 'Sort: '}{options[sort]}</button>}>
        {(close: () => void) => (
          <fieldset className="grid text-sm">
            {options.map((name, i) => (
              <label key={name} className="flex min-h-10 items-center gap-2 rounded-control px-2 hover:bg-accent">
                <input type="radio" name="sort" checked={sort === i} onChange={() => setSort(i)} onClick={() => close()} className="accent-primary" />{name}
              </label>
            ))}
          </fieldset>
        )}
      </T.Popover>
    </div>
  )
}

const Hint: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const items: [React.ReactElement, string][] = [
    [<Truck />, zh ? '標為已寄出' : 'Mark as sent'],
    [<FileText />, zh ? '列印出貨單' : 'Print the packing slip'],
    [<Settings />, zh ? '訂單設定' : 'Order settings'],
  ]
  return (
    <div className="flex h-full items-center justify-center gap-2">
      <T.TooltipProvider>
        {items.map(([icon, label]) => (
          <T.Tooltip key={label} content={label}>
            <button type="button" aria-label={label} className="btn btn-quiet w-11 px-0">{icon}</button>
          </T.Tooltip>
        ))}
      </T.TooltipProvider>
    </div>
  )
}

const States: Demo = ({ T, lang }) => {
  const zh = lang === 'zh'
  const [state, setState] = React.useState<'empty' | 'error' | 'loading' | 'ready'>('empty')
  const names = zh ? { empty: '空', error: '錯誤', loading: '載入', ready: '有資料' } : { empty: 'Empty', error: 'Error', loading: 'Loading', ready: 'With data' }
  const rows = zh ? [['A1048', '港邊咖啡', '12 kg'], ['A1047', '早安旅店', '8 kg'], ['A1046', '林家陶作', '3 kg']] : [['A1048', 'Harbour Coffee', '12 kg'], ['A1047', 'Morning Hotel', '8 kg'], ['A1046', 'Lin Ceramics', '3 kg']]
  const load = () => { setState('loading'); setTimeout(() => setState((s) => (s === 'loading' ? 'ready' : s)), 1500) }
  return (
    <div className="mx-auto grid max-w-md gap-4">
      <div role="group" aria-label={zh ? '狀態' : 'State'} className="flex border-b">
        {(Object.keys(names) as (keyof typeof names)[]).map((key) => <button key={key} type="button" aria-pressed={state === key} onClick={() => setState(key)} className="-mb-px min-h-11 border-b-2 border-transparent px-3 text-sm text-muted-foreground aria-pressed:border-foreground aria-pressed:font-medium aria-pressed:text-foreground">{names[key]}</button>)}
      </div>
      <div className="grid min-h-52 rounded-surface border bg-card">
        {state === 'empty' && <T.EmptyState title={zh ? '還沒有訂單' : 'No orders yet'} description={zh ? '客戶下單後會出現在這裡' : 'They show up here when a customer orders'} action={<button type="button" className={button} onClick={load}>{zh ? '載入範例' : 'Load a sample'}</button>} />}
        {state === 'error' && <T.ErrorState title={zh ? '訂單載入失敗' : 'Could not load the orders'} description={zh ? '檢查網路後再試一次' : 'Check your connection and try again'} onRetry={load} />}
        {(state === 'loading' || state === 'ready') && (
          <ul className="self-start" aria-busy={state === 'loading'}>
            {rows.map(([id, name, kg]) => (
              <li key={id} className="flex h-14 items-center gap-4 border-b px-4 text-sm last:border-0">
                {state === 'loading' ? <><T.Skeleton className="h-4 w-12" /><T.Skeleton className="h-4 w-32" /><T.Skeleton className="ml-auto h-4 w-10" /></> : <><span className="w-12 text-muted-foreground">{id}</span>{name}<span className="ml-auto tabular-nums">{kg}</span></>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

/** The shell needs a window of its own, so it runs in a frame. On wide screens the frame is drawn at desktop width and scaled. */
const Shell: Demo = ({ lang }) => {
  const box = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(0)
  React.useEffect(() => {
    const watch = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    watch.observe(box.current!)
    return () => watch.disconnect()
  }, [])
  const inner = width > 560 ? Math.max(width, 1060) : width
  const scale = width ? width / inner : 1
  return (
    <div ref={box} className="h-full overflow-hidden rounded-control border">
      {width > 0 && <iframe title={lang === 'zh' ? '產品外框範例' : 'App shell example'} src={`/demo/${lang}/app-shell/`} style={{ width: inner, height: `${100 / scale}%`, transform: `scale(${scale})`, transformOrigin: '0 0' }} />}
    </div>
  )
}

export function ShellPage({ T, lang }: { T: any; lang: Lang }) {
  const zh = lang === 'zh'
  const nav = zh
    ? [{ items: [{ href: '#orders', label: '出貨', icon: <Truck /> }, { href: '#roast', label: '烘焙', icon: <Package /> }, { href: '#bill', label: '開立與催收', icon: <FileText /> }] }, { label: '店務', items: [{ href: '#settings', label: '設定', icon: <Settings /> }] }]
    : [{ items: [{ href: '#orders', label: 'Ship orders', icon: <Truck /> }, { href: '#roast', label: 'Roast', icon: <Package /> }, { href: '#bill', label: 'Bill and chase', icon: <FileText /> }] }, { label: 'Shop', items: [{ href: '#settings', label: 'Settings', icon: <Settings /> }] }]
  const [path, setPath] = React.useState('#orders')
  React.useEffect(() => {
    const sync = () => nav.some((g) => g.items.some((i) => i.href === location.hash)) && setPath(location.hash)
    sync() // a link may have been used before this script arrived
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const title = nav.flatMap((g) => g.items).find((i) => i.href === path)!.label
  const rows = zh ? [['A1048', '港邊咖啡', '今天寄'], ['A1047', '早安旅店', '今天寄'], ['A1046', '林家陶作', '明天寄'], ['A1045', '南街麵包', '週一寄']] : [['A1048', 'Harbour Coffee', 'Ships today'], ['A1047', 'Morning Hotel', 'Ships today'], ['A1046', 'Lin Ceramics', 'Ships tomorrow'], ['A1045', 'South Street Bakery', 'Ships Monday']]
  return (
    <T.AppShell brand={zh ? '小巷烘豆' : 'Alley Roasters'} nav={nav} currentPath={path} title={title} actions={<button type="button" className="btn btn-primary text-sm">{zh ? '新增訂單' : 'New order'}</button>}>
      <ul className="rounded-surface border bg-card">
        {rows.map(([id, name, when]) => <li key={id} className="flex h-14 items-center gap-4 border-b px-4 last:border-0"><span className="w-14 text-muted-foreground">{id}</span><span className="min-w-0 truncate">{name}</span><span className="ml-auto shrink-0 text-muted-foreground">{when}</span></li>)}
      </ul>
    </T.AppShell>
  )
}

function useDark() {
  return React.useSyncExternalStore(
    (notify) => {
      window.addEventListener('lookchange', notify)
      return () => window.removeEventListener('lookchange', notify)
    },
    () => document.documentElement.classList.contains('dark'),
    () => false,
  )
}

export const demos: Record<TemplateName, Demo> = {
  'kanban-board': Kanban, 'data-table': Table, 'command-menu': Command, 'file-upload': Upload, 'date-picker': Dates, 'otp-form': Otp,
  'form-field': Field, 'sortable-list': Sortable, toaster: Toasts, stat: StatDemo, carousel: CarouselDemo, popover: Floating, tooltip: Hint, states: States, 'app-shell': Shell,
}
