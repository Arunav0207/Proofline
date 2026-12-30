'use client'

import {
  Activity,
  BookOpen,
  Check,
  History,
  Inbox,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export type NavView = 'queue' | 'history'

const PLANNED_NAV = [
  { label: 'Knowledge Sources', icon: BookOpen },
  { label: 'Approval Policies', icon: ShieldCheck },
  { label: 'Quality Signals', icon: Activity },
  { label: 'Settings', icon: Settings },
]

export function AppSidebar({
  activeView,
  onSelectView,
  pendingCount,
  auditCount,
  onClose,
}: {
  activeView: NavView
  onSelectView: (view: NavView) => void
  pendingCount: number
  auditCount: number
  onClose?: () => void
}) {
  function handleNavigate(view: NavView) {
    onSelectView(view)
    onClose?.()
  }

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center justify-between px-5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="flex size-7 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground"
          >
            <Check className="size-4" strokeWidth={3} />
          </span>
          <span className="text-sm font-semibold tracking-[0.18em] text-sidebar-accent-foreground">
            PROOFLINE
          </span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            aria-label="Close navigation"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="px-3">
        <div className="flex w-full items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/60 px-3 py-2.5 text-left">
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-border text-xs font-semibold text-sidebar-accent-foreground"
          >
            NW
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium text-sidebar-accent-foreground">
              Northwind Support
            </span>
            <span className="truncate text-xs text-sidebar-muted">Demo sandbox · 4 cases</span>
          </span>
        </div>
      </div>

      <nav aria-label="Primary" className="mt-6 flex-1 px-3">
        <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-sidebar-muted">
          Workspace
        </p>
        <ul className="flex flex-col gap-0.5">
          <li>
            <button
              type="button"
              aria-current={activeView === 'queue' ? 'page' : undefined}
              onClick={() => handleNavigate('queue')}
              className={cn(
                'flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors',
                activeView === 'queue'
                  ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
              )}
            >
              <Inbox className="size-4 shrink-0" />
              <span className="flex-1">Review Queue</span>
              {pendingCount > 0 && (
                <span className="rounded-full bg-sidebar-primary px-1.5 py-0.5 text-[11px] font-semibold leading-none text-sidebar-primary-foreground">
                  {pendingCount}
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              type="button"
              aria-current={activeView === 'history' ? 'page' : undefined}
              onClick={() => handleNavigate('history')}
              className={cn(
                'flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors',
                activeView === 'history'
                  ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
              )}
            >
              <History className="size-4 shrink-0" />
              <span className="flex-1">Decision History</span>
              <span className="rounded-full bg-sidebar-border px-1.5 py-0.5 font-mono text-[11px] font-medium leading-none tabular-nums text-sidebar-foreground">
                {auditCount}
              </span>
            </button>
          </li>
        </ul>

        <p className="mt-6 px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-sidebar-muted">
          Planned (not in demo)
        </p>
        <ul className="flex flex-col gap-0.5" aria-label="Planned features not yet available">
          {PLANNED_NAV.map((item) => (
            <li key={item.label}>
              <div
                aria-disabled="true"
                className="flex cursor-not-allowed items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-muted/80"
              >
                <item.icon aria-hidden className="size-4 shrink-0 opacity-70" />
                <span className="flex-1 truncate">{item.label}</span>
                <span className="rounded bg-sidebar-border/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-sidebar-muted">
                  Soon
                </span>
              </div>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-3 border-t border-sidebar-border px-5 py-4">
        <span
          aria-hidden
          className="flex size-8 items-center justify-center rounded-full bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground"
        >
          PS
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium text-sidebar-accent-foreground">Priya Shah</span>
          <span className="truncate text-xs text-sidebar-muted">Support Lead · Reviewer</span>
        </span>
      </div>
    </div>
  )
}
