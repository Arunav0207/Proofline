'use client'

import { useMemo, useState } from 'react'
import { Download, Search } from 'lucide-react'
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
}: {
  entries: AuditEntry[]
  onOpenCase: (caseId: string) => void
}) {
  const [query, setQuery] = useState('')
  const [caseFilter, setCaseFilter] = useState<string>('all')
  const [actionFilter, setActionFilter] = useState<'all' | 'decisions' | AuditType>('all')

  const caseById = useMemo(() => new Map(CASES.map((c) => [c.id, c])), [])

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
  }

  return (
    <section aria-labelledby="history-title" className="flex flex-col rounded-xl border bg-card shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-5">
        <div className="flex flex-col gap-0.5">
          <h2 id="history-title" className="text-sm font-semibold">
            Decision History
          </h2>
          <p className="text-xs text-muted-foreground">
            Showing {filtered.length} of {entries.length} audit events · stored locally in this browser
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={handleExportCsv} disabled={filtered.length === 0}>
            <Download data-icon="inline-start" />
            Export CSV
          </Button>
          <Button size="sm" variant="outline" onClick={handleExportJson} disabled={filtered.length === 0}>
            <Download data-icon="inline-start" />
            Export JSON
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 border-b bg-muted/30 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_180px_190px] sm:px-5">
        <label className="relative block">
          <span className="sr-only">Search history</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case, ticket, actor, or reason..."
            className="h-9 w-full rounded-lg border border-input bg-card pl-8.5 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </label>

        <select
          aria-label="Filter by case"
          value={caseFilter}
          onChange={(e) => setCaseFilter(e.target.value)}
          className="h-9 rounded-lg border border-input bg-card px-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="all">All cases</option>
          {CASES.map((c, idx) => (
            <option key={c.id} value={c.id}>
              Case {String.fromCharCode(65 + idx)} · {c.ticketId}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by action"
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value as 'all' | 'decisions' | AuditType)}
          className="h-9 rounded-lg border border-input bg-card px-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {ACTION_FILTERS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="px-5 py-12 text-center text-sm text-muted-foreground">
          No audit events match your current filters.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b bg-muted/20 text-xs font-medium text-muted-foreground">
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
                  <tr key={e.id} className="align-top transition-colors hover:bg-muted/20">
                    <td className="whitespace-nowrap px-4 py-3 sm:px-5">
                      <button
                        type="button"
                        onClick={() => onOpenCase(e.caseId)}
                        className="flex flex-col items-start text-left hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                      >
                        <span className="font-mono text-xs font-semibold text-primary">
                          {getCaseLabel(e.caseId)}
                        </span>
                        {c && <span className="text-xs text-muted-foreground">{c.ticketId}</span>}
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
                          <meta.icon aria-hidden className="size-3.5" />
                        </span>
                        <span className="text-xs font-medium">{meta.label}</span>
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-xs text-muted-foreground">{e.actor}</td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-xs tabular-nums text-muted-foreground">
                      <time dateTime={e.timestamp}>{formatUtcDateTime(e.timestamp)}</time>
                    </td>
                    <td className="px-4 py-3 sm:px-5">
                      <p className="text-xs leading-relaxed text-foreground text-pretty">{e.detail}</p>
                      {e.reason && (
                        <p className="mt-1 rounded bg-muted px-2 py-1 text-xs leading-relaxed text-muted-foreground">
                          <span className="font-medium text-foreground">Reason:</span> {e.reason}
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
