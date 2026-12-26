'use client'

/**
 * 純文字提示。底層：@floating-ui/react
 * 只放補充說明；有連結或按鈕就改用 popover。重要資訊不要只放在 tooltip（觸控看不到）。
 */
import {
  autoUpdate,
  flip,
  FloatingDelayGroup,
  FloatingPortal,
  offset,
  shift,
  useDelayGroup,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useMergeRefs,
  useRole,
  type Placement,
} from '@floating-ui/react'
import * as React from 'react'

/** 包在 app 外層一次：移到下一個按鈕時立即顯示，不再等延遲 */
export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <FloatingDelayGroup delay={{ open: 400, close: 100 }}>{children}</FloatingDelayGroup>
}

type TooltipProps = {
  content: string
  placement?: Placement
  /** 觸發元素要自己有可存取名稱（icon 按鈕仍需 aria-label） */
  children: React.ReactElement<React.ComponentPropsWithRef<'button'>>
}

export function Tooltip({ content, placement = 'top', children }: TooltipProps) {
  const [open, setOpen] = React.useState(false)
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [offset(6), flip({ padding: 8 }), shift({ padding: 8 })],
  })
  const { delay } = useDelayGroup(context)
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, { move: false, delay }),
    useFocus(context),
    useDismiss(context),
    useRole(context, { role: 'tooltip' }),
  ])
  const ref = useMergeRefs([refs.setReference, children.props.ref])

  return (
    <>
      {React.cloneElement(children, {
        ...getReferenceProps(children.props as React.HTMLProps<Element>),
        ref,
      })}
      {open && (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            style={{ ...floatingStyles, zIndex: 'var(--z-popover, 40)' }}
            className="max-w-64 rounded-control bg-foreground px-2 py-1 text-xs text-background"
            {...getFloatingProps()}
          >
            {content}
          </div>
        </FloatingPortal>
      )}
    </>
  )
}
