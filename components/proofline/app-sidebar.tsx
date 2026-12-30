'use client'

import { useState } from 'react'
import {
  BookOpen,
  Check,
  ChevronsUpDown,
  History,
  Inbox,
  Settings,
  ShieldCheck,
  Activity,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const WORKSPACES = [
  { id: 'nw-eu', name: 'Northwind Support', region: 'EU · Refunds' },
  { id: 'nw-us', name: 'Northwind Support', region: 'US · Escalations' },
]

const NAV = [
  { label: 'Review Queue', icon: Inbox, active: true },
  { label: 'Decision History', icon: History },
  { label: 'Knowledge Sources', icon: BookOpen },
  { label: 'Approval Policies', icon: ShieldCheck },
  { label: 'Quality Signals', icon: Activity },
  { label: 'Settings', icon: Settings },
]

export function AppSidebar({
  pendingCount,
  onClose,
}: {
  pendingCount: number
  onClose?: () => void
}) {
  const [workspaceId, setWorkspaceId] = useState(WORKSPACES[0].id)
  const [menuOpen, setMenuOpen] = useState(false)
  const workspace = WORKSPACES.find((w) => w.id === workspaceId) ?? WORKSPACES[0]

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

      <div className="relative px-3">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-haspopup="listbox"
          className="flex w-full items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/60 px-3 py-2.5 text-left hover:bg-sidebar-accent"
        >
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-border text-xs font-semibold text-sidebar-accent-foreground"
          >
            NW
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium text-sidebar-accent-foreground">
              {workspace.name}
            </span>
            <span className="truncate text-xs text-sidebar-muted">{workspace.region}</span>
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-sidebar-muted" />
        </button>
        {menuOpen && (
          <ul
            role="listbox"
            aria-label="Workspaces"
            className="absolute inset-x-3 top-full z-10 mt-1 flex flex-col gap-0.5 rounded-lg border border-sidebar-border bg-sidebar p-1 shadow-xl"
          >
            {WORKSPACES.map((w) => (
              <li key={w.id} role="option" aria-selected={w.id === workspaceId}>
                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceId(w.id)
                    setMenuOpen(false)
                  }}
                  className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm hover:bg-sidebar-accent"
                >
                  <span className="flex flex-col">
                    <span className="text-sidebar-accent-foreground">{w.name}</span>
                    <span className="text-xs text-sidebar-muted">{w.region}</span>
                  </span>
                  {w.id === workspaceId && <Check className="size-4 text-sidebar-primary" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <nav aria-label="Primary" className="mt-6 flex-1 px-3">
        <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-sidebar-muted">
          Workspace
        </p>
        <ul className="flex flex-col gap-0.5">
          {NAV.map((item) => (
            <li key={item.label}>
              <a
                href="#"
                aria-current={item.active ? 'page' : undefined}
                onClick={(e) => e.preventDefault()}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                  item.active
                    ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
                )}
              >
                <item.icon className="size-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.active && pendingCount > 0 && (
                  <span className="rounded-full bg-sidebar-primary px-1.5 py-0.5 text-[11px] font-semibold leading-none text-sidebar-primary-foreground">
                    {pendingCount}
                  </span>
                )}
              </a>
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
