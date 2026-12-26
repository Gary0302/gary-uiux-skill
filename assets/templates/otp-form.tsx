'use client'

/**
 * 一次性驗證碼：自動送出、錯誤後重新聚焦、重寄倒數。底層：input-otp
 * 改寫自官方 verify-card 範例（assets/upstream/input-otp/verify-card.tsx），
 * 顏色改用語意 token。只有一個真正的 <input>，所以簡訊自動填入、貼上、螢幕閱讀器都正常。
 */
import { OTPInput, REGEXP_ONLY_DIGITS, type SlotProps } from 'input-otp'
import * as React from 'react'
import { cn } from './cn'

type OtpFormProps = {
  /** 遮蔽過的收件對象，例：「0912 *** 678」 */
  destination: string
  length?: number
  /** 失敗時丟出 Error，message 會直接顯示給使用者 */
  onVerify: (code: string) => Promise<void>
  onResend: () => Promise<void>
  resendSeconds?: number
}

export function OtpForm({ destination, length = 6, onVerify, onResend, resendSeconds = 30 }: OtpFormProps) {
  const id = React.useId()
  const [value, setValue] = React.useState('')
  const [status, setStatus] = React.useState<'idle' | 'pending' | 'success'>('idle')
  const [error, setError] = React.useState('')
  const [cooldown, setCooldown] = React.useState(resendSeconds)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const shouldRefocus = React.useRef(false)

  React.useEffect(() => {
    if (cooldown === 0) return
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [cooldown])

  // 等輸入框解除 disabled 之後才聚焦得到
  React.useEffect(() => {
    if (status === 'idle' && shouldRefocus.current) {
      shouldRefocus.current = false
      inputRef.current?.focus()
    }
  }, [status])

  const verify = async (code: string) => {
    if (status !== 'idle' || code.length !== length) return
    setStatus('pending')
    setError('')
    try {
      await onVerify(code)
      setStatus('success')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : '驗證失敗，請再試一次')
      setValue('')
      shouldRefocus.current = true
      setStatus('idle')
    }
  }

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        verify(value)
      }}
    >
      <div>
        <label htmlFor={id} className="font-medium">
          驗證碼
        </label>
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {length} 位數字已傳到 {destination}
        </p>
      </div>
      <OTPInput
        ref={inputRef}
        id={id}
        name="code"
        value={value}
        onChange={(next) => {
          setValue(next)
          if (error) setError('')
        }}
        onComplete={verify}
        maxLength={length}
        pattern={REGEXP_ONLY_DIGITS}
        // 貼上「123-456」或「123 456」也收
        pasteTransformer={(text) => text.replace(/\D/g, '')}
        disabled={status !== 'idle'}
        aria-invalid={error !== ''}
        aria-describedby={`${id}-hint ${id}-status`}
        containerClassName={cn(
          'flex w-full max-w-xs has-[:disabled]:opacity-60',
          error && 'motion-safe:animate-[otp-shake_450ms_ease-in-out]',
        )}
        render={({ slots }) => (
          <div className="flex w-full">
            {slots.map((slot, i) => (
              <Slot key={i} {...slot} invalid={error !== ''} />
            ))}
          </div>
        )}
      />
      <p id={`${id}-status`} role="status" className={cn('min-h-6 text-sm', error && 'text-destructive')}>
        {error || (status === 'pending' ? '驗證中…' : status === 'success' ? '驗證成功' : '')}
      </p>
      <button
        type="button"
        disabled={cooldown > 0 || status !== 'idle'}
        onClick={async () => {
          setCooldown(resendSeconds)
          try {
            await onResend()
          } catch {
            setCooldown(0)
            setError('重寄失敗，請再試一次')
          }
        }}
        className="h-11 justify-self-start text-sm underline underline-offset-4 disabled:text-muted-foreground disabled:no-underline"
      >
        {cooldown > 0 ? `${cooldown} 秒後可以重寄` : '重寄驗證碼'}
      </button>
    </form>
  )
}

function Slot({ char, isActive, hasFakeCaret, invalid }: SlotProps & { invalid: boolean }) {
  return (
    <div
      className={cn(
        'relative grid h-12 min-w-0 flex-1 place-items-center border-y border-r border-input bg-card text-lg font-medium tabular-nums',
        'first:rounded-l-control first:border-l last:rounded-r-control',
        invalid && 'border-destructive',
        isActive && 'z-10 outline-2 outline-ring',
      )}
    >
      {char}
      {hasFakeCaret && (
        <span className="pointer-events-none absolute h-6 w-px bg-foreground motion-safe:animate-caret-blink" />
      )}
    </div>
  )
}
