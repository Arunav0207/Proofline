'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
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
  resolvedSourceId,
  resolvedSourceTitle,
}: {
  reviewCase: ReviewCase
  status: CaseStatus
  resolvedSourceId?: string
  resolvedSourceTitle?: string
}) {
  const c = reviewCase
  const [dialog, setDialog] = useState<ReasonMode | null>(null)
  const [blockedNotice, setBlockedNotice] = useState(false)

  const canApprove = c.kind === 'clear'
  const conflictPending = c.kind === 'conflict' && !resolvedSourceId
  const decided = status !== 'pending'

  const blockedMessage = (() => {
    if (c.kind === 'conflict' && resolvedSourceId)
      return 'The AI drew on conflicting sources, so it cannot be approved as-is. Submit a corrected decision under the selected policy.'
    return c.approvalBlockedReason
  })()

  function attemptApprove() {
    if (!canApprove) {
      setBlockedNotice(true)
      reviewActions.logBlocked(c.id, 'Approval attempt blocked by safety policy.')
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
          This case has left your queue. The full rationale is in the audit trail below.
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
        {c.kind === 'high-value' && (
          <div role="alert" className="flex gap-3 rounded-lg border border-danger/30 bg-danger-soft p-3.5">
            <ShieldAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-danger" />
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold text-danger">High-risk, irreversible action</p>
              <p className="text-sm leading-relaxed">
                $1,240 refund exceeds the $1,000 agent limit. Manager authorisation is required.
              </p>
            </div>
          </div>
        )}

        {!canApprove && (blockedNotice || c.kind !== 'clear') && (
          <div
            role={blockedNotice ? 'alert' : undefined}
            className={cn(
              'flex gap-2.5 rounded-lg border p-3 text-sm leading-relaxed',
              blockedNotice ? 'border-warning/40 bg-warning-soft' : 'bg-muted',
            )}
          >
            <Lock aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
            <span>{blockedMessage}</span>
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

          {c.kind === 'high-value' && (
            <Button
              size="lg"
              className="h-10 w-full justify-center"
              onClick={() =>
                reviewActions.decide(
                  c.id,
                  'escalated',
                  'escalated',
                  'Escalated to Daniel Okafor (Support Manager) for refund authorisation.',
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
              disabled={conflictPending}
            >
              <PencilLine data-icon="inline-start" />
              Correct
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-10 justify-center text-danger hover:bg-danger-soft hover:text-danger"
              onClick={() => setDialog('reject')}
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
        </div>
      </div>

      <ReasonDialog
        mode={dialog ?? 'correct'}
        open={dialog !== null}
        initialCorrection={correctionSeed}
        onClose={() => setDialog(null)}
        onSubmit={({ category, note, corrected }) => {
          if (dialog === 'correct') {
            reviewActions.decide(c.id, 'corrected', 'corrected', `Corrected to: ${corrected}`, `${category} · ${note}`)
          } else {
            reviewActions.decide(c.id, 'rejected', 'rejected', 'Rejected AI recommendation.', `${category} · ${note}`)
          }
          setDialog(null)
        }}
      />
    </section>
  )
}
