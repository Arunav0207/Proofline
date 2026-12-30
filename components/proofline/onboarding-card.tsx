'use client'

import { ArrowRight, CheckCircle2, Compass, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ReviewState } from '@/lib/review-store'
import { CASES } from '@/lib/cases'

export function OnboardingCard({
  state,
  onJumpToTarget,
  onDismiss,
}: {
  state: ReviewState
  onJumpToTarget: (caseId: string, targetElementId?: string, highlightSourceId?: string) => void
  onDismiss: () => void
}) {
  const inspectedAny = Object.values(state.inspected).some((list) => list.length > 0)
  const conflictResolved = Boolean(state.resolvedSource['case-c'])
  const decidedAny = CASES.some((c) => (state.statuses[c.id] ?? 'pending') !== 'pending')
  const escalatedHighValue = state.statuses['case-d'] === 'escalated'

  const steps = [
    {
      id: 'inspect',
      title: 'Inspect cited policy',
      hint: 'Jump to Case A evidence & verify [1]',
      done: inspectedAny,
      cta: 'Inspect [1]',
      caseId: 'case-a',
      targetId: 'evidence-ev-a1',
      highlightSourceId: 'ev-a1',
    },
    {
      id: 'decide',
      title: 'Record human decision',
      hint: 'Approve Case A or request info on Case B',
      done: decidedAny,
      cta: 'Review Case A',
      caseId: 'case-a',
      targetId: 'decision-section-case-a',
      highlightSourceId: undefined,
    },
    {
      id: 'safeguard',
      title: 'Test safety safeguard',
      hint: conflictResolved
        ? 'Escalate the $1,240 refund in Case D'
        : 'Resolve policy conflict in Case C',
      done: conflictResolved || escalatedHighValue,
      cta: conflictResolved ? 'Open Case D' : 'Open Case C',
      caseId: conflictResolved ? 'case-d' : 'case-c',
      targetId: conflictResolved ? 'panel-case-d' : 'panel-case-c',
      highlightSourceId: undefined,
    },
  ]

  const completed = steps.filter((s) => s.done).length
  const pct = Math.round((completed / steps.length) * 100)

  return (
    <section
      aria-labelledby="onboarding-title"
      className="surface-card flex flex-col gap-3 rounded-xl border border-primary-border/80 bg-gradient-to-r from-primary-soft/85 via-card to-card px-4 py-3.5 sm:px-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs"
          >
            <Compass className="size-3.5" strokeWidth={2} />
          </span>
          <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <h2 id="onboarding-title" className="text-[13px] font-semibold text-foreground">
              First review in under 2 minutes
            </h2>
            <span className="rounded-full bg-card px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-primary ring-1 ring-inset ring-primary-border">
              {completed}/{steps.length} done
            </span>
            <span className="hidden text-xs text-muted-foreground xl:inline">
              No setup required · 4 realistic support cases
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss quick guide"
          className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-4" strokeWidth={1.75} />
        </button>
      </div>

      <div className="h-1 overflow-hidden rounded-full bg-primary-soft" aria-hidden>
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ol className="grid grid-cols-1 gap-2 md:grid-cols-3">
        {steps.map((step, idx) => (
          <li
            key={step.id}
            className={cn(
              'flex items-center justify-between gap-2.5 rounded-lg border px-3 py-2 transition-colors',
              step.done
                ? 'border-success-border bg-success-soft/50'
                : 'border-border/80 bg-card hover:border-primary-border',
            )}
          >
            <div className="flex min-w-0 items-center gap-2">
              {step.done ? (
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-success" strokeWidth={2} />
              ) : (
                <span
                  aria-hidden
                  className="flex size-4 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary-soft font-mono text-[10px] font-semibold text-primary"
                >
                  {idx + 1}
                </span>
              )}
              <div className="flex min-w-0 flex-col">
                <span className={cn('truncate text-xs font-semibold', step.done ? 'text-success' : 'text-foreground')}>
                  {step.title}
                </span>
                <span className="truncate text-[11px] text-muted-foreground">{step.hint}</span>
              </div>
            </div>
            {!step.done && (
              <Button
                size="xs"
                variant="outline"
                onClick={() => onJumpToTarget(step.caseId, step.targetId, step.highlightSourceId)}
                className="shrink-0 bg-card text-primary hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
              >
                {step.cta}
                <ArrowRight data-icon="inline-end" className="size-3" />
              </Button>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
