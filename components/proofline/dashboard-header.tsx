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
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onOpenNav}
          className="mt-0.5 rounded-md border bg-card p-2 text-foreground shadow-xs lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-4" />
        </button>
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
              {activeView === 'queue' ? 'Decision Review' : 'Decision History'}
            </h1>
            <StatusPill tone="success">Shadow mode · Demo data</StatusPill>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            {activeView === 'queue'
              ? '4 seeded support cases awaiting human verification. Nothing is sent to customers or payment systems.'
              : 'Searchable audit log of every inspection, conflict resolution, blocked action, and human decision.'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 self-start sm:self-auto">
        {showGuideButton && activeView === 'queue' && (
          <Button variant="outline" onClick={onShowGuide}>
            <Compass data-icon="inline-start" />
            Quick guide
          </Button>
        )}
        <Button variant="outline" onClick={onReset}>
          <RotateCcw data-icon="inline-start" />
          Reset demo
        </Button>
      </div>
    </header>
  )
}
