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
  { label: 'Knowledge Base', icon: BookOpen },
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
    <div className="sidebar-shell flex h-full flex-col border-r border-sidebar-border text-sidebar-foreground">
      <div className="flex h-16 items-center justify-between px-5">
        <button
          type="button"
          onClick={() => handleNavigate('queue')}
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <span
            aria-hidden
            className="flex size-7 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-[0_2px_10px_oklch(0.6_0.195_262/0.4)]"
          >
            <Check className="size-4" strokeWidth={2.75} />
          </span>
          <div className="flex flex-col items-start">
            <span className="text-[13px] font-semibold tracking-[0.18em] text-sidebar-accent-foreground">
              PROOFLINE
            </span>
            <span className="text-[10px] font-medium tracking-wide text-sidebar-muted">
              AI Decision Review
            </span>
          </div>
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            aria-label="Close navigation"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="px-3.5">
        <div className="flex w-full items-center gap-3 rounded-lg border border-sidebar-border/80 bg-white/[0.04] px-3 py-2.5">
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-accent text-[11px] font-semibold tracking-wider text-sidebar-accent-foreground ring-1 ring-inset ring-white/10"
          >
            NW
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[13px] font-medium text-sidebar-accent-foreground">
              Northwind Support
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-sidebar-muted">
              <span aria-hidden className="size-1.5 rounded-full bg-emerald-400" />
              Demo sandbox · 5 cases
            </span>
          </span>
        </div>
      </div>

      <nav aria-label="Primary" className="mt-6 flex-1 px-3.5">
        <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-muted">
          Workspace
        </p>
        <ul className="flex flex-col gap-1">
          <li>
            <button
              type="button"
              aria-current={activeView === 'queue' ? 'page' : undefined}
              onClick={() => handleNavigate('queue')}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                activeView === 'queue'
                  ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground ring-1 ring-inset ring-white/10'
                  : 'text-sidebar-foreground hover:bg-white/[0.05] hover:text-sidebar-accent-foreground',
              )}
            >
              <Inbox className="size-4 shrink-0 opacity-90" strokeWidth={1.75} />
              <span className="flex-1 whitespace-nowrap">Review Queue</span>
              {pendingCount > 0 && (
                <span className="rounded-full bg-sidebar-primary px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none tabular-nums text-sidebar-primary-foreground">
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
                'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                activeView === 'history'
                  ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground ring-1 ring-inset ring-white/10'
                  : 'text-sidebar-foreground hover:bg-white/[0.05] hover:text-sidebar-accent-foreground',
              )}
            >
              <History className="size-4 shrink-0 opacity-90" strokeWidth={1.75} />
              <span className="flex-1 whitespace-nowrap">Decision History</span>
              <span className="rounded-full bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none tabular-nums text-sidebar-foreground">
                {auditCount}
              </span>
            </button>
          </li>
        </ul>

        <p className="mt-7 px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-muted">
          Roadmap (not in demo)
        </p>
        <ul className="flex flex-col gap-0.5" aria-label="Planned features not yet available">
          {PLANNED_NAV.map((item) => (
            <li key={item.label}>
              <div
                aria-disabled="true"
                className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-sidebar-muted/75"
              >
                <item.icon aria-hidden className="size-4 shrink-0 opacity-65" strokeWidth={1.75} />
                <span className="flex-1 whitespace-nowrap">{item.label}</span>
                <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-sidebar-muted">
                  Soon
                </span>
              </div>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-sidebar-border/80 px-4 py-3.5">
        <div className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-2.5 py-2">
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary/20 text-[11px] font-semibold text-sidebar-primary-foreground ring-1 ring-inset ring-sidebar-primary/40"
          >
            PS
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-[13px] font-medium text-sidebar-accent-foreground">
              Priya Shah
            </span>
            <span className="truncate text-[11px] text-sidebar-muted">Support Lead · Reviewer</span>
          </span>
        </div>
      </div>
    </div>
  )
}
