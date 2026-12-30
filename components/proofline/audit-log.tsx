'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Eye,
  FileQuestion,
  GitCompareArrows,
  Lock,
  PencilLine,
  RotateCcw,
  Sparkles,
  UserCheck,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatUtcDateTime, getCaseLabel } from '@/lib/cases'
import { sortAuditNewestFirst, type AuditEntry, type AuditType } from '@/lib/review-store'

export const AUDIT_META: Record<AuditType, { label: string; icon: LucideIcon; className: string }> = {
  generated: { label: 'Recommendation generated', icon: Sparkles, className: 'bg-primary-soft text-primary ring-1 ring-inset ring-primary-border/60' },
  'evidence-inspected': { label: 'Evidence inspected', icon: Eye, className: 'bg-muted text-muted-foreground ring-1 ring-inset ring-border' },
  approved: { label: 'Human approval', icon: Check, className: 'bg-success-soft text-success ring-1 ring-inset ring-success-border/70' },
  corrected: { label: 'Human correction', icon: PencilLine, className: 'bg-primary-soft text-primary ring-1 ring-inset ring-primary-border/60' },
  rejected: { label: 'Rejection', icon: XCircle, className: 'bg-danger-soft text-danger ring-1 ring-inset ring-danger-border/70' },
  escalated: { label: 'Escalation', icon: ArrowUpRight, className: 'bg-warning-soft text-warning ring-1 ring-inset ring-warning-border/80' },
  'info-requested': { label: 'Information requested', icon: FileQuestion, className: 'bg-warning-soft text-warning ring-1 ring-inset ring-warning-border/80' },
  'manual-review': { label: 'Sent to manual review', icon: UserCheck, className: 'bg-muted text-muted-foreground ring-1 ring-inset ring-border' },
  'conflict-resolved': { label: 'Conflict resolved', icon: GitCompareArrows, className: 'bg-success-soft text-success ring-1 ring-inset ring-success-border/70' },
  'approval-blocked': { label: 'Approval blocked', icon: Lock, className: 'bg-danger-soft text-danger ring-1 ring-inset ring-danger-border/70' },
  reopened: { label: 'Case reopened', icon: RotateCcw, className: 'bg-muted text-foreground ring-1 ring-inset ring-border' },
}

export function AuditLog({ entries, activeCaseId }: { entries: AuditEntry[]; activeCaseId: string }) {
  const [scope, setScope] = useState<'case' | 'all'>('case')
  const visible = sortAuditNewestFirst(entries).filter((e) => scope === 'all' || e.caseId === activeCaseId)

  return (
    <section
      aria-labelledby="audit-title"
      className="surface-card flex flex-col overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/20 px-4 py-3 sm:px-5">
        <div className="flex flex-col">
          <h2 id="audit-title" className="text-sm font-semibold">
            Audit trail
          </h2>
          <span className="text-[11px] text-muted-foreground">Newest first · stored locally</span>
        </div>
        <div role="radiogroup" aria-label="Audit scope" className="flex rounded-lg border bg-muted/60 p-0.5">
          {(['case', 'all'] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={scope === s}
              onClick={() => setScope(s)}
              className={cn(
                'rounded-md px-2.5 py-1 text-[11px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                scope === s ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {s === 'case' ? 'This case' : 'All cases'}
            </button>
          ))}
        </div>
      </div>

      <ol className="flex flex-col" aria-live="polite">
        {visible.length === 0 && (
          <li className="px-5 py-8 text-center text-xs text-muted-foreground">No activity recorded yet.</li>
        )}
        {visible.map((e, i) => {
          const meta = AUDIT_META[e.type]
          return (
            <li key={e.id} className="flex gap-3 px-4 py-3 sm:px-5">
              <div className="flex flex-col items-center">
                <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full', meta.className)}>
                  <meta.icon aria-hidden className="size-3.5" strokeWidth={2} />
                </span>
                {i < visible.length - 1 && <span aria-hidden className="mt-1 w-px flex-1 bg-border" />}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1 pb-0.5">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                  <span className="text-[13px] font-medium text-foreground">
                    {meta.label}
                    {scope === 'all' && (
                      <span className="ml-1.5 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                        {getCaseLabel(e.caseId)}
                      </span>
                    )}
                  </span>
                  <time dateTime={e.timestamp} className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {formatUtcDateTime(e.timestamp)}
                  </time>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground text-pretty">{e.detail}</p>
                {e.reason && (
                  <p className="rounded-md border border-border/70 bg-muted/45 px-2.5 py-1.5 text-[11px] leading-relaxed text-foreground">
                    <span className="font-semibold">Reason:</span> {e.reason}
                  </p>
                )}
                <span className="text-[11px] text-muted-foreground/90">{e.actor}</span>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
