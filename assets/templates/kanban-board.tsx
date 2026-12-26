'use client'

/**
 * 多欄看板。底層：@dnd-kit/react
 * 規則：onDragOver 先更新畫面、onDragEnd 才存檔、取消時還原快照。
 * 每張卡片附「移到…」選單，當作拖曳的替代操作。
 */
import { CollisionPriority } from '@dnd-kit/abstract'
import { KeyboardSensor, PointerSensor } from '@dnd-kit/dom'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider, useDroppable } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import { GripVertical } from 'lucide-react'
import * as React from 'react'
import { cn } from './cn'

// 滑鼠/觸控可以抓整張卡片；鍵盤與螢幕閱讀器用把手。
// 不給把手的話，整張卡片會變成 role="button"，裡面的選單就成了巢狀互動元件。
const sensors = [
  PointerSensor.configure({ activatorElements: (source) => [source.element, source.handle] }),
  KeyboardSensor,
]

export type KanbanColumn = { id: string; title: string }
export type KanbanCard = { id: string; title: string; meta?: string }
/** 欄 id → 卡片 id 的順序 */
export type KanbanOrder = Record<string, string[]>

type KanbanBoardProps = {
  columns: KanbanColumn[]
  cards: Record<string, KanbanCard>
  order: KanbanOrder
  onOrderChange: (order: KanbanOrder) => void
  /** 放開後才呼叫，用來寫入後端；丟出錯誤時請自行把 order 還原 */
  onCommit?: (order: KanbanOrder) => void
}

export function KanbanBoard({ columns, cards, order, onOrderChange, onCommit }: KanbanBoardProps) {
  const snapshot = React.useRef(order)
  const latest = React.useRef(order)
  latest.current = order

  const apply = (next: KanbanOrder) => {
    latest.current = next
    onOrderChange(next)
  }
  const moveTo = (cardId: string, target: string) => {
    const next = Object.fromEntries(
      Object.entries(latest.current).map(([column, ids]) => [column, ids.filter((id) => id !== cardId)]),
    )
    next[target] = [...(next[target] ?? []), cardId]
    apply(next)
    onCommit?.(next)
  }

  return (
    <DragDropProvider
      sensors={sensors}
      onDragStart={() => {
        snapshot.current = structuredClone(latest.current)
      }}
      onDragOver={(event) => apply(move(latest.current, event))}
      onDragEnd={(event) => {
        if (event.canceled) apply(snapshot.current)
        else onCommit?.(latest.current)
      }}
    >
      {/* relative 不能拿掉：sr-only 是絕對定位，少了它會撐出整頁的水平捲軸 */}
      <div className="relative flex min-w-0 snap-x items-start gap-4 overflow-x-auto pb-2">
        {columns.map((column) => {
          const ids = order[column.id] ?? []
          return (
            <Column key={column.id} column={column} count={ids.length}>
              {ids.map((id, index) => (
                <Card
                  key={id}
                  card={cards[id]}
                  index={index}
                  columnId={column.id}
                  columns={columns}
                  onMove={(target) => moveTo(id, target)}
                />
              ))}
            </Column>
          )
        })}
      </div>
    </DragDropProvider>
  )
}

function Column({ column, count, children }: { column: KanbanColumn; count: number; children: React.ReactNode }) {
  const { ref, isDropTarget } = useDroppable({
    id: column.id,
    type: 'column',
    accept: 'card',
    // 卡片優先於欄位，否則排序會一直跳到欄尾
    collisionPriority: CollisionPriority.Low,
  })
  return (
    <section aria-label={column.title} className="w-72 shrink-0 snap-start">
      <h3 className="flex items-baseline justify-between px-1 pb-2 text-sm font-semibold">
        {column.title}
        <span className="font-normal tabular-nums text-muted-foreground">{count}</span>
      </h3>
      <ul
        ref={ref}
        className={cn(
          'grid min-h-24 grid-cols-1 content-start gap-2 rounded-surface bg-secondary p-2 transition-colors',
          isDropTarget && 'bg-accent',
        )}
      >
        {children}
        {count === 0 && <li className="p-3 text-center text-sm text-muted-foreground">把卡片拖到這裡</li>}
      </ul>
    </section>
  )
}

function Card({
  card,
  index,
  columnId,
  columns,
  onMove,
}: {
  card: KanbanCard
  index: number
  columnId: string
  columns: KanbanColumn[]
  onMove: (target: string) => void
}) {
  const { ref, handleRef, isDragging } = useSortable({
    id: card.id,
    index,
    group: columnId,
    type: 'card',
    accept: 'card',
  })
  return (
    <li
      ref={ref}
      className={cn('cursor-grab rounded-control border bg-card p-3 text-sm', isDragging && 'shadow-floating')}
    >
      <div className="flex items-start gap-2">
        <p className="break-token flex-1 font-medium">{card.title}</p>
        <button
          ref={handleRef}
          type="button"
          aria-label={`拖曳 ${card.title}`}
          className="-mr-2 -mt-2 grid size-9 shrink-0 cursor-grab touch-none place-items-center rounded-control text-muted-foreground"
        >
          <GripVertical className="size-4" />
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 text-muted-foreground">
        <span className="min-w-0 truncate">{card.meta}</span>
        <label className="shrink-0">
          <span className="sr-only">將 {card.title} 移到</span>
          <select
            value={columnId}
            onChange={(event) => onMove(event.target.value)}
            className="h-8 rounded-control border border-input bg-card px-1 text-foreground"
          >
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.title}
              </option>
            ))}
          </select>
        </label>
      </div>
    </li>
  )
}
