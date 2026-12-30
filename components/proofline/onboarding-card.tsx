'use client'

import { ArrowRight, CheckCircle2, Circle, Compass, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ReviewState } from '@/lib/review-store'
import { CASES } from '@/lib/cases'

export function OnboardingCard({
  state,
  onSelectCase,
  onDismiss,
}: {
  state: ReviewState
  onSelectCase: (caseId: string) => void
  onDismiss: () => void
}) {
  const inspectedAny = Object.values(state.inspected).some((list) => list.length > 0)
  const conflictResolved = Boolean(state.resolvedSource['case-c'])
  const decidedAny = CASES.some((c) => (state.statuses[c.id] ?? 'pending') !== 'pending')
  const escalatedHighValue = state.statuses['case-d'] === 'escalated'

  const steps = [
    {
      id: 'inspect',
      title: 'Verify cited evidence',
      detail: 'Open Case A, click [1] on a reasoning bullet, and mark the policy inspected.',
      done: inspectedAny,
      cta: 'Go to Case A',
      caseId: 'case-a',
    },
    {
      id: 'decide',
      title: 'Record a human decision',
      detail: 'Approve Case A or request info on Case B to watch the audit trail and score update.',
      done: decidedAny,
      cta: 'Open Case A',
      caseId: 'case-a',
    },
    {
      id: 'safeguard',
      title: 'Test a safety safeguard',
      detail: 'Resolve conflicting policies in Case C or escalate the $1,240 refund in Case D.',
      done: conflictResolved || escalatedHighValue,
      cta: conflictResolved ? 'Open Case D' : 'Open Case C',
      caseId: conflictResolved ? 'case-d' : 'case-c',
    },
  ]

  const completed = steps.filter((s) => s.done).length
  const nextStep = steps.find((s) => !s.done) ?? steps[0]

  return (
    <section
      aria-labelledby="onboarding-title"
      className="flex flex-col gap-4 rounded-xl border border-primary/25 bg-primary-soft/50 p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
          >
            <Compass className="size-4" />
          </span>
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="onboarding-title" className="text-sm font-semibold">
                First review in under 2 minutes
              </h2>
              <span className="rounded-full bg-card px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-primary ring-1 ring-primary/20">
                {completed}/{steps.length} complete
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Walk through how PROOFLINE verifies evidence, surfaces conflicts, and blocks risky AI actions.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss quick guide"
          className="rounded-md p-1 text-muted-foreground hover:bg-card hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>

      <ol className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {steps.map((step, idx) => (
          <li
            key={step.id}
            className={cn(
              'flex flex-col justify-between gap-2.5 rounded-lg border bg-card p-3 transition-colors',
              step.done && 'border-success/40 bg-success-soft/40',
            )}
          >
            <div className="flex items-start gap-2">
              {step.done ? (
                <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
              ) : (
                <Circle aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              )}
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold">
                  {idx + 1}. {step.title}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">{step.detail}</span>
              </div>
            </div>
            {!step.done && (
              <Button
                size="xs"
                variant="outline"
                onClick={() => onSelectCase(step.caseId)}
                className="self-start"
              >
                {step.cta}
                <ArrowRight data-icon="inline-end" />
              </Button>
            )}
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-primary/15 pt-3">
        <span className="text-xs text-muted-foreground">
          {completed === steps.length
            ? 'All quickstart steps completed. Explore Decision History to inspect the full audit log.'
            : 'No setup required · works immediately with 4 realistic demo cases.'}
        </span>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={onDismiss}>
            {completed === steps.length ? 'Close guide' : 'Skip for now'}
          </Button>
          {completed < steps.length && (
            <Button size="sm" onClick={() => onSelectCase(nextStep.caseId)}>
              {nextStep.cta}
              <ArrowRight data-icon="inline-end" />
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
