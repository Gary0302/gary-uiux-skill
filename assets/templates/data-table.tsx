'use client'

/**
 * 資料表：排序、全域搜尋、分頁、勾選、批次操作、欄位顯示、載入/空/錯誤狀態。
 * 底層：@tanstack/react-table v9（useTable + tableFeatures；v8 的 useReactTable 已改名）
 * 一次要顯示超過約 200 列：改看 assets/upstream/tanstack-table/virtualized-rows.tsx
 */
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_basic,
  sortFn_datetime,
  tableFeatures,
  useTable,
  type ColumnDef,
  type RowData,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'
import * as React from 'react'
import { cn } from './cn'
import { EmptyState, ErrorState, Skeleton } from './states'

const collator = new Intl.Collator('zh-Hant-TW', { numeric: true, sensitivity: 'base' })

/** 只註冊用得到的功能，bundle 才小。要加功能就在這裡加。 */
export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: {
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    // 內建 alphanumeric 對中文是照碼位排；這個照筆畫/注音等在地規則，也懂 A2 < A10
    text: (a, b, columnId) => collator.compare(String(a.getValue(columnId) ?? ''), String(b.getValue(columnId) ?? '')),
  },
})
export type DataTableFeatures = typeof dataTableFeatures

/** const col = dataTableColumns<Invoice>(); const columns = col.columns([col.accessor('id', {...})]) */
export const dataTableColumns = <T extends RowData>() => createColumnHelper<DataTableFeatures, T>()

type DataTableProps<T extends RowData> = {
  caption: string
  columns: ColumnDef<DataTableFeatures, T, any>[]
  data: T[]
  getRowId: (row: T) => string
  /** 這些欄位靠右並用等寬數字（金額、數量、百分比） */
  numericColumns?: string[]
  /** 允許換行的長文字欄。其他欄不換行，窄螢幕改成表格內水平捲動 */
  wrapColumns?: string[]
  /** 欄位選單顯示用的名稱；沒給就用欄位 id */
  columnLabels?: Record<string, string>
  status?: 'ready' | 'loading' | 'error'
  onRetry?: () => void
  empty?: { title: string; description?: string; action?: React.ReactNode }
  /** 有給才顯示勾選欄 */
  bulkActions?: (rows: T[], clear: () => void) => React.ReactNode
  pageSize?: number
}

const NO_ROWS: never[] = []

export function DataTable<T extends RowData>({
  caption,
  columns,
  data,
  getRowId,
  numericColumns = [],
  wrapColumns = [],
  columnLabels = {},
  status = 'ready',
  onRetry,
  empty = { title: '還沒有資料' },
  bulkActions,
  pageSize = 20,
}: DataTableProps<T>) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data: status === 'ready' ? data : (NO_ROWS as T[]),
    getRowId,
    globalFilterFn: 'includesString',
    initialState: { pagination: { pageIndex: 0, pageSize } },
  })
  const rows = table.getRowModel().rows
  const total = table.getPrePaginatedRowModel().rows.length
  const { pageIndex } = table.state.pagination
  const query = String(table.state.globalFilter ?? '')
  const selected = table.getSelectedRowModel().rows.map((row) => row.original)
  const columnCount = table.getVisibleLeafColumns().length + (bulkActions ? 1 : 0)
  const isNumeric = (id: string) => numericColumns.includes(id)

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          aria-label={`搜尋${caption}`}
          placeholder="搜尋"
          value={query}
          onChange={(event) => table.setGlobalFilter(event.target.value)}
          className="h-10 w-full rounded-control border border-input bg-card px-3 sm:w-64"
        />
        <details className="relative">
          <summary className="flex h-10 cursor-pointer list-none items-center rounded-control border bg-card px-3 text-sm">
            欄位
          </summary>
          <div className="absolute z-(--z-popover) mt-1 grid min-w-40 gap-1 rounded-surface border bg-popover p-2 text-sm shadow-floating">
            {table
              .getAllLeafColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <label key={column.id} className="flex h-9 items-center gap-2 px-1">
                  <input
                    type="checkbox"
                    checked={column.getIsVisible()}
                    onChange={column.getToggleVisibilityHandler()}
                  />
                  {columnLabels[column.id] ?? column.id}
                </label>
              ))}
          </div>
        </details>
        {bulkActions && selected.length > 0 && (
          <div className="flex items-center gap-2 text-sm" role="status">
            已選 {selected.length} 筆
            {bulkActions(selected, () => table.resetRowSelection())}
          </div>
        )}
      </div>

      <div className="relative overflow-x-auto rounded-surface border bg-card">
        <table className="w-full border-collapse text-sm" aria-busy={status === 'loading'}>
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b bg-muted text-left">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {bulkActions && (
                  <th scope="col" className="w-10 px-3">
                    <Checkbox
                      label="選取這一頁"
                      checked={table.getIsAllPageRowsSelected()}
                      indeterminate={table.getIsSomePageRowsSelected()}
                      onChange={table.getToggleAllPageRowsSelectedHandler()}
                    />
                  </th>
                )}
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  const Icon = sorted === 'asc' ? ArrowUp : sorted === 'desc' ? ArrowDown : ChevronsUpDown
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      colSpan={header.colSpan}
                      aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined}
                      className={cn('whitespace-nowrap px-3 font-medium', isNumeric(header.column.id) && 'text-right')}
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="inline-flex h-10 items-center gap-1"
                        >
                          <table.FlexRender header={header} />
                          <Icon aria-hidden className={cn('size-3.5', !sorted && 'text-muted-foreground')} />
                        </button>
                      ) : (
                        <span className="inline-flex h-10 items-center">
                          <table.FlexRender header={header} />
                        </span>
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {status === 'loading' &&
              Array.from({ length: Math.min(pageSize, 8) }, (_, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td colSpan={columnCount} className="h-11 px-3">
                    <Skeleton className="h-4" style={{ width: `${85 - (i % 3) * 15}%` }} />
                  </td>
                </tr>
              ))}
            {status !== 'loading' && rows.length === 0 && (
              <tr>
                <td colSpan={columnCount}>
                  {status === 'error' ? (
                    <ErrorState title="資料載入失敗" description="檢查網路後再試一次。" onRetry={onRetry} />
                  ) : query ? (
                    <EmptyState
                      title={`找不到「${query}」`}
                      action={
                        <button type="button" className="underline" onClick={() => table.setGlobalFilter('')}>
                          清除搜尋
                        </button>
                      }
                    />
                  ) : (
                    <EmptyState {...empty} />
                  )}
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr
                key={row.id}
                aria-selected={bulkActions ? row.getIsSelected() : undefined}
                className="border-b transition-colors last:border-0 hover:bg-muted aria-selected:bg-accent"
              >
                {bulkActions && (
                  <td className="px-3">
                    <Checkbox
                      label={`選取 ${row.id}`}
                      checked={row.getIsSelected()}
                      onChange={row.getToggleSelectedHandler()}
                    />
                  </td>
                )}
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={cn(
                      'h-11 px-3',
                      wrapColumns.includes(cell.column.id) ? 'break-token min-w-60 py-2' : 'whitespace-nowrap',
                      isNumeric(cell.column.id) && 'text-right tabular-nums',
                    )}
                  >
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.getPageCount() > 1 && (
        <nav aria-label={`${caption}分頁`} className="flex items-center justify-between gap-3 text-sm">
          <p className="tabular-nums text-muted-foreground" aria-live="polite">
            第 {pageIndex * pageSize + 1}–{Math.min((pageIndex + 1) * pageSize, total)} 筆，共 {total} 筆
          </p>
          <div className="flex gap-2">
            <PageButton onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              上一頁
            </PageButton>
            <PageButton onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              下一頁
            </PageButton>
          </div>
        </nav>
      )}
    </div>
  )
}

function PageButton(props: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className="h-10 rounded-control border bg-card px-3 transition-colors hover:bg-accent disabled:opacity-40"
      {...props}
    />
  )
}

function Checkbox({
  label,
  indeterminate = false,
  ...props
}: React.ComponentProps<'input'> & { label: string; indeterminate?: boolean }) {
  return (
    <input
      type="checkbox"
      aria-label={label}
      className="size-4 align-middle accent-primary"
      ref={(element) => {
        if (element) element.indeterminate = indeterminate && !props.checked
      }}
      {...props}
    />
  )
}
