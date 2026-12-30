'use client'

import { useState } from 'react'
import { CASES, getCase } from '@/lib/cases'
import { reviewActions, useReviewState } from '@/lib/review-store'
import { AppSidebar } from './app-sidebar'
import { DashboardHeader } from './dashboard-header'
import { StatsRow } from './stats-row'
import { CaseTabs } from './case-tabs'
import { RecommendationCard } from './recommendation-card'
import { EvidencePanel } from './evidence-panel'
import { TrustPanel } from './trust-panel'
import { DecisionPanel } from './decision-panel'
import { AuditLog } from './audit-log'

const BASELINE = { reviewed: 1284, corrections: 37, blocked: 12 }

export function ReviewDashboard() {
  const state = useReviewState()
  const [activeId, setActiveId] = useState(CASES[0].id)
  const [navOpen, setNavOpen] = useState(false)

  const active = getCase(activeId)
  const status = state.statuses[active.id] ?? 'pending'
  const resolvedSourceId = state.resolvedSource[active.id]
  const resolvedSource = active.evidence.find((e) => e.id === resolvedSourceId)

  const statusValues = CASES.map((c) => state.statuses[c.id] ?? 'pending')
  const count = (type: string) => state.audit.filter((e) => e.type === type).length
  const stats = {
    pending: statusValues.filter((s) => s === 'pending').length,
    reviewed: BASELINE.reviewed + statusValues.filter((s) => s !== 'pending').length,
    corrections: BASELINE.corrections + count('corrected'),
    blocked: BASELINE.blocked + count('approval-blocked') + count('escalated'),
  }

  function handleReset() {
    if (window.confirm('Reset the demo? This clears all decisions and audit records stored in this browser.')) {
      reviewActions.reset()
      setActiveId(CASES[0].id)
    }
  }

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 lg:block">
        <AppSidebar pendingCount={stats.pending} />
      </aside>

      {navOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-sidebar/50"
            onClick={() => setNavOpen(false)}
          />
          <div className="relative h-full w-72 max-w-[85%] shadow-2xl animate-in slide-in-from-left duration-200">
            <AppSidebar pendingCount={stats.pending} onClose={() => setNavOpen(false)} />
          </div>
        </div>
      )}

      <main className="flex min-w-0 flex-1 flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        <DashboardHeader onOpenNav={() => setNavOpen(true)} onReset={handleReset} />
        <StatsRow stats={stats} />
        <CaseTabs cases={CASES} activeId={active.id} statuses={state.statuses} onSelect={setActiveId} />

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]"
        >
          <div className="flex min-w-0 flex-col gap-5">
            <RecommendationCard reviewCase={active} />
            <EvidencePanel
              reviewCase={active}
              inspected={state.inspected[active.id] ?? []}
              resolvedSourceId={resolvedSourceId}
              locked={status !== 'pending'}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-5">
            <DecisionPanel
              key={active.id}
              reviewCase={active}
              status={status}
              resolvedSourceId={resolvedSourceId}
              resolvedSourceTitle={resolvedSource?.title}
            />
            <TrustPanel reviewCase={active} conflictResolved={Boolean(resolvedSourceId)} />
            <AuditLog entries={state.audit} activeCaseId={active.id} />
          </div>
        </div>
      </main>
    </div>
  )
}
