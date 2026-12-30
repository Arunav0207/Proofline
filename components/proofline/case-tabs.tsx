'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import type { ReviewCase } from '@/lib/cases'
import type { CaseStatus } from '@/lib/review-store'
import { caseStatusMeta, confidenceTone, riskTone, StatusPill } from './status-pill'

const barBg: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  primary: 'bg-primary',
  neutral: 'bg-muted-foreground',
}

const riskShort = {
  low: 'Low risk',
  medium: 'Med risk',
  high: 'High risk',
}

export function CaseTabs({
  cases,
  activeId,
  statuses,
  onSelect,
}: {
  cases: ReviewCase[]
  activeId: string
  statuses: Record<string, CaseStatus>
  onSelect: (id: string) => void
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    let next: number | null = null
    if (e.key === 'ArrowRight') next = (index + 1) % cases.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + cases.length) % cases.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = cases.length - 1
    if (next === null) return
    e.preventDefault()
    refs.current[next]?.focus()
    onSelect(cases[next].id)
  }

  return (
    <div
      role="tablist"
      aria-label="Review cases"
      className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-4"
    >
      {cases.map((c, i) => {
        const active = c.id === activeId
        const status = statuses[c.id] ?? 'pending'
        const statusMeta = caseStatusMeta[status]
        const confTone = confidenceTone(c.confidence)

        return (
          <button
            key={c.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={active}
            aria-controls={`panel-${c.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(c.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'surface-card-interactive relative flex min-w-60 flex-col gap-2.5 overflow-hidden rounded-xl border bg-card p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-w-0',
              active
                ? 'border-primary bg-primary-soft/20 ring-1 ring-primary/25'
                : 'border-border hover:border-input',
            )}
          >
            {active && <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-primary" />}

            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Case {String.fromCharCode(65 + i)} · {c.ticketId}
              </span>
              <StatusPill tone={riskTone[c.risk]} dot={false} className="px-2 py-0 text-[10px]">
                {riskShort[c.risk]}
              </StatusPill>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-[13.5px] font-semibold tracking-tight text-foreground">
                {c.label}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {c.customer} · {c.problem}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 pt-0.5">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono font-medium tabular-nums text-foreground">
                  {c.confidence}% <span className="font-sans font-normal text-muted-foreground">conf.</span>
                </span>
                <span
                  className={cn(
                    'font-medium',
                    status === 'pending'
                      ? 'text-primary'
                      : statusMeta.tone === 'success'
                        ? 'text-success'
                        : statusMeta.tone === 'warning'
                          ? 'text-warning'
                          : statusMeta.tone === 'danger'
                            ? 'text-danger'
                            : 'text-muted-foreground',
                  )}
                >
                  {statusMeta.label}
                </span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div
                  className={cn('h-full rounded-full transition-all duration-300', barBg[confTone])}
                  style={{ width: `${c.confidence}%` }}
                />
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
