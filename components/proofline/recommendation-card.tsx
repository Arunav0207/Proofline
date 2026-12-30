import { DollarSign, Hash, ShieldAlert, ShieldCheck, ShieldQuestion, Sparkles, User } from 'lucide-react'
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

const riskDetails = {
  low: {
    label: 'Low risk',
    desc: 'Reversible step; single review',
    icon: ShieldCheck,
    box: 'border-success-border/70 bg-success-soft/50 text-success',
  },
  medium: {
    label: 'Medium risk',
    desc: 'Needs clarification or conflict check',
    icon: ShieldQuestion,
    box: 'border-warning-border/80 bg-warning-soft/60 text-warning',
  },
  high: {
    label: 'High risk · Irreversible',
    desc: 'Exceeds $1,000 agent limit',
    icon: ShieldAlert,
    box: 'border-danger-border/80 bg-danger-soft/60 text-danger',
  },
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
  const riskMeta = riskDetails[c.risk]
  const RiskIcon = riskMeta.icon

  const facts = [
    { label: 'Customer', value: c.customer, sub: `Since ${c.customerSince}`, icon: User },
    { label: 'Order', value: c.orderId, sub: c.channel, icon: Hash },
    {
      label: 'Purchase value',
      value: c.orderValue ? formatCurrency(c.orderValue) : 'Unknown',
      sub: c.orderValue >= 1000 ? 'Above $1,000 cap' : 'Within agent limit',
      icon: DollarSign,
    },
  ]

  const sourceIndexById = new Map(c.evidence.map((src, index) => [src.id, index + 1]))

  return (
    <section
      aria-labelledby={`rec-${c.id}`}
      className="surface-card flex flex-col overflow-hidden rounded-xl border bg-card"
    >
      <div className="grid grid-cols-1 divide-y border-b bg-muted/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {facts.map((f) => (
          <div key={f.label} className="flex min-w-0 items-center gap-3 px-4 py-3 sm:px-5">
            <span
              aria-hidden
              className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card text-muted-foreground"
            >
              <f.icon className="size-3.5" strokeWidth={1.75} />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="text-[11px] font-medium text-muted-foreground">{f.label}</span>
              <span className="truncate text-[13.5px] font-semibold text-foreground">{f.value}</span>
              <span className="truncate text-[11px] text-muted-foreground">{f.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Customer message · {c.problem}
          </span>
          <blockquote className="rounded-lg border border-border/80 bg-muted/45 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-foreground">
            {`"${c.customerMessage}"`}
          </blockquote>
        </div>

        <div className="hero-rec-surface flex flex-col gap-4 rounded-xl border border-primary-border/80 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
              <Sparkles aria-hidden className="size-3.5" strokeWidth={2} />
              AI recommendation · Demo output
            </span>
            <StatusPill tone={riskTone[c.risk]}>{riskMeta.label}</StatusPill>
          </div>

          <h2
            id={`rec-${c.id}`}
            className="text-[17px] font-semibold leading-snug tracking-tight text-foreground text-pretty"
          >
            {c.recommendation}
          </h2>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-lg border bg-card/90 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">Model confidence (demo)</span>
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  {c.confidence}%
                </span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={c.confidence}
                aria-label="Model confidence"
              >
                <div
                  className={cn('h-full rounded-full transition-all duration-300', barTone[tone])}
                  style={{ width: `${c.confidence}%` }}
                />
              </div>
              <span className="text-[11px] text-muted-foreground">
                {c.confidence >= 85
                  ? 'High certainty — still subject to risk rules.'
                  : c.confidence >= 60
                    ? 'Moderate certainty — verify evidence.'
                    : 'Low certainty — human verification required.'}
              </span>
            </div>

            <div className={cn('flex items-start gap-2.5 rounded-lg border p-3', riskMeta.box)}>
              <RiskIcon aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold">Action risk · {riskMeta.label}</span>
                <span className="text-[11px] leading-relaxed text-foreground/80">{riskMeta.desc}</span>
                <span className="text-[11px] font-medium text-foreground/90">{c.humanRequirement}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-foreground">Reasoning &amp; inline citations</h3>
            <span className="text-[11px] text-muted-foreground">Select a badge to jump to its excerpt</span>
          </div>
          <ul className="flex flex-col gap-2">
            {c.reasoning.map((point, idx) => (
              <li
                key={point.text}
                className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-[13.5px] leading-relaxed"
              >
                <span
                  aria-hidden
                  className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-[10px] font-semibold text-muted-foreground"
                >
                  {idx + 1}
                </span>
                <span className="flex-1 text-pretty text-foreground">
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
                            className="inline-flex h-5 cursor-pointer items-center rounded-md border border-primary-border bg-primary-soft px-1.5 font-mono text-[11px] font-semibold leading-none text-primary transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            [{num}]
                          </button>
                        )
                      })}
                    </span>
                  )}
                  {point.sourceIds.length === 0 && point.contextLabel && (
                    <span className="ml-1.5 inline-flex items-center rounded-md border border-border bg-card px-1.5 py-0.5 align-middle text-[10px] font-medium text-muted-foreground">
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
