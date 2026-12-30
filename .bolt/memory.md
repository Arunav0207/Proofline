# Project memory

## Product intent & audience

- **PROOFLINE**: evidence-first AI decision review platform for customer support teams. Built as a Product Intern take-home assignment; goal is to evolve the existing app into a polished, credible enterprise SaaS product.
- Core concept: AI recommendations on support cases must be backed by inline evidence/citations, surface uncertainty and conflicts, and require human review/approval for low-confidence or high-risk decisions.
- Four demo scenarios (static case data in `lib/cases.ts`): high-confidence w/ citations; low-confidence/unclear input; conflicting policy sources; high-value refund requiring escalation.

## Brand personality & voice

- Enterprise, credible, precise. Evidence-first and honest — fabricated/hard-coded metrics presented as live data are considered a defect to fix.

## Visual design & UX direction

- Stack: Next.js 16 App Router + React 19 + TypeScript, Tailwind v4, Base UI primitives, lucide-react, Geist font pairing, OKLCH semantic colour system (success/warning/danger/primary with soft variants).
- Aesthetic: dark navy sidebar + light content, card-based layout, three-zone hierarchy (case tabs → recommendation + evidence → decision + trust + audit).
- Patterns to keep: progressive disclosure via reason dialog, confidence bars with colour tones, missing-info chips, conflict banners, gated approval actions.
- Strengths already present: strong responsive behaviour (mobile drawer, scrollable tabs, single-column stack), above-average accessibility (tablist roles, aria-live audit log, radiogroup).
- Known gaps: unstyled `<select>` in reason dialog, two UI primitives drift stylistically (odd `cn` import), no dark mode despite dark-variant classes, missing favicon assets.

## Decisions, constraints & rationale

- Audit phase completed read-only; no code changes made — user explicitly required preserving the codebase and GitHub integration during audit.
- Root cause of "No preview available": malformed `pnpm-workspace.yaml` (empty `packages` field) breaking install, plus sandbox Turbopack WASM limitation; build and type-check verified passing.
- No authentication for demo; state lives in localStorage with cross-tab sync; the connected Supabase database is unused — server persistence is the agreed P0 direction for audit trail/decisions.
- Avoid unnecessary dependencies; fix drift rather than redesign.
- `next.config.mjs` has `ignoreBuildErrors: true` — to be removed in P0.

## Open questions & assumptions

- Should hard-coded baseline stats (1,284 reviewed / 37 corrections / 12 blocked) be replaced with real counts or labelled demo data?
- Scope of navigation: implement minimal "Decision History" view vs removing dead sidebar links until real.
- Trust score: derived from audit history (approval/correction/conflict-resolution rates) — exact formula TBD.
- Reset semantics after server persistence: demo-data clear vs per-user wipe.
- Inline citation linking (reasoning bullets → evidence sources) is a desired polish item, not yet confirmed as an assignment requirement.