# PROOFLINE

**Evidence-first AI decision review for customer-support teams.**

PROOFLINE helps a support reviewer inspect an AI recommendation, identify what is missing or contradictory, and record a human decision before a consequential action is taken.

## Signature mechanism: The Proof Gap

The Proof Gap separates each case into four explicit states:

- **What we know** — claims linked to verified evidence.
- **What we cannot prove** — missing fields and unsupported reasoning.
- **What conflicts** — contradictory policy sources that require resolution.
- **What requires human judgement** — approval limits and decisions that must remain with an authorised person.

The Evidence Trail connects the recommendation → supporting evidence → proof gap → human action → Decision Receipt.

## Demo

[Open the public prototype](https://proofline-red-eta.vercel.app/).

The demo contains five seeded scenarios:

1. Clear evidence and approval.
2. Unclear input and manual-review fallback.
3. Conflicting policies and explicit source selection.
4. High-value refund and manager escalation.
5. Unverified damage exception: an 18-day-old purchase, a damage report on day 12, and no verified exception policy. The safe outcome is to hold the decision and route it to a human.

All cases and figures are synthetic demonstration data. The current app uses deterministic scenario logic, not live model inference. Decisions and audit history are stored in browser localStorage only; there is no shared backend or server-side audit ledger.

## ANTBOX assignment documentation

The full product assignment write-up is included in the clearly named ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT folder:

1. [User research](./ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT/01_user_research.md)
2. [Competitive teardown](./ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT/02_competitive_teardown.md)
3. [PRD and strategy](./ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT/03_prd_and_strategy.md)
4. [Usability and iteration](./ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT/04_usability_and_iteration.md)
5. [Metrics and experiment](./ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT/05_metrics_and_experiment.md)
6. [Final compliance audit](./ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT/06_final_compliance_audit.md)
7. [Final audit report](./ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT/FINAL_AUDIT_REPORT.md)

The documents explicitly disclose incomplete primary research, incomplete hands-on competitor coverage, and the absence of external usability sessions. They do not present synthetic scenarios as genuine participant evidence.

## Engineering

The repository includes a seven-test Playwright suite, TypeScript typecheck, and production build workflow. See FINAL_ENGINEERING_AUDIT.md for verified checks and the remaining public-rendering issue.
