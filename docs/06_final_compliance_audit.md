# 06 — Final Assignment Compliance Audit

Audit date: 31 December 2026  
Scope: ANTBOX Product Intern take-home assignment and the public PROOFLINE repositories.

This audit distinguishes implementation evidence from real-world validation. A document existing does not, by itself, satisfy a research or testing requirement.

## Executive status

The core product concept, PRD, failure handling, deterministic prototype, audit interactions, and automated software checks are implemented. The submission is **not fully compliant with every assignment criterion** because the real-participant research, full two-competitor hands-on teardown, and two-person PROOFLINE usability study have not been completed. These cannot be truthfully manufactured by an automated agent.

## Mandatory criteria

| Section | Requirement | Evidence available | Status |
|---|---|---|---|
| A — User research (20) | 3 genuine ~15-minute interviews OR 15+ genuine survey responses | 01 documents one genuine support-agent response; respondent is not the selected Team Lead persona | **Not complete** |
| A — User research | Anonymised notes, exact quotes, pain points, 2 challenged assumptions | One response, verbatim quotes, pain points, and assumptions are documented; inference is explicitly limited | **Partial** |
| B — Competitive teardown (10) | Two competitors and two realistic tasks tested in each | Intercom Fin: one hands-on refund workflow with Preview evidence. Zendesk: official documentation reviewed; no hands-on account test | **Partial** |
| B — Competitive teardown | Screenshots of friction/trust break moments | One genuine Intercom Preview screenshot is included. No Zendesk hands-on screenshot | **Partial** |
| C — PRD and trade-offs (20) | Target segment, JTBD, three sprint features, four cuts | 03 documents all of these | **Complete** |
| C — PRD and trade-offs | Four mandatory AI failure cases | Low confidence, source conflict, user override, and high-stakes action are documented with UX, copy, fallback, feedback | **Complete** |
| C — PRD and trade-offs | Prompt injection and missing/outdated source handling | Two additional failure cases now document trigger, risk, UX, microcopy, fallback, feedback, and audit record | **Complete** |
| D — Live prototype (15) | Onboarding, evidence-backed recommendation, uncertainty/conflict review, correction and audit | Implemented in PROOFLINE; browser tests cover key decision paths | **Complete for deterministic prototype scope** |
| D — Live prototype | Real AI integration and durable/shared audit | Not part of the implemented prototype; local storage and deterministic fixtures are used and disclosed | **Not implemented; limitation disclosed** |
| E — Metrics (5) | North Star, activation, retention, two guardrails, ship/kill | 05 defines metrics, formulas, proposed thresholds, staged rollout, sample-size rationale | **Complete as a proposed measurement plan** |
| E — Metrics | Measured production results | No production telemetry or pilot exists | **Not measured** |

## Product and engineering verification

| Item | Evidence | Status |
|---|---|---|
| Proof Gap | Merged PR #4 adds four explicit evidence states: supported, unproven, conflicting, human judgement | **Implemented** |
| Evidence Trail | PR #4 connects recommendation → evidence → proof gap → human action → Decision Receipt | **Implemented** |
| Decision Receipt / audit | Existing decision and audit history, reasons, timestamps, filters and exports | **Implemented in browser-local demo** |
| Missing-exception scenario | Merged PR #5 adds synthetic 18-day purchase / day-12 damage report / unavailable exception policy case | **Implemented** |
| TypeScript typecheck | GitHub Actions run for PR #5 passed | **Passed** |
| Production build | GitHub Actions run for PR #5 passed | **Passed** |
| Browser interaction tests | Seven Playwright scenarios passed in GitHub Actions run 52897397127 (main branch) | **Passed** |
| Vercel deployment status | Vercel status check for merged Proofline commit d9ea15d6e2de2d8957741edb48f55878db27fe21 returned success | **Deployment check passed** |
| Live alias content parity | A fresh public-page fetch on 31 Dec 2026 showed five case cards and the Proof Gap, but several visible labels still incorrectly said “4 cases”; the fifth scenario is present. This is a copy/content-parity defect, not a missing fifth case. | **Partial: deployment is READY and five cases render, but stale “4 cases” labels remain on the public page** |
| Security | No live backend, secrets, or customer data are part of the prototype. This is not a formal penetration test | **Limited review only** |
| Responsive/accessibility | Responsive styles and semantic controls exist; no comprehensive device matrix or assistive-technology audit was run | **Partial** |

## Stretch requirements

| Stretch item | Status |
|---|---|
| Two-person usability test, iteration, redeployment | **Not complete** — no external PROOFLINE participant sessions |
| Third competitor | **Not complete** |
| Two additional failure cases | **Complete in PRD** — prompt injection and missing/outdated sources |
| Staged rollout with hypothesis/sample-size logic | **Complete as a proposed plan** — not executed |
| More complete browser automation | **Five critical Playwright flows passed**; not exhaustive QA of every control |

## Research integrity and persona decision

The selected primary persona remains Customer Support Team Lead because that is the assignment's chosen segment and the role with authority over policy exceptions and approvals. The single genuine respondent is a Customer Support Agent/Representative. That response is useful directional evidence about frontline verification burden, but it does not validate the Team Lead persona or establish prevalence. The assignment's hypothetical 68% Week-3 drop-off is treated as scenario context, not PROOFLINE research.

## Release and submission links

- [ANTBOX assignment repository](https://github.com/Arunav0207/ANTBOX)
- [PROOFLINE source repository](https://github.com/Arunav0207/Proofline)
- [Live prototype URL](https://proofline-red-eta.vercel.app/)
- [PR #4 — Proof Gap and Evidence Trail](https://github.com/Arunav0207/Proofline/pull/4)
- [PR #5 — Missing exception scenario and browser test](https://github.com/Arunav0207/Proofline/pull/5)

## Final readiness decision

**Product implementation:** Ready for demonstration as a deterministic prototype, the Vercel production deployment is READY and the alias serves the Proof Gap plus fifth case, but the public page still displays stale “4 cases” labels; this copy defect remains open.

**Documentation:** Complete enough to explain the product and disclose evidence limitations.

**Assignment compliance:** Not fully complete. The primary research threshold is unmet, competitor hands-on coverage is incomplete, and two-person usability testing has not occurred. No amount of additional code can substitute for those real-world activities.

**Submission recommendation:** Do not submit the current public prototype link as the final build until deployment parity is fixed. Submit only if the application process permits transparent partial research evidence. Do not represent this as a fully satisfied rubric. If the reviewer requires the stated research and usability minimums, those criteria remain outstanding.
