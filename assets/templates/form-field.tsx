'use client'

/**
 * 表單欄位外框：標籤在上、說明常駐、錯誤在欄位下方並與輸入框關聯。
 * 外層 <form> 要加 noValidate，否則瀏覽器原生提示會搶在 ErrorSummary 前面。
 * 驗證邏輯用專案既有的（React Hook Form、TanStack Form、Zod…），這裡只管呈現與關聯。
 */
import * as React from 'react'

type ControlProps = {
  id: string
  required?: boolean
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}
type FormFieldProps = {
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: (props: ControlProps) => React.ReactNode
}

export function FormField({ label, hint, error, required, children }: FormFieldProps) {
  const id = React.useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {!required && <span className="ml-1 font-normal text-muted-foreground">（選填）</span>}
      </label>
      {children({
        id,
        required,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy || undefined,
      })}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/** 送出失敗且錯誤不只一個時放在表單最上面；出現時自動取得焦點 */
export function ErrorSummary({ errors }: { errors: { fieldId: string; message: string }[] }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (errors.length > 0) ref.current?.focus()
  }, [errors])
  if (errors.length === 0) return null
  return (
    <div ref={ref} tabIndex={-1} role="alert" className="rounded-surface border border-destructive p-4 text-sm">
      <p className="font-medium">有 {errors.length} 個地方要修正</p>
      <ul className="mt-1 list-disc pl-5">
        {errors.map((error) => (
          <li key={error.fieldId}>
            <a href={`#${error.fieldId}`} className="text-destructive underline">
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const inputClass =
  'h-11 w-full rounded-control border border-input bg-card px-3 aria-invalid:border-destructive disabled:opacity-50'
