'use client'

import { AlertTriangle, CheckCircle2, Eye, FileText, GitCompareArrows } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatDate, type ReviewCase } from '@/lib/cases'
import { reviewActions } from '@/lib/review-store'
import { StatusPill, verificationMeta } from './status-pill'

export function EvidencePanel({
  reviewCase,
  inspected,
  resolvedSourceId,
  locked,
}: {
  reviewCase: ReviewCase
  inspected: string[]
  resolvedSourceId?: string
  locked: boolean
}) {
  const c = reviewCase
  const isConflict = c.kind === 'conflict'

  return (
    <section aria-labelledby={`evidence-${c.id}`} className="flex flex-col rounded-xl border bg-card shadow-xs">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <FileText aria-hidden className="size-4 text-muted-foreground" />
          <h2 id={`evidence-${c.id}`} className="text-sm font-semibold">
            Evidence
          </h2>
          <span className="text-xs text-muted-foreground">
            {c.evidence.length} {c.evidence.length === 1 ? 'source' : 'sources'}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">
          {inspected.length}/{c.evidence.length} inspected
        </span>
      </div>

      {isConflict && (
        <div className="flex gap-3 border-b bg-warning-soft px-4 py-3 sm:px-5" role="alert">
          <GitCompareArrows aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
          <p className="text-sm leading-relaxed">
            <span className="font-semibold">Sources disagree.</span> These documents give a 45-day and a
            30-day return window. Mark the authoritative source to continue.
          </p>
        </div>
      )}

      {c.missingInfo && (
        <div className="flex flex-col gap-2 border-b bg-danger-soft px-4 py-3 sm:px-5" role="alert">
          <p className="flex items-center gap-2 text-sm font-semibold text-danger">
            <AlertTriangle aria-hidden className="size-4" />
            Missing information
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {c.missingInfo.map((m) => (
              <li key={m} className="rounded-md bg-card px-2 py-1 text-xs ring-1 ring-danger/20">
                {m}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className={cn('grid gap-3 p-4 sm:p-5', isConflict && 'md:grid-cols-2')}>
        {c.evidence.map((src) => {
          const meta = verificationMeta[src.status]
          const seen = inspected.includes(src.id)
          const authoritative = resolvedSourceId === src.id
          return (
            <li
              key={src.id}
              className={cn(
                'flex flex-col gap-3 rounded-lg border p-4 transition-colors',
                authoritative && 'border-success bg-success-soft/50',
                isConflict && resolvedSourceId && !authoritative && 'opacity-60',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-sm font-semibold">{src.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {src.section}
                    {src.version ? ` · ${src.version}` : ''}
                  </span>
                </div>
                <StatusPill tone={authoritative ? 'success' : meta.tone}>
                  {authoritative ? 'Authoritative' : meta.label}
                </StatusPill>
              </div>

              <blockquote
                className={cn(
                  'border-l-2 pl-3 text-sm leading-relaxed',
                  src.status === 'missing' ? 'border-danger font-mono text-muted-foreground' : 'border-primary/40',
                )}
              >
                {src.excerpt}
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  Updated <time dateTime={src.updatedAt}>{formatDate(src.updatedAt)}</time>
                </span>
                <div className="flex items-center gap-2">
                  {seen ? (
                    <span className="flex items-center gap-1 text-xs font-medium text-success">
                      <CheckCircle2 aria-hidden className="size-3.5" />
                      Inspected
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => reviewActions.inspectEvidence(c.id, src.id, src.title)}
                    >
                      <Eye data-icon="inline-start" />
                      Mark inspected
                    </Button>
                  )}
                  {isConflict && !locked && !authoritative && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => reviewActions.resolveConflict(c.id, src.id, src.title)}
                    >
                      Use this policy
                    </Button>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
