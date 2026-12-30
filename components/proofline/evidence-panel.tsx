'use client'

import { AlertTriangle, CheckCircle2, Eye, FileText, GitCompareArrows } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatDate, type ReviewCase } from '@/lib/cases'
import { reviewActions } from '@/lib/review-store'
import { StatusPill, verificationMeta } from './status-pill'

const accentBorder = {
  verified: 'border-l-success',
  unverified: 'border-l-muted-foreground',
  conflict: 'border-l-warning',
  missing: 'border-l-danger',
}

export function EvidencePanel({
  reviewCase,
  inspected,
  resolvedSourceId,
  highlightedSourceId,
  locked,
  onAfterAction,
}: {
  reviewCase: ReviewCase
  inspected: string[]
  resolvedSourceId?: string
  highlightedSourceId?: string | null
  locked: boolean
  onAfterAction?: (message: string) => void
}) {
  const c = reviewCase
  const isConflict = c.kind === 'conflict'

  return (
    <section
      aria-labelledby={`evidence-${c.id}`}
      className="surface-card flex flex-col overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex items-center justify-between gap-3 border-b bg-muted/20 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <FileText aria-hidden className="size-4 text-primary" strokeWidth={1.75} />
          <h2 id={`evidence-${c.id}`} className="text-sm font-semibold">
            Evidence &amp; source citations
          </h2>
          <span className="rounded-full bg-card px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground ring-1 ring-inset ring-border">
            {c.evidence.length} {c.evidence.length === 1 ? 'source' : 'sources'}
          </span>
        </div>
        <span
          className={cn(
            'text-xs font-medium',
            inspected.length === c.evidence.length ? 'text-success' : 'text-muted-foreground',
          )}
        >
          {inspected.length}/{c.evidence.length} inspected
        </span>
      </div>

      {isConflict && (
        <div
          className="flex gap-3 border-b border-warning-border/80 bg-warning-soft px-4 py-3 sm:px-5"
          role="alert"
        >
          <GitCompareArrows aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" strokeWidth={2} />
          <p className="text-[13px] leading-relaxed text-foreground">
            <span className="font-semibold">Policy conflict detected.</span> Help Center states{' '}
            <span className="font-semibold">45 days</span> while Internal SOP states{' '}
            <span className="font-semibold">30 days</span>. Choose the authoritative source below to unlock
            correction.
          </p>
        </div>
      )}

      {c.missingInfo && (
        <div
          className="flex flex-col gap-2 border-b border-danger-border/80 bg-danger-soft px-4 py-3 sm:px-5"
          role="alert"
        >
          <p className="flex items-center gap-2 text-[13px] font-semibold text-danger">
            <AlertTriangle aria-hidden className="size-4" strokeWidth={2} />
            Missing required information
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {c.missingInfo.map((m) => (
              <li
                key={m}
                className="rounded-md border border-danger-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className={cn('grid gap-3.5 p-4 sm:p-5', isConflict && 'md:grid-cols-2')}>
        {c.evidence.map((src, index) => {
          const meta = verificationMeta[src.status]
          const seen = inspected.includes(src.id)
          const authoritative = resolvedSourceId === src.id
          const highlighted = highlightedSourceId === src.id
          const citationNumber = index + 1

          return (
            <li
              key={src.id}
              id={`evidence-${src.id}`}
              tabIndex={-1}
              className={cn(
                'flex scroll-mt-6 flex-col gap-3 rounded-lg border border-l-[3px] bg-card p-4 transition-all outline-none',
                authoritative ? 'border-success border-l-success bg-success-soft/45' : accentBorder[src.status],
                highlighted && 'animate-focus-pulse border-primary border-l-primary bg-primary-soft/35 ring-2 ring-primary/30',
                isConflict && resolvedSourceId && !authoritative && !highlighted && 'opacity-60',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2.5">
                  <span
                    aria-label={`Citation ${citationNumber}`}
                    className={cn(
                      'mt-0.5 inline-flex h-5 shrink-0 items-center rounded-md border px-1.5 font-mono text-[11px] font-semibold leading-none',
                      highlighted
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-primary-border bg-primary-soft text-primary',
                    )}
                  >
                    [{citationNumber}]
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[13.5px] font-semibold text-foreground">{src.title}</span>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span>{src.section}</span>
                      {src.version && (
                        <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground">
                          {src.version}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <StatusPill tone={authoritative ? 'success' : meta.tone}>
                  {authoritative ? 'Authoritative' : meta.label}
                </StatusPill>
              </div>

              <blockquote
                className={cn(
                  'rounded-md border bg-muted/35 px-3 py-2.5 text-[13px] leading-relaxed',
                  src.status === 'missing'
                    ? 'border-danger-border/70 font-mono text-xs text-muted-foreground'
                    : 'border-border/60 text-foreground/90',
                )}
              >
                {src.excerpt}
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <span className="text-[11px] text-muted-foreground">
                  Updated <time dateTime={src.updatedAt}>{formatDate(src.updatedAt)}</time>
                </span>
                <div className="flex items-center gap-2">
                  {seen ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-[11px] font-medium text-success ring-1 ring-inset ring-success-border">
                      <CheckCircle2 aria-hidden className="size-3.5" strokeWidth={2} />
                      Inspected
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2.5 text-xs"
                      onClick={() => {
                        reviewActions.inspectEvidence(c.id, src.id, src.title)
                        onAfterAction?.(`Marked [${citationNumber}] ${src.title} as inspected`)
                      }}
                    >
                      <Eye data-icon="inline-start" className="size-3.5" />
                      Mark inspected
                    </Button>
                  )}
                  {isConflict && !locked && !authoritative && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 border-primary-border bg-primary-soft/50 px-2.5 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground"
                      onClick={() => {
                        reviewActions.resolveConflict(c.id, src.id, src.title)
                        onAfterAction?.(`Selected "${src.title}" as authoritative policy`)
                      }}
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
