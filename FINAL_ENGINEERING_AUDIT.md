# Final Engineering Audit — PROOFLINE

Audit date: 31 December 2026 (IST)  
Repository: https://github.com/Arunav0207/Proofline  
Branch: main  
Public prototype: https://proofline-red-eta.vercel.app/

## Release decision

**Engineering verification: PASS for the checked commit. Public presentation: NEEDS FINAL VERIFICATION. Overall assignment: NOT FULLY COMPLIANT.**

This audit deliberately separates repository/CI evidence from what is currently observable on the public URL. It does not claim that the product is production-ready or bug-free.

## Verified repository and CI

| Check | Result | Evidence |
|---|---|---|
| Source commit | PASS | `1678ae5428180431445401280fdf5d6260c9af0f` on `main` |
| Dependency installation | PASS | GitHub Actions run 52897397127 |
| TypeScript check | PASS | GitHub Actions run 52897397127 |
| Production build | PASS | GitHub Actions run 52897397127 |
| Chromium installation | PASS | GitHub Actions run 52897397127 |
| Playwright E2E | PASS | Seven automated browser journeys passed in run 52897397127 |
| Mobile viewport check | PASS, scoped | Automated 390×844 no-horizontal-overflow check is included in the seven-test suite |

The seven tests cover the clear-evidence approval path, unclear-input fallback, policy conflict source selection, high-value escalation, missing exception-policy fallback, mobile layout, and seeded-case/navigation smoke coverage. These tests do not prove the absence of all defects or replace broader manual accessibility, browser, and device testing.

## Deployment status

A fresh production redeployment was created from commit `1678ae5428180431445401280fdf5d6260c9af0f`:

- Deployment ID: `dpl_2dD999qXzajdDep4BUKdGVGgAQDN`
- Deployment URL: `proofline-otmpxjgeb-2406080-1860.vercel.app`
- Vercel state: `READY`
- Production alias reported by Vercel: `proofline-red-eta.vercel.app`
- Alias error: none reported

**Outstanding verification issue:** a fresh public-page fetch of the alias still rendered stale “4 cases” copy in the workspace label and page description, while the queue/history and case list show five cases. The trust panel's explanatory copy also referred to four demo cases. This is inconsistent with the current source files, which say five cases. The source and deployment metadata are aligned to the same commit, but the public rendered response has not yet been proven to reflect the corrected copy. Do not describe this discrepancy as fixed until a browser fetch visibly shows “5 cases” consistently.

## Product scope and limitations

PROOFLINE is a deterministic, synthetic-data prototype. It is not connected to a live language model, ticketing system, CRM, billing platform, or policy repository. State and audit history are browser-local; there is no shared server-side persistence, production authentication/role enforcement, or compliance-grade audit log. The displayed confidence and session-readiness values are demo signals, not calibrated model probabilities or production trust metrics.

The five seeded scenarios demonstrate:
1. Clear evidence and human approval.
2. Unclear input and manual-review fallback.
3. Conflicting policies requiring source selection.
4. High-value refund escalation.
5. Missing exception-policy evidence and human review.

## Assignment evidence gaps

The primary research requirement is not satisfied: the documented evidence contains one genuine support-agent response, not three interviews or fifteen survey responses, and the respondent does not match the selected Support Team Lead persona.

The competitor teardown requirement is not satisfied: one Intercom Fin refund scenario was hands-on tested; Zendesk AI Agents were researched from public documentation rather than hands-on tested; the required two realistic tasks per tool were not completed.

These gaps are not engineering defects and cannot be truthfully marked complete without conducting the missing research and tests.

## Final disposition

The codebase has a green automated CI run and a production deployment reported READY. The public-copy inconsistency remains unresolved at the time of this audit. The prototype is suitable to demonstrate the core interaction concept, with its synthetic/local-only limitations disclosed. It should not be represented as a fully validated product or as a fully compliant completion of every assignment requirement.
