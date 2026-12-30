import { CheckCircle2, Clock, PencilLine, ShieldAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface DashboardStats {
  pending: number
  reviewed: number
  corrections: number
  blocked: number
}

export function StatsRow({ stats }: { stats: DashboardStats }) {
  const items = [
    { label: 'Pending review', value: stats.pending, hint: 'In your queue', icon: Clock, tone: 'text-primary' },
    { label: 'Decisions reviewed', value: stats.reviewed, hint: 'Last 30 days', icon: CheckCircle2, tone: 'text-success' },
    { label: 'Corrections made', value: stats.corrections, hint: 'Feeds model quality', icon: PencilLine, tone: 'text-warning' },
    { label: 'High-risk actions blocked', value: stats.blocked, hint: 'Held for a human', icon: ShieldAlert, tone: 'text-danger' },
  ]

  return (
    <section aria-label="Review summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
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
