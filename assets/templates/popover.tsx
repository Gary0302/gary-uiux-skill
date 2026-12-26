'use client'

/**
 * 可互動浮層（click 開關）。底層：@floating-ui/react
 * 專案已有 Radix / Base UI / shadcn popover 時用那個，不要再加這份。
 */
import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useMergeRefs,
  useRole,
  type Placement,
} from '@floating-ui/react'
import * as React from 'react'
import { cn } from './cn'

type PopoverProps = {
  /** 觸發元素。必須是能收 ref 的 button。 */
  trigger: React.ReactElement<React.ComponentPropsWithRef<'button'>>
  /** 浮層的無障礙名稱 */
  label: string
  children: React.ReactNode | ((close: () => void) => React.ReactNode)
  open?: boolean
  onOpenChange?: (open: boolean) => void
  placement?: Placement
  /** 開啟時聚焦誰；-1 = 不搶焦點 */
  initialFocus?: number | React.RefObject<HTMLElement | null>
  className?: string
}

export function Popover({
  trigger,
  label,
  children,
  open: controlledOpen,
  onOpenChange,
  placement = 'bottom-start',
  initialFocus,
  className,
}: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const open = controlledOpen ?? uncontrolledOpen
  const setOpen = onOpenChange ?? setUncontrolledOpen

  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    // fixed：內容若在定位完成前就取得焦點（例如月曆），absolute 會讓整頁跳回頂端
    strategy: 'fixed',
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(6),
      flip({ padding: 8 }),
      shift({ padding: 8 }),
      size({
        padding: 8,
        apply({ availableHeight, elements }) {
          elements.floating.style.maxHeight = `${Math.max(120, availableHeight)}px`
        },
      }),
    ],
  })
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context),
    useDismiss(context),
    useRole(context, { role: 'dialog' }),
  ])
  const triggerRef = useMergeRefs([refs.setReference, trigger.props.ref])

  return (
    <>
      {React.cloneElement(trigger, {
        ...getReferenceProps(trigger.props as React.HTMLProps<Element>),
        ref: triggerRef,
      })}
      {open && (
        <FloatingPortal>
          <FloatingFocusManager context={context} modal={false} initialFocus={initialFocus}>
            <div
              ref={refs.setFloating}
              style={{ ...floatingStyles, zIndex: 'var(--z-popover, 40)' }}
              aria-label={label}
              className={cn(
                // 外框本身只是焦點的落腳處，裡面的控制項各自有焦點樣式
                'overflow-auto rounded-surface border bg-popover p-3 text-popover-foreground shadow-floating outline-none', // ui-ok
                className,
              )}
              {...getFloatingProps()}
            >
              {typeof children === 'function' ? children(() => setOpen(false)) : children}
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  )
}
