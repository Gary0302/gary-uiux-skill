'use client'

/**
 * 會更新的數字。底層：@number-flow/react（自動遵守 reduced motion）
 * 數值不會在畫面上變動時，用 Intl.NumberFormat 就好，不需要這個。
 */
import NumberFlow, { NumberFlowGroup, type Format } from '@number-flow/react'
import * as React from 'react'

type StatProps = {
  label: string
  value: number
  format?: Format
  /** 和什麼比、目標多少、資料到哪一天。沒有對照的數字沒有意義，所以必填 */
  context: string
  /** 變化率，0.12 = +12% */
  change?: number
  /** 變多是好事嗎？成本、流失率要傳 false */
  higherIsBetter?: boolean
}

export function Stat({ label, value, format, context, change, higherIsBetter = true }: StatProps) {
  const good = change === undefined || change === 0 ? undefined : change > 0 === higherIsBetter
  return (
    <NumberFlowGroup>
      <dl className="grid gap-1">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
          <NumberFlow value={value} locales="zh-TW" format={format} className="text-2xl font-semibold" />
          {change !== undefined && (
            <span className={good === undefined ? 'text-muted-foreground' : good ? 'text-success' : 'text-destructive'}>
              <NumberFlow
                value={change}
                locales="zh-TW"
                format={{ style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' }}
                className="text-sm font-medium"
              />
              <span className="sr-only">{good === undefined ? '持平' : good ? '，變好' : '，變差'}</span>
            </span>
          )}
        </dd>
        <dd className="text-sm text-muted-foreground">{context}</dd>
      </dl>
    </NumberFlowGroup>
  )
}
