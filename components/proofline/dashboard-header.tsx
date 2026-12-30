'use client'

import { Compass, Menu, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { NavView } from './app-sidebar'
import { StatusPill } from './status-pill'

export function DashboardHeader({
  activeView,
  showGuideButton,
  onOpenNav,
  onShowGuide,
  onReset,
}: {
  activeView: NavView
  showGuideButton: boolean
  onOpenNav: () => void
  onShowGuide: () => void
  onReset: () => void
}) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onOpenNav}
          className="surface-card mt-0.5 rounded-lg border bg-card p-2 text-foreground transition-colors hover:bg-muted lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-4" strokeWidth={1.75} />
        </button>
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-[22px]">
              {activeView === 'queue' ? 'Decision Review' : 'Decision History'}
            </h1>
            <StatusPill tone="success">Shadow mode · Demo data</StatusPill>
          </div>
          <p className="text-[13px] leading-relaxed text-muted-foreground text-pretty">
            {activeView === 'queue'
              ? 'Evidence-first verification for 4 seeded support cases. Nothing is sent to external systems.'
              : 'Traceable local audit trail of every evidence check, conflict resolution, block, and human decision.'}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 self-start sm:self-auto">
        {showGuideButton && activeView === 'queue' && (
          <Button variant="outline" size="sm" onClick={onShowGuide} className="h-8 bg-card px-3">
            <Compass data-icon="inline-start" className="size-3.5" strokeWidth={1.75} />
            Quick guide
          </Button>
        )}
        <Button variant="outline" size="sm" onClick={onReset} className="h-8 bg-card px-3">
          <RotateCcw data-icon="inline-start" className="size-3.5" strokeWidth={1.75} />
          Reset demo
        </Button>
      </div>
    </header>
  )
}
