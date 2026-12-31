'use client'

import { useEffect, useState } from 'react'
import { Compass, Menu, Moon, RotateCcw, Sun } from 'lucide-react'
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
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const saved = window.localStorage.getItem('proofline:theme')
    const next = saved === 'light' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    document.documentElement.classList.toggle('dark', next === 'dark')
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    document.documentElement.classList.toggle('dark', next === 'dark')
    window.localStorage.setItem('proofline:theme', next)
  }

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
              ? 'Evidence-first verification for 5 seeded support cases. Nothing is sent to external systems.'
              : 'Traceable local audit trail of every evidence check, conflict resolution, block, and human decision.'}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 self-start sm:self-auto">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={toggleTheme}
          className="h-8 bg-card px-3"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun data-icon="inline-start" className="size-3.5" /> : <Moon data-icon="inline-start" className="size-3.5" />}
          <span className="hidden sm:inline">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </Button>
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
