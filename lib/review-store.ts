'use client'

import { useSyncExternalStore } from 'react'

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
}

const STORAGE_KEY = 'proofline:review-state:v1'
export const REVIEWER = 'Priya Shah (Support Lead)'

const AI_ACTOR = 'Proofline AI'

function seedState(): ReviewState {
  return {
    statuses: {
      'case-a': 'pending',
      'case-b': 'pending',
      'case-c': 'pending',
      'case-d': 'pending',
    },
    inspected: {},
    resolvedSource: {},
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

const SERVER_SNAPSHOT = seedState()
let cached: ReviewState | null = null
const listeners = new Set<() => void>()

function read(): ReviewState {
  if (cached) return cached
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    cached = raw ? (JSON.parse(raw) as ReviewState) : seedState()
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

export const reviewActions = {
  inspectEvidence(caseId: string, sourceId: string, sourceTitle: string) {
    const state = read()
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
  ) {
    const state = read()
    write({
      ...state,
      statuses: { ...state.statuses, [caseId]: status },
      audit: [...state.audit, entry(caseId, type, detail, reason)],
    })
  },

  logBlocked(caseId: string, detail: string) {
    const state = read()
    write({ ...state, audit: [...state.audit, entry(caseId, 'approval-blocked', detail)] })
  },

  reopen(caseId: string) {
    const state = read()
    write({ ...state, statuses: { ...state.statuses, [caseId]: 'pending' } })
  },

  reset() {
    write(seedState())
  },
}
