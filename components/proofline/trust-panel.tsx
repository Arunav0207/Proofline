import type { ReviewCase } from '@/lib/cases'
import { confidenceTone, riskTone, StatusPill, type Tone } from './status-pill'

export function TrustPanel({ reviewCase, conflictResolved }: { reviewCase: ReviewCase; conflictResolved: boolean }) {
  const c = reviewCase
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
    { label: 'Confidence', value: `${c.confidence}%`, tone: confidenceTone(c.confidence) },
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

  return (
    <section aria-labelledby={`trust-${c.id}`} className="flex flex-col rounded-xl border bg-card shadow-xs">
      <h2 id={`trust-${c.id}`} className="border-b px-4 py-3 text-sm font-semibold sm:px-5">
        Trust &amp; safety
      </h2>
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
