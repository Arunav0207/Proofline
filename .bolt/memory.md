# Project memory

## Product intent & audience

- **PROOFLINE**: evidence-first AI decision review platform for customer support teams. Built as a Product Intern take-home assignment prototype.
- Core concept: AI recommendations on support cases must be backed by numbered inline citations, surface uncertainty and conflicting policy sources, and enforce human review/escalation for low-confidence or high-risk decisions.
- Four demo scenarios (static case data in `lib/cases.ts`):
  1. Case A (`SUP-20481`): high-confidence recommendation with verified evidence & inline citations.
  2. Case B (`SUP-20497`): low-confidence / unreadable invoice with missing-info chips and blocked approval.
  3. Case C (`SUP-20503`): conflicting policy windows requiring reviewer resolution before correction.
  4. Case D (`SUP-20512`): high-value ($1,240) irreversible refund requiring manager escalation (agents blocked from approve, correct, and reject).

## Technical conventions

- Stack: Next.js 16 App Router + React 19 + TypeScript (`strict: true`), Tailwind v4, Base UI primitives, lucide-react, Geist font pairing, OKLCH semantic color tokens.
- Package manager: `pnpm` (`pnpm-lock.yaml`, `pnpm-workspace.yaml` with `packages: ['.']`). Do not commit a competing `package-lock.json`.
- `next.config.mjs` does **not** suppress TypeScript build errors.
- All UI components import `cn` from `@/lib/utils`.
- State persists locally in `localStorage` (`proofline:review-state:v1`) with strict runtime schema validation and cross-tab sync via `useSyncExternalStore`. No backend or database is connected.
- All displayed metrics and the session review readiness score are computed strictly from the 4 local demo cases and labeled as demo data — no fabricated operational baselines.
- Assignment submission Markdown docs live in a separate ANTBOX GitHub repository.
