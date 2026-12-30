import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatCurrency, type ReviewCase } from '@/lib/cases'
import { confidenceTone, riskTone, StatusPill } from './status-pill'

const barTone = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  primary: 'bg-primary',
  neutral: 'bg-muted-foreground',
}

export function RecommendationCard({
  reviewCase,
  onCiteSource,
}: {
  reviewCase: ReviewCase
  onCiteSource: (sourceId: string) => void
}) {
  const c = reviewCase
  const tone = confidenceTone(c.confidence)
  const facts = [
    { label: 'Customer', value: c.customer, sub: `Since ${c.customerSince}` },
    { label: 'Order', value: c.orderId, sub: c.channel },
    { label: 'Value', value: c.orderValue ? formatCurrency(c.orderValue) : 'Unknown', sub: 'Purchase value' },
  ]

  const sourceIndexById = new Map(c.evidence.map((src, index) => [src.id, index + 1]))

  return (
    <section aria-labelledby={`rec-${c.id}`} className="flex flex-col rounded-xl border bg-card shadow-xs">
      <div className="grid grid-cols-3 divide-x border-b">
        {facts.map((f) => (
          <div key={f.label} className="flex min-w-0 flex-col gap-0.5 p-4">
            <span className="text-xs text-muted-foreground">{f.label}</span>
            <span className="truncate text-sm font-semibold">{f.value}</span>
            <span className="truncate text-xs text-muted-foreground">{f.sub}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">Issue · {c.problem}</span>
          <blockquote className="rounded-lg bg-muted px-3.5 py-3 text-sm leading-relaxed text-foreground">
            {`"${c.customerMessage}"`}
          </blockquote>
        </div>

        <div className="flex flex-col gap-3 rounded-lg border border-primary/20 bg-primary-soft/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles aria-hidden className="size-3.5" />
              AI recommendation
            </span>
            <StatusPill tone={riskTone[c.risk]}>
              {c.risk === 'high' ? 'High risk' : c.risk === 'medium' ? 'Medium risk' : 'Low risk'}
            </StatusPill>
          </div>
          <h2 id={`rec-${c.id}`} className="text-base font-semibold leading-snug text-pretty">
            {c.recommendation}
          </h2>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Model confidence (demo)</span>
              <span className="font-mono font-semibold tabular-nums">{c.confidence}%</span>
            </div>
            <div
              className="h-1.5 overflow-hidden rounded-full bg-card"
              role="meter"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={c.confidence}
              aria-label="Model confidence"
            >
              <div className={cn('h-full rounded-full', barTone[tone])} style={{ width: `${c.confidence}%` }} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-medium text-muted-foreground">Why the AI suggested this</h3>
            <span className="text-[11px] text-muted-foreground">Click a citation number to jump to its source</span>
          </div>
          <ul className="flex flex-col gap-2">
            {c.reasoning.map((point) => (
              <li key={point.text} className="flex gap-2.5 text-sm leading-relaxed">
                <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />
                <span className="flex-1 text-pretty">
                  {point.text}
                  {point.sourceIds.length > 0 && (
                    <span className="ml-1.5 inline-flex flex-wrap items-center gap-1 align-middle">
                      {point.sourceIds.map((srcId) => {
                        const num = sourceIndexById.get(srcId)
                        const src = c.evidence.find((e) => e.id === srcId)
                        if (!num || !src) return null
                        return (
                          <button
                            key={srcId}
                            type="button"
                            onClick={() => onCiteSource(srcId)}
                            title={`Jump to [${num}] ${src.title} (${src.section})`}
                            aria-label={`Jump to evidence source ${num}: ${src.title}`}
                            className="inline-flex h-5 items-center rounded border border-primary/30 bg-primary-soft px-1.5 font-mono text-[11px] font-semibold leading-none text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            [{num}]
                          </button>
                        )
                      })}
                    </span>
                  )}
                  {point.sourceIds.length === 0 && point.contextLabel && (
                    <span className="ml-1.5 inline-flex items-center rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground align-middle">
                      {point.contextLabel}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
