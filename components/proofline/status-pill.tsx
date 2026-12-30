import { cn } from '@/lib/utils'
import type { RiskLevel, VerificationStatus } from '@/lib/cases'
import type { CaseStatus } from '@/lib/review-store'

export type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger'

const toneClasses: Record<Tone, string> = {
  neutral: 'bg-muted text-muted-foreground ring-border',
  primary: 'bg-primary-soft text-primary ring-primary/20',
  success: 'bg-success-soft text-success ring-success/20',
  warning: 'bg-warning-soft text-warning ring-warning/25',
  danger: 'bg-danger-soft text-danger ring-danger/20',
}

const dotClasses: Record<Tone, string> = {
  neutral: 'bg-muted-foreground',
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
}

export function StatusPill({
  tone,
  children,
  dot = true,
  className,
}: {
  tone: Tone
  children: React.ReactNode
  dot?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        toneClasses[tone],
        className,
      )}
    >
      {dot && <span aria-hidden className={cn('size-1.5 rounded-full', dotClasses[tone])} />}
      {children}
    </span>
  )
}

export const riskTone: Record<RiskLevel, Tone> = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
}

export const verificationMeta: Record<VerificationStatus, { tone: Tone; label: string }> = {
  verified: { tone: 'success', label: 'Verified' },
  unverified: { tone: 'neutral', label: 'Unverified' },
  conflict: { tone: 'warning', label: 'Conflicting' },
  missing: { tone: 'danger', label: 'Unreadable' },
}

export const caseStatusMeta: Record<CaseStatus, { tone: Tone; label: string }> = {
  pending: { tone: 'primary', label: 'Awaiting review' },
  approved: { tone: 'success', label: 'Approved' },
  corrected: { tone: 'primary', label: 'Corrected' },
  rejected: { tone: 'danger', label: 'Rejected' },
  escalated: { tone: 'warning', label: 'Escalated to manager' },
  'info-requested': { tone: 'warning', label: 'Info requested' },
  'manual-review': { tone: 'neutral', label: 'In manual review' },
}

export function confidenceTone(confidence: number): Tone {
  if (confidence >= 85) return 'success'
  if (confidence >= 60) return 'warning'
  return 'danger'
}
