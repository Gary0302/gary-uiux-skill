'use client'

/**
 * 單欄可拖曳排序。底層：@dnd-kit/react（新版 API，不是 @dnd-kit/core）
 * 有把手拖曳、鍵盤拖曳（Space → 方向鍵 → Space），另附上移/下移按鈕：
 * WCAG 2.2 要求拖曳必須有不靠拖曳的替代操作。
 */
import { move } from '@dnd-kit/helpers'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react'
import * as React from 'react'
import { cn } from './cn'

type SortableListProps<T extends { id: string }> = {
  label: string
  items: T[]
  onChange: (items: T[]) => void
  /** 每列的可讀名稱，用在按鈕標籤與播報 */
  getName: (item: T) => string
  renderItem: (item: T) => React.ReactNode
}

export function SortableList<T extends { id: string }>({
  label,
  items,
  onChange,
  getName,
  renderItem,
}: SortableListProps<T>) {
  const [message, setMessage] = React.useState('')

  const moveBy = (index: number, delta: -1 | 1) => {
    const next = [...items]
    const [item] = next.splice(index, 1)
    next.splice(index + delta, 0, item)
    onChange(next)
    setMessage(`${getName(item)} 已移到第 ${index + delta + 1} 位`)
  }

  return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (!event.canceled) onChange(move(items, event))
      }}
    >
      <ol aria-label={label} className="grid min-w-0 grid-cols-1 content-start gap-2">
        {items.map((item, index) => (
          <SortableRow key={item.id} id={item.id} index={index} name={getName(item)}>
            <div className="min-w-0 flex-1">{renderItem(item)}</div>
            <RowButton
              label={`將 ${getName(item)} 上移`}
              disabled={index === 0}
              onClick={() => moveBy(index, -1)}
            >
              <ArrowUp />
            </RowButton>
            <RowButton
              label={`將 ${getName(item)} 下移`}
              disabled={index === items.length - 1}
              onClick={() => moveBy(index, 1)}
            >
              <ArrowDown />
            </RowButton>
          </SortableRow>
        ))}
      </ol>
      <p role="status" className="sr-only">
        {message}
      </p>
    </DragDropProvider>
  )
}

function SortableRow({
  id,
  index,
  name,
  children,
}: {
  id: string
  index: number
  name: string
  children: React.ReactNode
}) {
  const { ref, handleRef, isDragging } = useSortable({ id, index })
  return (
    <li
      ref={ref}
      className={cn(
        'flex items-center gap-1 rounded-control border bg-card p-1 pr-2 text-sm',
        isDragging && 'shadow-floating',
      )}
    >
      <button
        ref={handleRef}
        type="button"
        aria-label={`拖曳 ${name}`}
        className="grid size-10 shrink-0 cursor-grab touch-none place-items-center rounded-control text-muted-foreground active:cursor-grabbing"
      >
        <GripVertical className="size-4" />
      </button>
      {children}
    </li>
  )
}

function RowButton({ label, ...props }: React.ComponentProps<'button'> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-10 shrink-0 place-items-center rounded-control text-muted-foreground transition-colors hover:bg-accent disabled:opacity-40 [&_svg]:size-4"
      {...props}
    />
  )
}
