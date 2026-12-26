/** 取代官方 stories 內部的 Handle / Remove 元件，讓這個範例可以單獨使用 */
import { GripVertical, X } from 'lucide-react'
import * as React from 'react'

export function Handle(props: React.ComponentPropsWithRef<'button'>) {
  return (
    <button type="button" aria-label="拖曳" style={{ cursor: 'grab', touchAction: 'none', padding: 6 }} {...props}>
      <GripVertical size={16} aria-hidden />
    </button>
  )
}

export function Remove(props: React.ComponentPropsWithRef<'button'>) {
  return (
    <button type="button" aria-label="移除" style={{ padding: 6 }} {...props}>
      <X size={16} aria-hidden />
    </button>
  )
}
