'use client'

import { Menu, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusPill } from './status-pill'

export function DashboardHeader({
  onOpenNav,
  onReset,
}: {
  onOpenNav: () => void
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
              Decision Review
            </h1>
            <StatusPill tone="success">Shadow mode · Operational</StatusPill>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            AI recommendations awaiting human verification. Nothing is sent to customers or payment
            systems from this demo.
          </p>
        </div>
      </div>
      <Button variant="outline" onClick={onReset} className="self-start sm:self-auto">
        <RotateCcw data-icon="inline-start" />
        Reset demo
      </Button>
    </header>
  )
}
