import { CASES } from '@/lib/cases'
import type { ReviewState } from '@/lib/review-store'

export interface QueueStats {
  total: number
  pending: number
  reviewed: number
  corrections: number
  escalated: number
  blockedAttempts: number
}

export interface DemoTrustBreakdown {
  score: number
  label: 'Needs review' | 'In progress' | 'Verified'
  inspectedCount: number
  totalSources: number
  evidencePoints: number
  decidedCount: number
  totalCases: number
  reviewPoints: number
  conflictResolved: boolean
  conflictPoints: number
  highValueEscalated: boolean
  escalationPoints: number
  approvals: number
  corrections: number
  rejections: number
  escalations: number
  blockedAttempts: number
}

export function computeQueueStats(state: ReviewState): QueueStats {
  const statusValues = CASES.map((c) => state.statuses[c.id] ?? 'pending')
  const blockedAttempts = state.audit.filter((e) => e.type === 'approval-blocked').length

  return {
    total: CASES.length,
    pending: statusValues.filter((s) => s === 'pending').length,
    reviewed: statusValues.filter((s) => s !== 'pending').length,
    corrections: statusValues.filter((s) => s === 'corrected').length,
    escalated: statusValues.filter((s) => s === 'escalated').length,
    blockedAttempts,
  }
}

export function computeDemoTrust(state: ReviewState): DemoTrustBreakdown {
  const totalSources = CASES.reduce((sum, c) => sum + c.evidence.length, 0)
  const inspectedCount = CASES.reduce((sum, c) => sum + (state.inspected[c.id]?.length ?? 0), 0)
  const evidencePoints = totalSources > 0 ? Math.round((inspectedCount / totalSources) * 40) : 0

  const statusValues = CASES.map((c) => state.statuses[c.id] ?? 'pending')
  const decidedCount = statusValues.filter((s) => s !== 'pending').length
  const reviewPoints = Math.round((decidedCount / CASES.length) * 30)

  const conflictCase = CASES.find((c) => c.kind === 'conflict')
  const conflictResolved = Boolean(conflictCase && state.resolvedSource[conflictCase.id])
  const conflictPoints = conflictResolved ? 15 : 0

  const highValueCase = CASES.find((c) => c.kind === 'high-value')
  const highValueEscalated = Boolean(highValueCase && state.statuses[highValueCase.id] === 'escalated')
  const escalationPoints = highValueEscalated ? 15 : 0

  const score = Math.min(100, evidencePoints + reviewPoints + conflictPoints + escalationPoints)
  const label = score >= 80 ? 'Verified' : score >= 40 ? 'In progress' : 'Needs review'

  return {
    score,
    label,
    inspectedCount,
    totalSources,
    evidencePoints,
    decidedCount,
    totalCases: CASES.length,
    reviewPoints,
    conflictResolved,
    conflictPoints,
    highValueEscalated,
    escalationPoints,
    approvals: statusValues.filter((s) => s === 'approved').length,
    corrections: statusValues.filter((s) => s === 'corrected').length,
    rejections: statusValues.filter((s) => s === 'rejected').length,
    escalations: statusValues.filter((s) => s === 'escalated').length,
    blockedAttempts: state.audit.filter((e) => e.type === 'approval-blocked').length,
  }
}
