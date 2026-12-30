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
      tone: 'text-primary',
    },
    {
      label: 'Reviewed',
      value: stats.reviewed,
      hint: 'Decided this session',
      icon: CheckCircle2,
      tone: 'text-success',
    },
    {
      label: 'Corrections',
      value: stats.corrections,
      hint: 'Active overrides in queue',
      icon: PencilLine,
      tone: 'text-warning',
    },
    {
      label: 'Escalated',
      value: stats.escalated,
      hint:
        stats.blockedAttempts === 1
          ? '1 blocked attempt logged'
          : `${stats.blockedAttempts} blocked attempts logged`,
      icon: ShieldAlert,
      tone: 'text-danger',
    },
  ]

  return (
    <section aria-label="Demo queue summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
            <item.icon aria-hidden className={cn('size-4 shrink-0', item.tone)} />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-2xl font-semibold tabular-nums tracking-tight">
              {item.value.toLocaleString('en-US')}
            </span>
            <span className="text-xs text-muted-foreground">{item.hint}</span>
          </div>
        </div>
      ))}
    </section>
  )
}
