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
  Sparkles,
  UserCheck,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { CASES } from '@/lib/cases'
import type { AuditEntry, AuditType } from '@/lib/review-store'

const META: Record<AuditType, { label: string; icon: LucideIcon; className: string }> = {
  generated: { label: 'Recommendation generated', icon: Sparkles, className: 'bg-primary-soft text-primary' },
  'evidence-inspected': { label: 'Evidence inspected', icon: Eye, className: 'bg-muted text-muted-foreground' },
  approved: { label: 'Human approval', icon: Check, className: 'bg-success-soft text-success' },
  corrected: { label: 'Human correction', icon: PencilLine, className: 'bg-primary-soft text-primary' },
  rejected: { label: 'Rejection', icon: XCircle, className: 'bg-danger-soft text-danger' },
  escalated: { label: 'Escalation', icon: ArrowUpRight, className: 'bg-warning-soft text-warning' },
  'info-requested': { label: 'Information requested', icon: FileQuestion, className: 'bg-warning-soft text-warning' },
  'manual-review': { label: 'Sent to manual review', icon: UserCheck, className: 'bg-muted text-muted-foreground' },
  'conflict-resolved': { label: 'Conflict resolved', icon: GitCompareArrows, className: 'bg-success-soft text-success' },
  'approval-blocked': { label: 'Approval blocked', icon: Lock, className: 'bg-danger-soft text-danger' },
}

const timeFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export function AuditLog({ entries, activeCaseId }: { entries: AuditEntry[]; activeCaseId: string }) {
  const [scope, setScope] = useState<'case' | 'all'>('case')
  const visible = entries
    .filter((e) => scope === 'all' || e.caseId === activeCaseId)
    .slice()
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))

  return (
    <section aria-labelledby="audit-title" className="flex flex-col rounded-xl border bg-card shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
        <div className="flex items-baseline gap-2">
          <h2 id="audit-title" className="text-sm font-semibold">
            Audit trail
          </h2>
          <span className="text-xs text-muted-foreground">Newest first · stored locally</span>
        </div>
        <div role="radiogroup" aria-label="Audit scope" className="flex rounded-md bg-muted p-0.5">
          {(['case', 'all'] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={scope === s}
              onClick={() => setScope(s)}
              className={cn(
                'rounded px-2.5 py-1 text-xs font-medium transition-colors',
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
          <li className="px-5 py-8 text-center text-sm text-muted-foreground">No activity yet.</li>
        )}
        {visible.map((e, i) => {
          const meta = META[e.type]
          const caseIndex = CASES.findIndex((c) => c.id === e.caseId)
          return (
            <li key={e.id} className="flex gap-3 px-4 py-3 sm:px-5">
              <div className="flex flex-col items-center">
                <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full', meta.className)}>
                  <meta.icon aria-hidden className="size-3.5" />
                </span>
                {i < visible.length - 1 && <span aria-hidden className="mt-1 w-px flex-1 bg-border" />}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1 pb-1">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                  <span className="text-sm font-medium">
                    {meta.label}
                    {scope === 'all' && caseIndex >= 0 && (
                      <span className="ml-1.5 font-mono text-xs font-normal text-muted-foreground">
                        Case {String.fromCharCode(65 + caseIndex)}
                      </span>
                    )}
                  </span>
                  <time
                    dateTime={e.timestamp}
                    suppressHydrationWarning
                    className="font-mono text-xs tabular-nums text-muted-foreground"
                  >
                    {timeFmt.format(new Date(e.timestamp))}
                  </time>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{e.detail}</p>
                {e.reason && (
                  <p className="rounded-md bg-muted px-2.5 py-1.5 text-xs leading-relaxed">
                    <span className="font-medium">Reason:</span> {e.reason}
                  </p>
                )}
                <span className="text-xs text-muted-foreground">{e.actor}</span>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
