'use client'

/**
 * 通知。底層：sonner。在 app 根節點放一次 <AppToaster />，其他地方只 import notify。
 * 用途：不擋流程的短確認。表單錯誤放欄位旁、需要決定的事用對話框，都不要用 toast。
 */
import type * as React from 'react'
import { toast, Toaster } from 'sonner'

export function AppToaster({ theme = 'system' }: { theme?: 'light' | 'dark' | 'system' }) {
  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      closeButton
      containerAriaLabel="通知"
      toastOptions={{ closeButtonAriaLabel: '關閉通知' }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius-surface)',
          fontFamily: 'inherit',
        } as React.CSSProperties
      }
    />
  )
}

export const notify = {
  success: (message: string, description?: string) => toast.success(message, { description }),

  /** 錯誤不自動消失，並附上補救動作 */
  error: (message: string, options?: { description?: string; retry?: () => void }) =>
    toast.error(message, {
      description: options?.description,
      duration: Infinity,
      action: options?.retry ? { label: '重試', onClick: options.retry } : undefined,
    }),

  /** 可復原的刪除：先從畫面拿掉，通知關閉後才真的送出 */
  undoable: (message: string, handlers: { undo: () => void; commit: () => void }) => {
    let settled = false
    const settle = (action: () => void) => () => {
      if (settled) return
      settled = true
      action()
    }
    return toast(message, {
      duration: 6000,
      action: { label: '復原', onClick: settle(handlers.undo) },
      onAutoClose: settle(handlers.commit),
      onDismiss: settle(handlers.commit),
    })
  },

  /** 同一個通知依序顯示進行中 → 成功 / 失敗 */
  track: <T,>(promise: Promise<T>, text: { loading: string; success: string; error: string }) =>
    toast.promise(promise, text),
}
