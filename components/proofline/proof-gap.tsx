'use client'

import { AlertTriangle, CheckCircle2, GitBranch, LockKeyhole, ShieldCheck, Unlink } from 'lucide-react'
import type { ReviewCase } from '@/lib/cases'
import { cn } from '@/lib/utils'

export function ProofGap({
  reviewCase,
  inspected,
  conflictResolved,
  onCiteSource,
}: {
  reviewCase: ReviewCase
  inspected: string[]
  conflictResolved: boolean
  onCiteSource: (sourceId: string) => void
}) {
  const c = reviewCase
  const known = c.reasoning.filter((item) => item.sourceIds.length > 0 && item.sourceIds.every((id) => c.evidence.some((e) => e.id === id && e.status === 'verified')))
  const unsupported = c.reasoning.filter((item) => item.sourceIds.length === 0)
  const missing = c.missingInfo ?? []
  const conflicts = c.evidence.filter((e) => e.status === 'conflict')
  const gapCount = missing.length + unsupported.length + (conflictResolved ? 0 : conflicts.length)
  const blocked = c.kind !== 'clear'
  const items = [
    { label: 'What we know', icon: CheckCircle2, tone: 'border-success-border bg-success-soft/40 text-success', lines: known.map((x) => x.text), empty: 'No verified evidence is attached yet.' },
    { label: 'What we cannot prove', icon: Unlink, tone: 'border-warning-border bg-warning-soft/40 text-warning', lines: [...missing.map((x) => `Missing: ${x}`), ...unsupported.map((x) => `Unverified: ${x.text}`)], empty: 'No missing facts identified in this scenario.' },
    { label: 'What conflicts', icon: GitBranch, tone: 'border-danger-border bg-danger-soft/40 text-danger', lines: conflicts.map((x) => `${x.title} · ${x.version ?? 'version not supplied'}`), empty: 'No conflicting sources detected.' },
    { label: 'Human judgement', icon: LockKeyhole, tone: 'border-primary-border bg-primary-soft/40 text-primary', lines: [c.humanRequirement, ...(blocked ? [c.approvalBlockedReason ?? 'Human review required.'] : [])], empty: 'No additional human gate is required.' },
  ]
  return (
    <section aria-labelledby="proof-gap-title" className="surface-card overflow-hidden rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary-soft text-primary"><ShieldCheck className="size-4" /></span>
          <div>
            <h2 id="proof-gap-title" className="text-sm font-semibold">The Proof Gap</h2>
            <p className="text-[11px] text-muted-foreground">See what AI knows. See what it cannot prove.</p>
          </div>
        </div>
        <span className={cn('rounded-full border px-2.5 py-1 text-[11px] font-semibold', gapCount || blocked ? 'border-warning-border bg-warning-soft text-warning' : 'border-success-border bg-success-soft text-success')}>
          {gapCount || blocked ? `${gapCount + (blocked && gapCount === 0 ? 1 : 0)} review signal(s)` : 'No proof gap detected'}
        </span>
      </div>
      <div className="grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
        {items.map(({ label, icon: Icon, tone, lines, empty }) => (
          <div key={label} className="min-w-0 bg-card p-3.5 sm:p-4">
            <div className={cn('mb-2 inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold', tone)}><Icon className="size-3.5" />{label}</div>
            {lines.length ? <ul className="space-y-2">{lines.map((line, i) => <li key={i} className="text-xs leading-relaxed text-foreground/85">{line}</li>)}</ul> : <p className="text-xs leading-relaxed text-muted-foreground">{empty}</p>}
            {label === 'What we know' && known.flatMap((x) => x.sourceIds).filter((id, i, all) => all.indexOf(id) === i).map((id) => {
              const source = c.evidence.find((e) => e.id === id)
              return source ? <button key={id} type="button" onClick={() => onCiteSource(id)} className="mt-2 block text-left text-[11px] font-semibold text-primary underline-offset-2 hover:underline">Inspect {source.title} {inspected.includes(id) ? '· inspected' : '→'}</button> : null
            })}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t bg-muted/20 px-4 py-3 sm:px-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Evidence trail</span>
        {['Recommendation', 'Supporting evidence', 'Proof gap', 'Human action', 'Decision receipt'].map((step, i) => <span key={step} className="inline-flex items-center gap-2 text-[11px]"><span className={cn('flex size-5 items-center justify-center rounded-full font-mono text-[10px]', i < 2 ? 'bg-primary-soft text-primary' : i === 2 && (gapCount || blocked) ? 'bg-warning-soft text-warning' : 'bg-muted text-muted-foreground')}>{i + 1}</span><span className="text-foreground/80">{step}</span>{i < 4 && <span aria-hidden className="text-muted-foreground">→</span>}</span>)}
      </div>
      <div className="flex items-start gap-2 border-t px-4 py-2.5 sm:px-5">
        <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warning" />
        <p className="text-[11px] leading-relaxed text-muted-foreground">{blocked ? 'A confident recommendation is not the same as a proven decision. Resolve the evidence gap before taking a consequential action.' : 'Evidence is available for review. Inspect the cited source before recording the human decision.'}</p>
      </div>
    </section>
  )
}
