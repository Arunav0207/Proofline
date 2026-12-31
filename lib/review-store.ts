'use client'

import { useSyncExternalStore } from 'react'
import { CASES } from '@/lib/cases'

export type CaseStatus =
  | 'pending'
  | 'approved'
  | 'corrected'
  | 'rejected'
  | 'escalated'
  | 'info-requested'
  | 'manual-review'

export type AuditType =
  | 'generated'
  | 'evidence-inspected'
  | 'approved'
  | 'corrected'
  | 'rejected'
  | 'escalated'
  | 'info-requested'
  | 'manual-review'
  | 'conflict-resolved'
  | 'approval-blocked'
  | 'reopened'

export interface AuditEntry {
  id: string
  caseId: string
  type: AuditType
  actor: string
  detail: string
  reason?: string
  timestamp: string
}

export interface ReviewState {
  statuses: Record<string, CaseStatus>
  inspected: Record<string, string[]>
  resolvedSource: Record<string, string>
  audit: AuditEntry[]
  onboardingDismissed: boolean
}

const STORAGE_KEY = 'proofline:review-state:v1'
export const REVIEWER = 'Priya Shah (Support Lead)'
const AI_ACTOR = 'Proofline AI'

const VALID_CASE_IDS = new Set(CASES.map((c) => c.id))
const VALID_CASE_STATUSES = new Set<CaseStatus>([
  'pending',
  'approved',
  'corrected',
  'rejected',
  'escalated',
  'info-requested',
  'manual-review',
])
const VALID_AUDIT_TYPES = new Set<AuditType>([
  'generated',
  'evidence-inspected',
  'approved',
  'corrected',
  'rejected',
  'escalated',
  'info-requested',
  'manual-review',
  'conflict-resolved',
  'approval-blocked',
  'reopened',
])

const HIGH_VALUE_AGENT_BLOCKED = new Set<CaseStatus>(['approved', 'corrected', 'rejected'])

function seedState(): ReviewState {
  return {
    statuses: {
      'case-a': 'pending',
      'case-b': 'pending',
      'case-c': 'pending',
      'case-d': 'pending',
      'case-e': 'pending',
    },
    inspected: {},
    resolvedSource: {},
    onboardingDismissed: false,
    audit: [
      {
        id: 'seed-a',
        caseId: 'case-a',
        type: 'generated',
        actor: AI_ACTOR,
        detail: 'Recommended: request photo, then review refund (94% confidence).',
        timestamp: '2026-12-30T08:12:00.000Z',
      },
      {
        id: 'seed-b',
        caseId: 'case-b',
        type: 'generated',
        actor: AI_ACTOR,
        detail: 'Low confidence (41%). Invoice unreadable; 4 required fields missing.',
        timestamp: '2026-12-30T08:19:00.000Z',
      },
      {
        id: 'seed-c',
        caseId: 'case-c',
        type: 'generated',
        actor: AI_ACTOR,
        detail: 'Source conflict detected: 45-day vs 30-day return window (52% confidence).',
        timestamp: '2026-12-30T08:26:00.000Z',
      },
      {
        id: 'seed-e',
        caseId: 'case-e',
        type: 'generated',
        actor: AI_ACTOR,
        detail: 'Held for human review: day-12 damage report exists, but the applicable exception policy is unavailable.',
        timestamp: '2026-12-30T08:36:00.000Z',
      },
      {
        id: 'seed-d',
        caseId: 'case-d',
        type: 'generated',
        actor: AI_ACTOR,
        detail: 'Recommended escalation to authorised manager. $1,240 exceeds agent limit.',
        timestamp: '2026-12-30T08:31:00.000Z',
      },
    ],
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseState(raw: string | null): ReviewState {
  if (!raw) return seedState()

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return seedState()
  }

  if (!isPlainObject(parsed)) return seedState()

  const fallback = seedState()

  // Validate statuses for every known case ID
  const statuses: Record<string, CaseStatus> = { ...fallback.statuses }
  if (isPlainObject(parsed.statuses)) {
    for (const c of CASES) {
      const value = parsed.statuses[c.id]
      if (typeof value === 'string' && VALID_CASE_STATUSES.has(value as CaseStatus)) {
        statuses[c.id] = value as CaseStatus
      }
    }
  }

  // Validate inspected evidence source IDs per case
  const inspected: Record<string, string[]> = {}
  if (isPlainObject(parsed.inspected)) {
    for (const c of CASES) {
      const rawList = parsed.inspected[c.id]
      if (!Array.isArray(rawList)) continue
      const validIds = new Set(c.evidence.map((e) => e.id))
      const unique = Array.from(
        new Set(rawList.filter((item): item is string => typeof item === 'string' && validIds.has(item))),
      )
      if (unique.length > 0) inspected[c.id] = unique
    }
  }

  // Validate resolved conflict source IDs per case
  const resolvedSource: Record<string, string> = {}
  if (isPlainObject(parsed.resolvedSource)) {
    for (const c of CASES) {
      const value = parsed.resolvedSource[c.id]
      if (typeof value === 'string' && c.evidence.some((e) => e.id === value)) {
        // Don't retain resolved source for cases that have no conflict
        if (c.sourceConflict) resolvedSource[c.id] = value
      }
    }
  }

  // Validate audit entries strictly
  const audit: AuditEntry[] = []
  if (Array.isArray(parsed.audit)) {
    for (const item of parsed.audit) {
      if (!isPlainObject(item)) continue
      if (
        typeof item.id !== 'string' ||
        typeof item.caseId !== 'string' ||
        !VALID_CASE_IDS.has(item.caseId) ||
        typeof item.type !== 'string' ||
        !VALID_AUDIT_TYPES.has(item.type as AuditType) ||
        typeof item.actor !== 'string' ||
        typeof item.detail !== 'string' ||
        typeof item.timestamp !== 'string' ||
        Number.isNaN(new Date(item.timestamp).getTime())
      ) {
        continue
      }
      audit.push({
        id: item.id,
        caseId: item.caseId,
        type: item.type as AuditType,
        actor: item.actor,
        detail: item.detail,
        reason: typeof item.reason === 'string' ? item.reason : undefined,
        timestamp: item.timestamp,
      })
    }
  }

  return {
    statuses,
    inspected,
    resolvedSource,
    audit: audit.length > 0 ? audit : fallback.audit,
    onboardingDismissed: typeof parsed.onboardingDismissed === 'boolean' ? parsed.onboardingDismissed : false,
  }
}

const SERVER_SNAPSHOT = seedState()
let cached: ReviewState | null = null
const listeners = new Set<() => void>()

function read(): ReviewState {
  if (cached) return cached
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    cached = parseState(raw)
  } catch {
    cached = seedState()
  }
  return cached
}

function write(next: ReviewState) {
  cached = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage can be unavailable (private mode, quota); keep in-memory state.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cached = null
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function useReviewState() {
  return useSyncExternalStore(subscribe, read, () => SERVER_SNAPSHOT)
}

function entry(caseId: string, type: AuditType, detail: string, reason?: string): AuditEntry {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    caseId,
    type,
    actor: type === 'generated' ? AI_ACTOR : REVIEWER,
    detail,
    reason,
    timestamp: new Date().toISOString(),
  }
}

function hasBlockedSinceLastReset(audit: AuditEntry[], caseId: string): boolean {
  for (let i = audit.length - 1; i >= 0; i--) {
    const item = audit[i]
    if (item.caseId !== caseId) continue
    if (item.type === 'approval-blocked') return true
    if (item.type === 'reopened' || item.type === 'generated') return false
  }
  return false
}

export function sortAuditNewestFirst(entries: AuditEntry[]): AuditEntry[] {
  return entries
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const timeCmp = b.item.timestamp.localeCompare(a.item.timestamp)
      return timeCmp !== 0 ? timeCmp : b.index - a.index
    })
    .map(({ item }) => item)
}

export const reviewActions = {
  inspectEvidence(caseId: string, sourceId: string, sourceTitle: string) {
    const state = read()
    const targetCase = CASES.find((c) => c.id === caseId)
    if (!targetCase || !targetCase.evidence.some((e) => e.id === sourceId)) return
    const seen = state.inspected[caseId] ?? []
    if (seen.includes(sourceId)) return
    write({
      ...state,
      inspected: { ...state.inspected, [caseId]: [...seen, sourceId] },
      audit: [...state.audit, entry(caseId, 'evidence-inspected', `Opened source: ${sourceTitle}`)],
    })
  },

  resolveConflict(caseId: string, sourceId: string, sourceTitle: string) {
    const state = read()
    const targetCase = CASES.find((c) => c.id === caseId)
    if (!targetCase || !targetCase.sourceConflict) return
    if (state.resolvedSource[caseId] === sourceId) return
    write({
      ...state,
      resolvedSource: { ...state.resolvedSource, [caseId]: sourceId },
      audit: [
        ...state.audit,
        entry(caseId, 'conflict-resolved', `Marked authoritative: ${sourceTitle}`),
      ],
    })
  },

  decide(
    caseId: string,
    status: Exclude<CaseStatus, 'pending'>,
    type: AuditType,
    detail: string,
    reason?: string,
  ): boolean {
    const state = read()
    const targetCase = CASES.find((c) => c.id === caseId)
    if (!targetCase) return false

    // Enforce safety policies at the store layer, not only in the UI
    if (targetCase.kind === 'high-value' && HIGH_VALUE_AGENT_BLOCKED.has(status)) {
      reviewActions.logBlocked(
        caseId,
        'Blocked by policy: refunds above $1,000 require manager authorisation and cannot be approved, corrected, or rejected by an agent.',
      )
      return false
    }

    if (targetCase.kind === 'unclear' && status === 'approved') {
      reviewActions.logBlocked(
        caseId,
        'Blocked by policy: required invoice details are missing, so the recommendation cannot be approved.',
      )
      return false
    }

    if (targetCase.kind === 'conflict' && status === 'approved') {
      reviewActions.logBlocked(
        caseId,
        'Blocked by policy: conflicting policy sources cannot be approved as-is; resolve a policy and submit a correction.',
      )
      return false
    }

    if (targetCase.kind === 'conflict' && status === 'corrected' && !state.resolvedSource[caseId]) {
      reviewActions.logBlocked(
        caseId,
        'Blocked by policy: select an authoritative policy before submitting a correction.',
      )
      return false
    }

    write({
      ...state,
      statuses: { ...state.statuses, [caseId]: status },
      audit: [...state.audit, entry(caseId, type, detail, reason)],
    })
    return true
  },

  logBlocked(caseId: string, detail: string): boolean {
    const state = read()
    if (hasBlockedSinceLastReset(state.audit, caseId)) return false
    write({
      ...state,
      audit: [...state.audit, entry(caseId, 'approval-blocked', detail)],
    })
    return true
  },

  reopen(caseId: string) {
    const state = read()
    const targetCase = CASES.find((c) => c.id === caseId)
    if (!targetCase) return
    if ((state.statuses[caseId] ?? 'pending') === 'pending') return

    const nextResolved = { ...state.resolvedSource }
    const clearedConflict = Boolean(targetCase.sourceConflict && nextResolved[caseId])
    if (clearedConflict) {
      delete nextResolved[caseId]
    }

    write({
      ...state,
      statuses: { ...state.statuses, [caseId]: 'pending' },
      resolvedSource: nextResolved,
      audit: [
        ...state.audit,
        entry(
          caseId,
          'reopened',
          clearedConflict
            ? 'Case reopened for re-review. Previous authoritative policy selection was cleared.'
            : 'Case reopened for re-review.',
        ),
      ],
    })
  },

  dismissOnboarding() {
    const state = read()
    if (state.onboardingDismissed) return
    write({ ...state, onboardingDismissed: true })
  },

  showOnboarding() {
    const state = read()
    if (!state.onboardingDismissed) return
    write({ ...state, onboardingDismissed: false })
  },

  reset() {
    write(seedState())
  },
}
