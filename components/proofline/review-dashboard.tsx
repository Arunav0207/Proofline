'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { CASES, getCase } from '@/lib/cases'
import { reviewActions, useReviewState } from '@/lib/review-store'
import { computeDemoTrust, computeQueueStats } from '@/lib/trust'
import { AppSidebar, type NavView } from './app-sidebar'
import { DashboardHeader } from './dashboard-header'
import { StatsRow } from './stats-row'
import { OnboardingCard } from './onboarding-card'
import { CaseTabs } from './case-tabs'
import { RecommendationCard } from './recommendation-card'
import { EvidencePanel } from './evidence-panel'
import { TrustPanel } from './trust-panel'
import { DecisionPanel } from './decision-panel'
import { AuditLog } from './audit-log'
import { DecisionHistory } from './decision-history'

export function ReviewDashboard() {
  const state = useReviewState()
  const [activeView, setActiveView] = useState<NavView>('queue')
  const [activeId, setActiveId] = useState(CASES[0].id)
  const [navOpen, setNavOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [highlightedSourceId, setHighlightedSourceId] = useState<string | null>(null)
  const resetDialogRef = useRef<HTMLDialogElement>(null)
  const highlightTimerRef = useRef<number | null>(null)

  const active = getCase(activeId)
  const status = state.statuses[active.id] ?? 'pending'
  const inspectedList = state.inspected[active.id] ?? []
  const resolvedSourceId = state.resolvedSource[active.id]
  const resolvedSource = active.evidence.find((e) => e.id === resolvedSourceId)

  const stats = computeQueueStats(state)
  const demoTrust = computeDemoTrust(state)

  useEffect(() => {
    const dialog = resetDialogRef.current
    if (!dialog) return
    if (resetOpen && !dialog.open) dialog.showModal()
    else if (!resetOpen && dialog.open) dialog.close()
  }, [resetOpen])

  useEffect(() => {
    if (!navOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navOpen])

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current)
    }
  }, [])

  function selectCase(caseId: string) {
    setActiveId(caseId)
    setActiveView('queue')
    setHighlightedSourceId(null)
  }

  function handleCiteSource(sourceId: string) {
    setHighlightedSourceId(sourceId)
    const el = document.getElementById(`evidence-${sourceId}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.focus({ preventScroll: true })
    }
    if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current)
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedSourceId((curr) => (curr === sourceId ? null : curr))
    }, 2800)
  }

  function confirmReset() {
    reviewActions.reset()
    setActiveId(CASES[0].id)
    setActiveView('queue')
    setHighlightedSourceId(null)
    setResetOpen(false)
  }

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 lg:block">
        <AppSidebar
          activeView={activeView}
          onSelectView={setActiveView}
          pendingCount={stats.pending}
          auditCount={state.audit.length}
        />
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
            <AppSidebar
              activeView={activeView}
              onSelectView={setActiveView}
              pendingCount={stats.pending}
              auditCount={state.audit.length}
              onClose={() => setNavOpen(false)}
            />
          </div>
        </div>
      )}

      <main className="flex min-w-0 flex-1 flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        <DashboardHeader
          activeView={activeView}
          showGuideButton={state.onboardingDismissed}
          onOpenNav={() => setNavOpen(true)}
          onShowGuide={() => reviewActions.showOnboarding()}
          onReset={() => setResetOpen(true)}
        />

        <StatsRow stats={stats} />

        {activeView === 'queue' ? (
          <>
            {!state.onboardingDismissed && (
              <OnboardingCard
                state={state}
                onSelectCase={selectCase}
                onDismiss={() => reviewActions.dismissOnboarding()}
              />
            )}

            <CaseTabs cases={CASES} activeId={active.id} statuses={state.statuses} onSelect={selectCase} />

            <div
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]"
            >
              <div className="flex min-w-0 flex-col gap-5">
                <RecommendationCard reviewCase={active} onCiteSource={handleCiteSource} />
                <EvidencePanel
                  reviewCase={active}
                  inspected={inspectedList}
                  resolvedSourceId={resolvedSourceId}
                  highlightedSourceId={highlightedSourceId}
                  locked={status !== 'pending'}
                />
              </div>
              <div className="flex min-w-0 flex-col gap-5">
                <DecisionPanel
                  key={active.id}
                  reviewCase={active}
                  status={status}
                  inspectedCount={inspectedList.length}
                  resolvedSourceId={resolvedSourceId}
                  resolvedSourceTitle={resolvedSource?.title}
                />
                <TrustPanel
                  reviewCase={active}
                  conflictResolved={Boolean(resolvedSourceId)}
                  demoTrust={demoTrust}
                />
                <AuditLog entries={state.audit} activeCaseId={active.id} />
              </div>
            </div>
          </>
        ) : (
          <DecisionHistory entries={state.audit} onOpenCase={selectCase} />
        )}
      </main>

      <dialog
        ref={resetDialogRef}
        onClose={() => setResetOpen(false)}
        onClick={(e) => {
          if (e.target === resetDialogRef.current) setResetOpen(false)
        }}
        aria-labelledby="reset-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border bg-card p-0 text-card-foreground shadow-2xl"
      >
        <div className="flex flex-col gap-2 border-b px-5 py-4">
          <h2 id="reset-dialog-title" className="text-base font-semibold">
            Reset demo state?
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            This clears all decisions, evidence inspections, conflict resolutions, and audit records stored in
            this browser and restores the 4 seeded demo cases.
          </p>
        </div>
        <div className="flex justify-end gap-2 bg-muted/50 px-5 py-3">
          <Button type="button" variant="outline" onClick={() => setResetOpen(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={confirmReset}>
            Reset demo
          </Button>
        </div>
      </dialog>
    </div>
  )
}
