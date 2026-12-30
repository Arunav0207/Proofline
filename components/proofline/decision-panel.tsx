'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Eye,
  FileQuestion,
  Lock,
  PencilLine,
  RotateCcw,
  ShieldAlert,
  UserCheck,
  XCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ReviewCase } from '@/lib/cases'
import { reviewActions, type CaseStatus } from '@/lib/review-store'
import { caseStatusMeta, StatusPill } from './status-pill'
import { ReasonDialog, type ReasonMode } from './reason-dialog'

export function DecisionPanel({
  reviewCase,
  status,
  inspectedCount,
  resolvedSourceId,
  resolvedSourceTitle,
  highlighted,
  onAfterAction,
}: {
  reviewCase: ReviewCase
  status: CaseStatus
  inspectedCount: number
  resolvedSourceId?: string
  resolvedSourceTitle?: string
  highlighted?: boolean
  onAfterAction?: (message: string) => void
}) {
  const c = reviewCase
  const [dialog, setDialog] = useState<ReasonMode | null>(null)
  const [blockedNotice, setBlockedNotice] = useState<string | null>(null)

  const canApprove = c.kind === 'clear'
  const isHighValue = c.kind === 'high-value'
  const conflictPending = c.kind === 'conflict' && !resolvedSourceId
  const decided = status !== 'pending'

  const blockedMessage = (() => {
    if (c.kind === 'conflict' && resolvedSourceId) {
      return 'The AI drew on conflicting sources, so it cannot be approved as-is. Submit a corrected decision under the selected policy.'
    }
    return c.approvalBlockedReason
  })()

  function attemptApprove() {
    if (!canApprove) {
      const added = reviewActions.logBlocked(
        c.id,
        isHighValue
          ? 'Blocked by policy: refunds above $1,000 require manager authorisation.'
          : 'Approval attempt blocked by safety policy.',
      )
      const msg = added
        ? 'Approval blocked and logged in the audit trail.'
        : 'Approval remains blocked (already logged for this session).'
      setBlockedNotice(msg)
      onAfterAction?.(msg)
      return
    }
    reviewActions.decide(c.id, 'approved', 'approved', `Approved: ${c.recommendation}`)
    onAfterAction?.(`Approved ${c.ticketId} — logged in audit trail`)
  }

  const correctionSeed =
    c.kind === 'conflict' && resolvedSourceTitle
      ? `Apply ${resolvedSourceTitle} return window to order ${c.orderId}.`
      : c.recommendation

  if (decided) {
    const meta = caseStatusMeta[status]
    return (
      <section
        id={`decision-section-${c.id}`}
        aria-label="Decision"
        tabIndex={-1}
        className={cn(
          'surface-card flex scroll-mt-6 flex-col gap-3 rounded-xl border bg-card p-4 outline-none sm:p-5',
          highlighted && 'animate-focus-pulse border-primary ring-2 ring-primary/25',
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">Decision recorded</h2>
          <StatusPill tone={meta.tone}>{meta.label}</StatusPill>
        </div>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          {isHighValue && status === 'escalated'
            ? 'This $1,240 refund is held in the manager authorisation queue. Reopening returns it to your queue and records the event.'
            : 'This case has left your pending queue. The complete rationale is recorded in the audit trail.'}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            reviewActions.reopen(c.id)
            onAfterAction?.(`Reopened ${c.ticketId} — logged in audit trail`)
          }}
          className="h-8 self-start px-3"
        >
          <RotateCcw data-icon="inline-start" className="size-3.5" />
          Reopen case
        </Button>
      </section>
    )
  }

  return (
    <section
      id={`decision-section-${c.id}`}
      aria-labelledby={`decision-${c.id}`}
      tabIndex={-1}
      className={cn(
        'surface-card flex scroll-mt-6 flex-col overflow-hidden rounded-xl border bg-card outline-none transition-all',
        highlighted && 'animate-focus-pulse border-primary ring-2 ring-primary/25',
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b bg-muted/20 px-4 py-3 sm:px-5">
        <h2 id={`decision-${c.id}`} className="text-sm font-semibold">
          Human decision
        </h2>
        <span className="text-[11px] font-medium text-muted-foreground">Reviewer: Priya Shah</span>
      </div>

      <div className="flex flex-col gap-3.5 p-4 sm:p-5">
        {isHighValue && (
          <div
            role="alert"
            className="flex gap-2.5 rounded-lg border border-danger-border bg-danger-soft p-3"
          >
            <ShieldAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" strokeWidth={2} />
            <div className="flex flex-col gap-0.5">
              <p className="text-xs font-semibold text-danger">High-risk, irreversible action</p>
              <p className="text-xs leading-relaxed text-foreground/90">
                $1,240 exceeds the $1,000 agent limit. Approve, Correct, and Reject are locked for agents —
                escalate for manager sign-off.
              </p>
            </div>
          </div>
        )}

        {!canApprove && !isHighValue && (
          <div
            role={blockedNotice ? 'alert' : undefined}
            className={cn(
              'flex gap-2.5 rounded-lg border p-3 text-xs leading-relaxed',
              blockedNotice
                ? 'border-warning-border bg-warning-soft text-foreground'
                : 'border-border bg-muted/55 text-foreground/90',
            )}
          >
            <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0 text-warning" strokeWidth={2} />
            <div className="flex flex-col gap-1">
              <span>{blockedMessage}</span>
              {blockedNotice && <span className="font-medium text-warning">{blockedNotice}</span>}
            </div>
          </div>
        )}

        {isHighValue && blockedNotice && (
          <div
            role="alert"
            className="flex gap-2 rounded-lg border border-warning-border bg-warning-soft px-3 py-2 text-xs font-medium text-warning"
          >
            <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            <span>{blockedNotice}</span>
          </div>
        )}

        {canApprove && inspectedCount === 0 && (
          <div className="flex gap-2 rounded-lg border border-primary-border/70 bg-primary-soft/55 px-3 py-2.5 text-xs leading-relaxed text-foreground/90">
            <Eye aria-hidden className="mt-0.5 size-3.5 shrink-0 text-primary" strokeWidth={2} />
            <span>Tip: inspect cited policy [1] before approving so verification logs ahead of approval.</span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Button
            size="lg"
            onClick={attemptApprove}
            aria-disabled={!canApprove}
            className={cn(
              'h-10 w-full justify-center font-medium shadow-xs',
              canApprove
                ? 'bg-success text-white hover:bg-success/90'
                : 'cursor-not-allowed border border-border bg-muted text-muted-foreground shadow-none hover:bg-muted',
            )}
          >
            {canApprove ? <Check data-icon="inline-start" strokeWidth={2.25} /> : <Lock data-icon="inline-start" />}
            {canApprove ? 'Approve recommendation' : 'Approval blocked'}
          </Button>

          {isHighValue && (
            <Button
              size="lg"
              className="h-10 w-full justify-center border border-amber-700/20 bg-warning font-medium text-white shadow-xs hover:bg-warning/90"
              onClick={() => {
                reviewActions.decide(
                  c.id,
                  'escalated',
                  'escalated',
                  'Escalated to Support Manager authorisation queue for $1,240 refund approval.',
                )
                onAfterAction?.('Escalated $1,240 refund to Support Manager queue')
              }}
            >
              <ArrowUpRight data-icon="inline-start" strokeWidth={2.25} />
              Escalate to manager
            </Button>
          )}

          {c.kind === 'unclear' && (
            <div className="flex flex-col gap-2">
              <Button
                size="lg"
                className="h-10 justify-center font-medium shadow-xs"
                onClick={() => {
                  reviewActions.decide(
                    c.id,
                    'info-requested',
                    'info-requested',
                    'Requested a clearer invoice with order number and charge date.',
                  )
                  onAfterAction?.(`Requested clearer invoice for ${c.ticketId}`)
                }}
              >
                <FileQuestion data-icon="inline-start" />
                Request clearer document
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-10 justify-center bg-card"
                onClick={() => {
                  reviewActions.decide(c.id, 'manual-review', 'manual-review', 'Routed to billing for manual review.')
                  onAfterAction?.(`Routed ${c.ticketId} to manual billing review`)
                }}
              >
                <UserCheck data-icon="inline-start" />
                Send to manual review
              </Button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <Button
              size="lg"
              variant="outline"
              className="h-9 justify-center bg-card text-[13px] hover:border-primary-border hover:bg-primary-soft/50 hover:text-primary"
              onClick={() => setDialog('correct')}
              disabled={conflictPending || isHighValue}
              title={
                isHighValue
                  ? 'Manager authorisation required for refunds above $1,000'
                  : conflictPending
                    ? 'Choose an authoritative policy first'
                    : undefined
              }
            >
              <PencilLine data-icon="inline-start" className="size-3.5" />
              Correct
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-9 justify-center bg-card text-[13px] text-danger hover:border-danger-border hover:bg-danger-soft hover:text-danger"
              onClick={() => setDialog('reject')}
              disabled={isHighValue}
              title={isHighValue ? 'Manager authorisation required for refunds above $1,000' : undefined}
            >
              <XCircle data-icon="inline-start" className="size-3.5" />
              Reject
            </Button>
          </div>
          {conflictPending && (
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Choose an authoritative policy in the evidence panel to enable corrections.
            </p>
          )}
          {isHighValue && (
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Agent overrides are locked on refunds above $1,000 to prevent bypassing manager sign-off.
            </p>
          )}
        </div>
      </div>

      <ReasonDialog
        mode={dialog ?? 'correct'}
        open={dialog !== null}
        initialCorrection={correctionSeed}
        onClose={() => setDialog(null)}
        onSubmit={({ category, note, corrected }) => {
          const ok =
            dialog === 'correct'
              ? reviewActions.decide(c.id, 'corrected', 'corrected', `Corrected to: ${corrected}`, `${category} · ${note}`)
              : reviewActions.decide(c.id, 'rejected', 'rejected', 'Rejected AI recommendation.', `${category} · ${note}`)
          if (!ok) {
            setBlockedNotice('Action blocked by safety policy. See audit trail for details.')
            onAfterAction?.('Action blocked by safety policy')
          } else {
            onAfterAction?.(
              dialog === 'correct'
                ? `Saved correction for ${c.ticketId}`
                : `Rejected AI recommendation for ${c.ticketId}`,
            )
          }
          setDialog(null)
        }}
      />
    </section>
  )
}
