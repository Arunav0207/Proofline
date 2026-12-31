# PROOFLINE

**Evidence-first AI decision review for customer-support teams.**

PROOFLINE helps a support reviewer inspect an AI recommendation, identify what is missing or contradictory, and record a human decision before a consequential action is taken.

## Signature mechanism: The Proof Gap

The Proof Gap separates each case into four explicit states:

- **What we know** — claims linked to verified evidence.
- **What we cannot prove** — missing fields and unsupported reasoning.
- **What conflicts** — contradictory policy sources that require resolution.
- **What requires human judgement** — approval limits and decisions that must remain with an authorised person.

The Evidence Trail connects the recommendation → supporting evidence → proof gap → human action → Decision Receipt. Selecting a source reference takes the reviewer to the evidence record.

## Demo

[Open the public prototype](https://proofline-red-eta.vercel.app/)

Use the five seeded scenarios:
1. Clear evidence and approval.
2. Unclear input and manual-review fallback.
3. Conflicting policies and explicit source selection.
4. High-value refund and manager escalation.
5. Unverified damage exception: an 18-day-old purchase, a damage report on day 12, and no verified exception policy. The safe outcome is to hold the decision and route it to a human.

All cases and figures are synthetic demonstration data. The current app uses deterministic scenario logic, not live model inference. Decisions and audit events are stored in browser local storage; they are not shared across users or devices.

## Core interactions

- Inspect source excerpts and mark evidence as inspected.
- See missing fields, source conflicts, and approval restrictions.
- Approve a clear recommendation.
- Request a clearer document or route an unclear case to manual review.
- Select an authoritative source before correcting a conflict case.
- Correct or reject a recommendation with an audit reason.
- Escalate a high-value case to manager authorisation.
- Review, filter, and export the local audit history.
- Reset the seeded demo state.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- pnpm
- Playwright browser tests
- GitHub Actions
- Vercel deployment

## Local setup

Requirements: Node.js 22+ and pnpm 12.3.4.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000.

Production verification:

```bash
pnpm typecheck
pnpm build
pnpm start
```

Browser tests are run in GitHub Actions with Chromium and Playwright. The suite covers seven journeys: approval persistence, unclear-input fallback, policy-conflict correction, manager escalation, missing-policy fallback, mobile overflow, and keyboard navigation.

Run the browser suite locally after installing Playwright's Chromium binary:

    pnpm dlx --package=@playwright/test playwright install --with-deps chromium
    pnpm dlx --package=@playwright/test playwright test

See [FINAL_SUBMISSION_GUIDE.md](FINAL_SUBMISSION_GUIDE.md) for public links and the submission checklist, and [FINAL_ENGINEERING_AUDIT.md](FINAL_ENGINEERING_AUDIT.md) for verification evidence and release limitations.

## Architecture

- `app/` — Next.js route, layout, and global styles.
- `components/proofline/` — dashboard, Proof Gap, evidence, decision, and audit UI.
- `components/ui/` — reusable interface primitives.
- `lib/cases.ts` — deterministic synthetic case and evidence fixtures.
- `lib/review-store.ts` — validated browser-local state and audit events.
- `lib/trust.ts` — demo-only session indicators.
- `tests/e2e/` — automated critical decision-flow tests.

## Important limitations

This is an interactive prototype, not a production AI system. It has no live model, ticketing/billing integration, authenticated roles, shared database, or durable server-side audit ledger. The local demo state is not a production security or compliance control. The Proof Gap classifications are deterministic fixture logic, not a validated model evaluator.

## Research integrity

The companion ANTBOX submission documents one genuine primary-research response, partial hands-on competitor testing, and the absence of two-person external usability sessions. No synthetic scenario is presented as a real participant finding.
