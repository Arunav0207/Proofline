# PROOFLINE — Final Submission Guide

## Submission links
- GitHub repository: https://github.com/Arunav0207/Proofline
- Live prototype: https://proofline-red-eta.vercel.app/

## Project summary
PROOFLINE is an evidence-first decision-review prototype for customer-support leads. It makes the proof gap explicit: evidence available, missing evidence, conflicting policies, and decisions requiring human judgement. The Evidence Trail links recommendation, source evidence, proof gap, human action, and a Decision Receipt.

The demo contains five synthetic support cases: clear evidence, incomplete input, conflicting policy, high-value refund escalation, and a missing damage-exception policy. It supports evidence inspection, human approval, source selection, correction/rejection with reasons, manual-review fallback, manager escalation, and a browser-local decision history.

## Important implementation boundaries
- Deterministic seeded scenarios; no live model inference.
- No ticketing, CRM, billing, or policy-system integration.
- Browser localStorage persistence only; no shared database, authenticated roles, or server-side audit ledger.
- All names, records, amounts, policies, and confidence values in the demo are synthetic.
- Do not use this demo to make actual refund or customer-impacting decisions.

## Local setup
Requirements: Node.js 22+ and pnpm 12.3.4.

    pnpm install --frozen-lockfile
    pnpm dev

Open http://localhost:3000.

## Evidence and limitations
The assignment documents are in the ASSIGNMENT_5_REQUIREMENTS_AND_AUDIT folder. The primary-research sample, competitor hands-on testing, and two-person usability study do not meet the stated minimums; these gaps are disclosed in the compliance audit. Do not describe the assignment as fully compliant.
