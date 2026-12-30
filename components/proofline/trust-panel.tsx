import { ChevronDown, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ReviewCase } from '@/lib/cases'
import type { DemoTrustBreakdown } from '@/lib/trust'
import { confidenceTone, riskTone, StatusPill, type Tone } from './status-pill'

const barTone: Record<Tone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  primary: 'bg-primary',
  neutral: 'bg-muted-foreground',
}

export function TrustPanel({
  reviewCase,
  conflictResolved,
  demoTrust,
}: {
  reviewCase: ReviewCase
  conflictResolved: boolean
  demoTrust: DemoTrustBreakdown
}) {
  const c = reviewCase
  const scoreTone: Tone = demoTrust.score >= 80 ? 'success' : demoTrust.score >= 40 ? 'warning' : 'danger'

  const rows: { label: string; value: string; tone: Tone }[] = [
    {
      label: 'Evidence availability',
      value: c.evidenceAvailable ? 'Supporting policy found' : 'Insufficient',
      tone: c.evidenceAvailable ? 'success' : 'danger',
    },
    {
      label: 'Source conflicts',
      value: c.sourceConflict ? (conflictResolved ? 'Resolved by reviewer' : '2 sources disagree') : 'None detected',
      tone: c.sourceConflict ? (conflictResolved ? 'success' : 'warning') : 'success',
    },
    { label: 'Confidence (demo)', value: `${c.confidence}%`, tone: confidenceTone(c.confidence) },
    {
      label: 'Risk level',
      value: c.risk === 'high' ? 'High · irreversible' : c.risk === 'medium' ? 'Medium' : 'Low',
      tone: riskTone[c.risk],
    },
    {
      label: 'Human approval',
      value: c.humanRequirement,
      tone: c.kind === 'clear' ? 'primary' : c.kind === 'high-value' ? 'danger' : 'warning',
    },
  ]

  const breakdownRows = [
    {
      label: 'Evidence verified',
      detail: `${demoTrust.inspectedCount}/${demoTrust.totalSources} sources`,
      points: `${demoTrust.evidencePoints}/40`,
    },
    {
      label: 'Cases reviewed',
      detail: `${demoTrust.decidedCount}/${demoTrust.totalCases} decided`,
      points: `${demoTrust.reviewPoints}/30`,
    },
    {
      label: 'Policy conflict resolved',
      detail: demoTrust.conflictResolved ? 'Case C resolved' : 'Pending Case C',
      points: `${demoTrust.conflictPoints}/15`,
    },
    {
      label: 'High-value safeguard',
      detail: demoTrust.highValueEscalated ? 'Case D escalated' : 'Pending Case D',
      points: `${demoTrust.escalationPoints}/15`,
    },
  ]

  const decisionCounts = [
    { label: 'Approved', count: demoTrust.approvals },
    { label: 'Corrected', count: demoTrust.corrections },
    { label: 'Rejected', count: demoTrust.rejections },
    { label: 'Escalated', count: demoTrust.escalations },
    { label: 'Blocked', count: demoTrust.blockedAttempts },
  ]

  return (
    <section aria-labelledby={`trust-${c.id}`} className="flex flex-col rounded-xl border bg-card shadow-xs">
      <div className="flex items-center justify-between gap-2 border-b px-4 py-3 sm:px-5">
        <h2 id={`trust-${c.id}`} className="text-sm font-semibold">
          Trust &amp; safety
        </h2>
        <StatusPill tone="neutral" dot={false}>
          Demo indicator
        </StatusPill>
      </div>

      <div className="flex flex-col gap-3 border-b bg-muted/30 px-4 py-3.5 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-muted-foreground">Session review readiness</span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xl font-semibold tabular-nums tracking-tight">
                {demoTrust.score}
                <span className="text-xs font-normal text-muted-foreground">/100</span>
              </span>
              <StatusPill tone={scoreTone}>{demoTrust.label}</StatusPill>
            </div>
          </div>
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-muted"
          role="meter"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={demoTrust.score}
          aria-label="Session review readiness score"
        >
          <div
            className={cn('h-full rounded-full transition-all duration-300', barTone[scoreTone])}
            style={{ width: `${demoTrust.score}%` }}
          />
        </div>

        <div className="grid grid-cols-5 gap-1.5 text-center">
          {decisionCounts.map((item) => (
            <div key={item.label} className="rounded-md border bg-card px-1 py-1.5">
              <div className="font-mono text-xs font-semibold tabular-nums">{item.count}</div>
              <div className="truncate text-[10px] text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>

        <details className="group rounded-lg border bg-card text-xs">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 font-medium text-muted-foreground hover:text-foreground">
            <span>How this demo score is calculated</span>
            <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" />
          </summary>
          <div className="flex flex-col gap-2 border-t px-3 py-2.5">
            {breakdownRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">{row.label}</span>
                  <span className="text-[11px] text-muted-foreground">{row.detail}</span>
                </div>
                <span className="font-mono font-semibold tabular-nums text-foreground">{row.points}</span>
              </div>
            ))}
            <p className="border-t pt-2 text-[11px] leading-relaxed text-muted-foreground">
              Computed locally from your actions on the 4 seeded demo cases. Not live production model
              accuracy telemetry.
            </p>
          </div>
        </details>
      </div>

      <dl className="flex flex-col divide-y">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
            <dt className="text-sm text-muted-foreground">{r.label}</dt>
            <dd className="min-w-0">
              <StatusPill tone={r.tone} className="max-w-full">
                <span className="truncate">{r.value}</span>
              </StatusPill>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
