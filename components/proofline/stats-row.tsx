import { CheckCircle2, Clock, PencilLine, ShieldAlert } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { QueueStats } from '@/lib/trust'

export function StatsRow({ stats }: { stats: QueueStats }) {
  const items = [
    {
      label: 'Pending review',
      value: stats.pending,
      hint: `of ${stats.total} demo cases`,
      icon: Clock,
      iconWrap: 'bg-primary-soft text-primary ring-primary-border/60',
    },
    {
      label: 'Reviewed',
      value: stats.reviewed,
      hint: 'Decided this session',
      icon: CheckCircle2,
      iconWrap: 'bg-success-soft text-success ring-success-border/60',
    },
    {
      label: 'Corrections',
      value: stats.corrections,
      hint: 'Active overrides',
      icon: PencilLine,
      iconWrap: 'bg-warning-soft text-warning ring-warning-border/70',
    },
    {
      label: 'Escalated',
      value: stats.escalated,
      hint:
        stats.blockedAttempts === 1
          ? '1 blocked attempt'
          : `${stats.blockedAttempts} blocked attempts`,
      icon: ShieldAlert,
      iconWrap: 'bg-danger-soft text-danger ring-danger-border/60',
    },
  ]

  return (
    <section aria-label="Demo queue summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="surface-card flex items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3.5"
        >
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-xs font-medium text-muted-foreground">{item.label}</span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold leading-none tabular-nums tracking-tight text-foreground">
                {item.value.toLocaleString('en-US')}
              </span>
              <span className="hidden truncate text-[11px] text-muted-foreground sm:inline">
                {item.hint}
              </span>
            </div>
            <span className="truncate text-[11px] text-muted-foreground sm:hidden">{item.hint}</span>
          </div>
          <span
            aria-hidden
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset',
              item.iconWrap,
            )}
          >
            <item.icon className="size-4" strokeWidth={1.85} />
          </span>
        </div>
      ))}
    </section>
  )
}
