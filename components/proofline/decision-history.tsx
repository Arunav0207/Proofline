'use client'

import { useMemo, useState } from 'react'
import { ChevronDown, Download, RotateCcw, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CASES, formatUtcDateTime, getCaseLabel } from '@/lib/cases'
import { sortAuditNewestFirst, type AuditEntry, type AuditType } from '@/lib/review-store'
import { AUDIT_META } from './audit-log'

const DECISION_TYPES = new Set<AuditType>([
  'approved',
  'corrected',
  'rejected',
  'escalated',
  'info-requested',
  'manual-review',
])

const ACTION_FILTERS: { value: 'all' | 'decisions' | AuditType; label: string }[] = [
  { value: 'all', label: 'All events' },
  { value: 'decisions', label: 'Decisions only' },
  { value: 'approved', label: 'Approved' },
  { value: 'corrected', label: 'Corrected' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'escalated', label: 'Escalated' },
  { value: 'conflict-resolved', label: 'Conflict resolved' },
  { value: 'evidence-inspected', label: 'Evidence inspected' },
  { value: 'approval-blocked', label: 'Approval blocked' },
  { value: 'reopened', label: 'Reopened' },
  { value: 'info-requested', label: 'Info requested' },
  { value: 'manual-review', label: 'Manual review' },
  { value: 'generated', label: 'Generated' },
]

function escapeCsvCell(value: string) {
  const safe = value.replaceAll('"', '""')
  return `"${safe}"`
}

function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export function DecisionHistory({
  entries,
  onOpenCase,
  onAfterAction,
}: {
  entries: AuditEntry[]
  onOpenCase: (caseId: string) => void
  onAfterAction?: (message: string) => void
}) {
  const [query, setQuery] = useState('')
  const [caseFilter, setCaseFilter] = useState<string>('all')
  const [actionFilter, setActionFilter] = useState<'all' | 'decisions' | AuditType>('all')

  const caseById = useMemo(() => new Map(CASES.map((c) => [c.id, c])), [])

  const summary = useMemo(
    () => ({
      total: entries.length,
      decisions: entries.filter((e) => DECISION_TYPES.has(e.type)).length,
      inspections: entries.filter((e) => e.type === 'evidence-inspected').length,
      blocked: entries.filter((e) => e.type === 'approval-blocked').length,
    }),
    [entries],
  )

  const hasFilters = query.trim() !== '' || caseFilter !== 'all' || actionFilter !== 'all'

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sortAuditNewestFirst(entries).filter((e) => {
      if (caseFilter !== 'all' && e.caseId !== caseFilter) return false
      if (actionFilter === 'decisions' && !DECISION_TYPES.has(e.type)) return false
      if (actionFilter !== 'all' && actionFilter !== 'decisions' && e.type !== actionFilter) return false
      if (!q) return true
      const c = caseById.get(e.caseId)
      const haystack = [
        getCaseLabel(e.caseId),
        c?.ticketId ?? '',
        c?.customer ?? '',
        AUDIT_META[e.type].label,
        e.actor,
        e.detail,
        e.reason ?? '',
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [entries, query, caseFilter, actionFilter, caseById])

  function clearFilters() {
    setQuery('')
    setCaseFilter('all')
    setActionFilter('all')
  }

  function handleExportJson() {
    const payload = filtered.map((e) => ({
      id: e.id,
      case: getCaseLabel(e.caseId),
      ticketId: caseById.get(e.caseId)?.ticketId ?? '',
      action: AUDIT_META[e.type].label,
      type: e.type,
      actor: e.actor,
      timestamp: e.timestamp,
      detail: e.detail,
      reason: e.reason ?? '',
    }))
    downloadFile('proofline-decision-history.json', JSON.stringify(payload, null, 2), 'application/json')
    onAfterAction?.(`Exported ${filtered.length} events to JSON`)
  }

  function handleExportCsv() {
    const header = ['Case', 'Ticket ID', 'Action', 'Actor', 'Timestamp (UTC)', 'Detail', 'Reason']
    const rows = filtered.map((e) => [
      getCaseLabel(e.caseId),
      caseById.get(e.caseId)?.ticketId ?? '',
      AUDIT_META[e.type].label,
      e.actor,
      formatUtcDateTime(e.timestamp),
      e.detail,
      e.reason ?? '',
    ])
    const csv = [header, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n')
    downloadFile('proofline-decision-history.csv', csv, 'text/csv;charset=utf-8')
    onAfterAction?.(`Exported ${filtered.length} events to CSV`)
  }

  return (
    <section
      aria-labelledby="history-title"
      className="surface-card flex flex-col overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/20 px-4 py-3.5 sm:px-5">
        <div className="flex flex-col gap-1">
          <h2 id="history-title" className="text-sm font-semibold">
            Complete audit ledger
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
            <span>
              Showing <span className="font-mono font-semibold text-foreground">{filtered.length}</span> of{' '}
              <span className="font-mono font-semibold text-foreground">{summary.total}</span> events
            </span>
            <span aria-hidden>·</span>
            <span>
              {summary.decisions} {summary.decisions === 1 ? 'decision' : 'decisions'}
            </span>
            <span aria-hidden>·</span>
            <span>
              {summary.inspections} {summary.inspections === 1 ? 'inspection' : 'inspections'}
            </span>
            <span aria-hidden>·</span>
            <span>{summary.blocked} blocked</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-8 bg-card px-3" onClick={handleExportCsv} disabled={filtered.length === 0}>
            <Download data-icon="inline-start" className="size-3.5" />
            Export CSV
          </Button>
          <Button size="sm" variant="outline" className="h-8 bg-card px-3" onClick={handleExportJson} disabled={filtered.length === 0}>
            <Download data-icon="inline-start" className="size-3.5" />
            Export JSON
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 border-b bg-card px-4 py-3 sm:grid-cols-[minmax(0,1fr)_185px_190px] sm:px-5">
        <label className="relative block">
          <span className="sr-only">Search history</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case, ticket, actor, or reason..."
            className="h-9 w-full rounded-lg border border-input bg-muted/25 pl-9 pr-3 text-[13px] outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/40"
          />
        </label>

        <div className="relative">
          <select
            aria-label="Filter by case"
            value={caseFilter}
            onChange={(e) => setCaseFilter(e.target.value)}
            className="h-9 w-full appearance-none rounded-lg border border-input bg-muted/25 pl-3 pr-8 text-[13px] outline-none transition-colors focus-visible:border-ring focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            <option value="all">All cases</option>
            {CASES.map((c, idx) => (
              <option key={c.id} value={c.id}>
                Case {String.fromCharCode(65 + idx)} · {c.ticketId}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        <div className="relative">
          <select
            aria-label="Filter by action"
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value as 'all' | 'decisions' | AuditType)}
            className="h-9 w-full appearance-none rounded-lg border border-input bg-muted/25 pl-3 pr-8 text-[13px] outline-none transition-colors focus-visible:border-ring focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            {ACTION_FILTERS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
          <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Search className="size-4" />
          </span>
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold text-foreground">No matching audit events</p>
            <p className="text-xs text-muted-foreground">
              Try adjusting your search query or clearing the active filters.
            </p>
          </div>
          {hasFilters && (
            <Button size="sm" variant="outline" onClick={clearFilters}>
              <RotateCcw data-icon="inline-start" className="size-3.5" />
              Clear filters
            </Button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b bg-muted/30 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5 sm:px-5">Case</th>
                <th className="px-3 py-2.5">Action</th>
                <th className="px-3 py-2.5">Actor</th>
                <th className="px-3 py-2.5">Timestamp</th>
                <th className="px-4 py-2.5 sm:px-5">Detail &amp; reason</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((e) => {
                const meta = AUDIT_META[e.type]
                const c = caseById.get(e.caseId)
                return (
                  <tr key={e.id} className="align-top transition-colors hover:bg-muted/25">
                    <td className="whitespace-nowrap px-4 py-3 sm:px-5">
                      <button
                        type="button"
                        onClick={() => onOpenCase(e.caseId)}
                        className="flex flex-col items-start rounded text-left hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="font-mono text-xs font-semibold text-primary">
                          {getCaseLabel(e.caseId)}
                        </span>
                        {c && <span className="text-[11px] text-muted-foreground">{c.ticketId}</span>}
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={cn(
                            'flex size-6 shrink-0 items-center justify-center rounded-full',
                            meta.className,
                          )}
                        >
                          <meta.icon aria-hidden className="size-3.5" strokeWidth={2} />
                        </span>
                        <span className="text-xs font-medium text-foreground">{meta.label}</span>
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-xs text-muted-foreground">{e.actor}</td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-muted-foreground">
                      <time dateTime={e.timestamp}>{formatUtcDateTime(e.timestamp)}</time>
                    </td>
                    <td className="px-4 py-3 sm:px-5">
                      <p className="text-xs leading-relaxed text-foreground text-pretty">{e.detail}</p>
                      {e.reason && (
                        <p className="mt-1.5 rounded-md border border-border/70 bg-muted/45 px-2.5 py-1 text-[11px] leading-relaxed text-muted-foreground">
                          <span className="font-semibold text-foreground">Reason:</span> {e.reason}
                        </p>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
