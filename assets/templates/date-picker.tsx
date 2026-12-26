'use client'

/**
 * 單日與區間選擇（可打字 + 月曆）。底層：@daypicker/react v10 + popover.tsx
 * 只需要手機或極簡表單時，先考慮原生 <input type="date">，零依賴。
 */
import { DayPicker, type DateRange, type Matcher } from '@daypicker/react'
import { zhTW } from '@daypicker/react/locale'
import '@daypicker/react/style.css'
import { format, isValid, parse } from 'date-fns'
import { Calendar } from 'lucide-react'
import * as React from 'react'
import { Popover } from './popover'

const FORMAT = 'yyyy-MM-dd'
/** 接受 2026-12-26、2026/12/26、2026.12.26 */
function parseDate(text: string) {
  const date = parse(text.trim().replace(/[/.]/g, '-'), FORMAT, new Date())
  return isValid(date) && date.getFullYear() > 1000 ? date : undefined
}

/** 把 DayPicker 的變數接到語意 token，深色模式自動跟著換 */
const calendarStyle = {
  '--rdp-accent-color': 'var(--primary)',
  '--rdp-accent-background-color': 'var(--accent)',
  '--rdp-day-height': '2.5rem',
  '--rdp-day-width': '2.5rem',
  '--rdp-day_button-height': '2.5rem',
  '--rdp-day_button-width': '2.5rem',
  '--rdp-day_button-border-radius': 'var(--radius-control)',
  '--rdp-range_start-color': 'var(--primary-foreground)',
  '--rdp-range_end-color': 'var(--primary-foreground)',
} as React.CSSProperties

const inputClass =
  'h-11 w-full rounded-control border border-input bg-card px-3 tabular-nums aria-invalid:border-destructive'

type DatePickerProps = {
  label: string
  value: Date | undefined
  onChange: (date: Date | undefined) => void
  /** 不可選的日期，例如 { before: new Date() } 或 { dayOfWeek: [0, 6] } */
  disabled?: Matcher | Matcher[]
  name?: string
  hint?: string
}

export function DatePicker({ label, value, onChange, disabled, name, hint }: DatePickerProps) {
  const id = React.useId()
  const [draft, setDraft] = React.useState<string | null>(null)
  const [error, setError] = React.useState('')
  const [month, setMonth] = React.useState(value ?? new Date())
  const text = draft ?? (value ? format(value, FORMAT) : '')

  const commit = () => {
    if (draft === null) return
    if (draft.trim() === '') {
      onChange(undefined)
      setError('')
      setDraft(null)
      return
    }
    const date = parseDate(draft)
    if (!date) return setError('日期格式要像 2026-12-26')
    onChange(date)
    setMonth(date)
    setError('')
    setDraft(null)
  }

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name={name}
          value={text}
          inputMode="numeric"
          autoComplete="off"
          placeholder="2026-12-26"
          aria-invalid={error !== ''}
          aria-describedby={`${id}-note`}
          className={inputClass}
          onChange={(event) => {
            setDraft(event.target.value)
            // 已經顯示錯誤時，改對就立刻清掉；還沒錯過就等離開欄位再驗證
            if (error && parseDate(event.target.value)) setError('')
          }}
          onBlur={commit}
        />
        <Popover
          label={`選擇${label}`}
          placement="bottom-end"
          initialFocus={-1}
          trigger={<CalendarButton label={`開啟${label}月曆`} />}
        >
          {(close) => (
            <DayPicker
              autoFocus
              mode="single"
              locale={zhTW}
              style={calendarStyle}
              month={month}
              onMonthChange={setMonth}
              selected={value}
              disabled={disabled}
              onSelect={(date) => {
                onChange(date)
                setDraft(null)
                setError('')
                close()
              }}
            />
          )}
        </Popover>
      </div>
      <p id={`${id}-note`} className={error ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}>
        {error || hint}
      </p>
    </div>
  )
}

type DateRangePickerProps = {
  label: string
  value: DateRange | undefined
  onChange: (range: DateRange | undefined) => void
  disabled?: Matcher | Matcher[]
  /** 快捷區間，例如「最近 7 天」 */
  presets?: { label: string; range: DateRange }[]
}

export function DateRangePicker({ label, value, onChange, disabled, presets }: DateRangePickerProps) {
  const text = value?.from
    ? `${format(value.from, FORMAT)} ~ ${value.to ? format(value.to, FORMAT) : '未選'}`
    : '選擇日期區間'
  return (
    <div className="grid gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      <Popover
        label={label}
        initialFocus={-1}
        trigger={
          <button
            type="button"
            aria-label={`${label}：${text}`}
            className="flex h-11 items-center justify-between gap-3 rounded-control border border-input bg-card px-3 text-left tabular-nums"
          >
            {text}
            <Calendar aria-hidden className="size-4 text-muted-foreground" />
          </button>
        }
      >
        {(close) => (
          <div className="grid gap-3">
            {presets && (
              <div className="flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    className="h-9 rounded-control border px-3 text-sm hover:bg-accent"
                    onClick={() => {
                      onChange(preset.range)
                      close()
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
            <DayPicker
              autoFocus
              mode="range"
              locale={zhTW}
              style={calendarStyle}
              defaultMonth={value?.from}
              selected={value}
              disabled={disabled}
              excludeDisabled
              onSelect={onChange}
            />
          </div>
        )}
      </Popover>
    </div>
  )
}

function CalendarButton({ label, ...props }: React.ComponentPropsWithRef<'button'> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-11 shrink-0 place-items-center rounded-control border border-input bg-card hover:bg-accent"
      {...props}
    >
      <Calendar className="size-4" />
    </button>
  )
}
