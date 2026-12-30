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
}: {
  reviewCase: ReviewCase
  status: CaseStatus
  inspectedCount: number
  resolvedSourceId?: string
  resolvedSourceTitle?: string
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
      setBlockedNotice(
        added
          ? 'Approval blocked and recorded in the audit trail.'
          : 'Approval remains blocked (already recorded for this review session).',
      )
      return
    }
    reviewActions.decide(c.id, 'approved', 'approved', `Approved: ${c.recommendation}`)
  }

  const correctionSeed =
    c.kind === 'conflict' && resolvedSourceTitle
      ? `Apply ${resolvedSourceTitle} return window to order ${c.orderId}.`
      : c.recommendation

  if (decided) {
    const meta = caseStatusMeta[status]
    return (
      <section aria-label="Decision" className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">Decision recorded</h2>
          <StatusPill tone={meta.tone}>{meta.label}</StatusPill>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {isHighValue && status === 'escalated'
            ? 'This refund is held in the manager authorisation queue. Reopening returns it to your queue and logs the action.'
            : 'This case has left your queue. The full rationale is in the audit trail below.'}
        </p>
        <Button variant="outline" onClick={() => reviewActions.reopen(c.id)} className="self-start">
          <RotateCcw data-icon="inline-start" />
          Reopen case
        </Button>
      </section>
    )
  }

  return (
    <section aria-labelledby={`decision-${c.id}`} className="flex flex-col rounded-xl border bg-card shadow-xs">
      <div className="flex items-center justify-between gap-2 border-b px-4 py-3 sm:px-5">
        <h2 id={`decision-${c.id}`} className="text-sm font-semibold">
          Human decision
        </h2>
        <span className="text-xs text-muted-foreground">Reviewer: Priya Shah</span>
      </div>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        {isHighValue && (
          <div role="alert" className="flex gap-3 rounded-lg border border-danger/30 bg-danger-soft p-3.5">
            <ShieldAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-danger" />
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold text-danger">High-risk, irreversible action</p>
              <p className="text-sm leading-relaxed">
                $1,240 refund exceeds the $1,000 agent limit. Agents cannot approve, correct, or reject this
                case — escalate for manager authorisation.
              </p>
            </div>
          </div>
        )}

        {!canApprove && !isHighValue && (
          <div
            role={blockedNotice ? 'alert' : undefined}
            className={cn(
              'flex gap-2.5 rounded-lg border p-3 text-sm leading-relaxed',
              blockedNotice ? 'border-warning/40 bg-warning-soft' : 'bg-muted',
            )}
          >
            <Lock aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
            <div className="flex flex-col gap-1">
              <span>{blockedMessage}</span>
              {blockedNotice && <span className="text-xs font-medium text-warning">{blockedNotice}</span>}
            </div>
          </div>
        )}

        {isHighValue && blockedNotice && (
          <div
            role="alert"
            className="flex gap-2.5 rounded-lg border border-warning/40 bg-warning-soft p-3 text-xs font-medium text-warning"
          >
            <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            <span>{blockedNotice}</span>
          </div>
        )}

        {canApprove && inspectedCount === 0 && (
          <div className="flex gap-2.5 rounded-lg border border-primary/20 bg-primary-soft/50 p-3 text-xs leading-relaxed text-foreground">
            <Eye aria-hidden className="mt-0.5 size-3.5 shrink-0 text-primary" />
            <span>
              Tip: review and mark cited policy evidence below before approving so verification is logged
              ahead of your decision.
            </span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Button
            size="lg"
            onClick={attemptApprove}
            aria-disabled={!canApprove}
            className={cn(
              'h-10 w-full justify-center',
              !canApprove && 'cursor-not-allowed bg-muted text-muted-foreground hover:bg-muted',
            )}
          >
            {canApprove ? <Check data-icon="inline-start" /> : <Lock data-icon="inline-start" />}
            {canApprove ? 'Approve recommendation' : 'Approval blocked'}
          </Button>

          {isHighValue && (
            <Button
              size="lg"
              variant="outline"
              className="h-10 w-full justify-center border-warning/50 bg-warning-soft text-warning hover:bg-warning-soft/80 hover:text-warning"
              onClick={() =>
                reviewActions.decide(
                  c.id,
                  'escalated',
                  'escalated',
                  'Escalated to Support Manager authorisation queue for $1,240 refund approval.',
                )
              }
            >
              <ArrowUpRight data-icon="inline-start" />
              Escalate to manager
            </Button>
          )}

          {c.kind === 'unclear' && (
            <div className="grid grid-cols-1 gap-2">
              <Button
                size="lg"
                className="h-10 justify-center"
                onClick={() =>
                  reviewActions.decide(
                    c.id,
                    'info-requested',
                    'info-requested',
                    'Requested a clearer invoice with order number and charge date.',
                  )
                }
              >
                <FileQuestion data-icon="inline-start" />
                Request clearer document
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-10 justify-center"
                onClick={() =>
                  reviewActions.decide(c.id, 'manual-review', 'manual-review', 'Routed to billing for manual review.')
                }
              >
                <UserCheck data-icon="inline-start" />
                Manual review
              </Button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Button
              size="lg"
              variant="outline"
              className="h-10 justify-center"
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
              <PencilLine data-icon="inline-start" />
              Correct
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-10 justify-center text-danger hover:bg-danger-soft hover:text-danger"
              onClick={() => setDialog('reject')}
              disabled={isHighValue}
              title={isHighValue ? 'Manager authorisation required for refunds above $1,000' : undefined}
            >
              <XCircle data-icon="inline-start" />
              Reject
            </Button>
          </div>
          {conflictPending && (
            <p className="text-xs text-muted-foreground">
              Choose an authoritative policy in the evidence panel to enable corrections.
            </p>
          )}
          {isHighValue && (
            <p className="text-xs text-muted-foreground">
              Correct and Reject are locked for agents on high-value refunds to prevent bypassing manager sign-off.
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
          }
          setDialog(null)
        }}
      />
    </section>
  )
}
