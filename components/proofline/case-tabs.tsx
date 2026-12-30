'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import type { ReviewCase } from '@/lib/cases'
import type { CaseStatus } from '@/lib/review-store'
import { caseStatusMeta, confidenceTone, riskTone } from './status-pill'

const dot: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  primary: 'bg-primary',
  neutral: 'bg-muted-foreground',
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
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-4"
    >
      {cases.map((c, i) => {
        const active = c.id === activeId
        const status = statuses[c.id] ?? 'pending'
        const decided = status !== 'pending'
        return (
          <button
            key={c.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={active}
            aria-controls={`panel-${c.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(c.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'flex min-w-56 flex-col gap-2 rounded-xl border bg-card p-3.5 text-left shadow-xs transition-all sm:min-w-0',
              active
                ? 'border-primary ring-2 ring-primary/15'
                : 'hover:border-input hover:shadow-sm',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Case {String.fromCharCode(65 + i)} · {c.ticketId}
              </span>
              <span className={cn('size-2 rounded-full', dot[riskTone[c.risk]])} aria-hidden />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold">{c.label}</span>
              <span className="truncate text-xs text-muted-foreground">
                {c.customer} · {c.problem}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className={cn('size-1.5 rounded-full', dot[confidenceTone(c.confidence)])} aria-hidden />
                <span className="font-mono tabular-nums text-foreground">{c.confidence}%</span> confidence
              </span>
              <span
                className={cn(
                  'font-medium',
                  decided ? 'text-foreground' : 'text-primary',
                )}
              >
                {caseStatusMeta[status].label}
              </span>
            </div>
          </button>
        )
      })}
    </div>
  )
}
