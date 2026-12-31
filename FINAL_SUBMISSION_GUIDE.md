# PROOFLINE — Final Submission Guide

## Links
- GitHub repository: https://github.com/Arunav0207/Proofline
- Live prototype: https://proofline-red-eta.vercel.app/
- Engineering audit: https://github.com/Arunav0207/Proofline/blob/main/FINAL_ENGINEERING_AUDIT.md

## Summary
PROOFLINE is an evidence-first decision-review prototype for customer-support leads. It exposes verified evidence, missing evidence, conflicting policies, and decisions requiring human judgement. Its Evidence Trail links recommendation, source evidence, proof gap, human action, and Decision Receipt.

Five synthetic cases demonstrate clear-evidence approval, unclear-input fallback, conflicting-policy source selection, high-value manager escalation, and a missing damage-exception policy. The app supports evidence inspection, approval, correction/rejection with reasons, manual review, escalation, and local decision history.

## Implementation boundaries
- Deterministic seeded scenarios; no live model inference.
- No ticketing, CRM, billing, or policy-system integration.
- State and audit history persist in browser localStorage only; no shared database, authenticated roles, or server-side audit ledger.
- All demo names, records, amounts, policies, and confidence values are synthetic.
- Do not use this demo for actual customer-impacting decisions.

## Local setup
Requirements: Node.js 22+ and pnpm 12.3.4.

    pnpm install --frozen-lockfile
    pnpm dev

Open http://localhost:3000.

## Verification
    pnpm typecheck
    pnpm build
    pnpm exec playwright install --with-deps chromium
    CI=1 pnpm test:e2e

## Submission checklist
- [ ] Open the public prototype in a private/incognito browser window.
- [ ] Verify all five scenario tabs render.
- [ ] Exercise approval, manual review, conflict resolution/correction, escalation, and missing-policy fallback.
- [ ] Confirm repository and live prototype open without sign-in.
- [ ] Submit both URLs through the assignment form using the required KIIT email.
- [ ] Disclose any unmet primary-research and competitor-teardown quotas; engineering completion does not satisfy those requirements.
