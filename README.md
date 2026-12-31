# PROOFLINE

**Evidence-first AI decision review for customer-support teams.**

PROOFLINE helps a support reviewer inspect an AI recommendation, identify what is missing or contradictory, and record a human decision before a consequential action is taken.

## Signature mechanism: The Proof Gap

The Proof Gap separates each case into four explicit states:

- **What we know** â€” claims linked to verified evidence.
- **What we cannot prove** â€” missing fields and unsupported reasoning.
- **What conflicts** â€” contradictory policy sources that require resolution.
- **What requires human judgement** â€” approval limits and decisions that must remain with an authorised person.

The Evidence Trail connects the recommendation â†’ supporting evidence â†’ proof gap â†’ human action â†’ Decision Receipt. Selecting a source reference takes the reviewer to the evidence record.

## Demo

[Open the public prototype](https://proofline-red-eta.vercel.app/)

Use the five seeded scenarios:
1. Clear evidence and approval.
2. Unclear input and manual-review fallback.
3. Conflicting policies and explicit source selection.
4. High-value refund and manager escalation.
5. Unverified damage exception: an 18-day-old purchase, a damage report on day 12, and no verified exception policy. The safe outcome is to hold the decision and route it to a human.

All cases and figures are synthetic demonstration data. The current app uses deterministic scenario logic, not live model inference. Decisions and aud¶»§q«^

## ANTBOX assignment documentation

The full product assignment write-up is included in the docs folder:

1. [User research](./docs/01_user_research.md)
2. [Competitive teardown](./docs/02_competitive_teardown.md)
3. [PRD and strategy](./docs/03_prd_and_strategy.md)
4. [Usability and iteration](./docs/04_usability_and_iteration.md)
5. [Metrics and experiment](./docs/05_metrics_and_experiment.md)
6. [Final compliance audit](./docs/06_final_compliance_audit.md)
7. [Final audit report](./docs/FINAL_AUDIT_REPORT.md)

These documents are provided for reviewer traceability. Research and competitor-testing limitations are disclosed in the relevant files; the documentation does not imply that incomplete primary research or hands-on testing was completed.
