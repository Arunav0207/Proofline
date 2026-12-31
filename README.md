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

All cases and figures are synthetic demonstration data. The current app uses deterministic scenario logic, not live model inference. Decisions and aud���q�^