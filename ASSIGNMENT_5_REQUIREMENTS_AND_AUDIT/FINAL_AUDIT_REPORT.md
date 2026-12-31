# FINAL AUDIT REPORT — ANTBOX PRODUCT INTERN

> **Verification addendum — 31 December 2026, after the original audit snapshot:** The current production deployment for commit `0ce4eac33d07aac28f958ee5219f2780ef8fc952` is reported `READY` by Vercel and the production alias `proofline-red-eta.vercel.app` is attached. A fresh public-page inspection confirms the Proof Gap and all five scenario cards are present, including Case E. However, visible copy still incorrectly says “4 cases” in the sidebar/header and trust-score explanation. This is a remaining presentation defect; do not claim it is fixed. The latest recorded GitHub Actions run `52897397127` passed dependency installation, TypeScript typecheck, production build, Chromium setup, and all seven Playwright tests. The assignment research and hands-on competitor evidence gaps remain as stated below.

Audit date: 31 December 2026  
Repositories: [ANTBOX](https://github.com/Arunav0207/ANTBOX) · [PROOFLINE](https://github.com/Arunav0207/Proofline)  
Public prototype: https://proofline-red-eta.vercel.app/

## Part A — Overall status

**Status: technically implemented prototype; assignment evidence remains incomplete. Not yet cleared for final submission.**

The product's central deterministic workflow is implemented: five synthetic support scenarios, Proof Gap, evidence references, risk-aware decision controls, correction/escalation paths, browser-local audit history, and onboarding. The application has a production Vercel project linked to the correct GitHub repository. The current production deployment is READY and the public alias is attached. A fresh public-page inspection confirms five scenario cards and the Proof Gap are present, but stale “4 cases” labels remain in visible copy. This copy defect remains open.

The assignment is not fully compliant because:
- Only one genuine survey response is documented, and that respondent is a frontline support agent rather than the selected Support Team Lead persona.
- The full two-competitor / two-task hands-on teardown is incomplete: one Intercom Fin Preview task was tested; Zendesk was researched from official documentation, not tested hands-on.
- Two-person external usability testing has not been completed.

No synthetic data has been represented as participant research. The prototype is a deterministic demo, not a live AI system.

### Requirement-by-requirement status

| Requirement | Status | Evidence / reason |
|---|---|---|
| Original assignment context and rubric | Complete | Assignment requires A–E mandatory criteria and optional stretch work. |
| A. Genuine primary research minimum | Missing | One genuine response is documented; required threshold is 3 interviews or 15 survey responses. |
| A. Anonymised notes, verbatim quotes, pain points | Partial | One respondent's notes and exact quotes are included; sample is insufficient and persona mismatch remains. |
| A. Two assumptions challenged | Partial | Two assumptions are reassessed using one respondent; neither is statistically disproven. |
| B. Two competitors | Partial | Intercom Fin and Zendesk AI Agents are covered through mixed desk research and limited hands-on testing. |
| B. Two tasks on each competitor | Missing | Only one Intercom Preview task has hands-on evidence. |
| B. Screenshots of trust/friction moments | Partial | One genuine Intercom screenshot; no Zendesk hands-on screenshot. |
| C. Target segment and JTBD | Complete | Documented in PRD. |
| C. Three sprint features and four cuts | Complete | Prioritisation and trade-offs documented. |
| C. Four required failure cases | Complete | Low confidence, unclear input, conflicting sources, user override, and high-stakes action handling documented. |
| C. Two additional failure cases | Complete | Prompt injection and missing/outdated source handling documented. |
| D. Onboarding and first useful result | Implemented; user timing not validated | Onboarding exists; no external timed test. |
| D. Evidence-backed high-confidence case | Complete for deterministic demo | Case fixture and evidence UI are implemented; no live inference. |
| D. Low-confidence and conflict review | Complete for deterministic demo | Approval gating and source resolution flows are implemented and covered by browser tests. |
| D. Correction, approval, audit history | Complete for deterministic demo | Human actions and reasons are stored in browser-local state. |
| D. Durable/shared Decision Receipt | Not implemented | No server database, auth, or cross-device audit ledger. |
| E. North Star, activation, retention, guardrails | Complete as proposal | Definitions and formulas documented; no production telemetry. |
| E. Shadow-to-Assisted ship/kill rule | Complete as proposal | Thresholds and rollout design documented; not executed. |
| Stretch: two-person usability test and iteration | Missing | No external sessions. |
| Stretch: third competitor | Missing | Only two competitors researched. |
| Stretch: two extra failure cases | Complete in PRD | Prompt injection and missing/outdated sources. |
| Stretch: staged rollout and sample-size logic | Complete as proposal | Documented but not run. |

## Part B — Assignment scorecard

These are evidence-strength estimates, not predicted evaluator marks.

| Criterion | Max | Current evidence | Main weakness | Evidence strength |
|---|---:|---|---|---|
| A. User research | 20 | One genuine response, notes, quotes, one incident, secondary sources, explicit limitations | Required sample unmet; respondent is not the chosen Team Lead persona | Low / incomplete |
| B. Competitive teardown | 10 | Intercom Fin and Zendesk analysis; one Intercom Preview screenshot and test | No hands-on Zendesk test; no second task per tool | Low–moderate / incomplete |
| C. PRD and trade-offs | 20 | Segment, JTBD, prioritised sprint, cuts, failure matrix, two extra cases | Must be defended in interview; not all proposed production mechanisms exist in demo | Strong |
| D. Prototype | 15 | Five deterministic scenarios, Proof Gap, evidence trail, guarded decisions, corrections, local audit, Playwright tests | Not live AI; local-only persistence; external usability not validated | Strong for prototype scope |
| E. Metrics | 5 | North Star, activation, retention, two guardrails, proposed rollout thresholds and sample-size caveat | Targets are unmeasured; no pilot | Strong as a plan |

**No exact mark total is claimed.** A and B are the largest evidence gaps. C–E are materially stronger, but D must be described as a deterministic prototype rather than a production AI copilot.

## Part C — Completed improvements and inspected components

### Product / application

- Five synthetic scenarios are implemented: clear evidence, unclear input, conflicting policy, high-value refund requiring escalation, and unavailable damage-exception policy.
- Proof Gap distinguishes supported facts, missing proof, conflicts, and matters requiring human judgement.
- Evidence references connect recommendation claims to the evidence panel.
- Decision controls block unsafe actions in the incomplete, conflicting, and high-value scenarios.
- Correction/source-resolution and human escalation paths are implemented.
- Browser-local audit history records human decisions and reasons.
- Onboarding and responsive layouts are present.
- Dark/light theme support is present.
- Roadmap-only navigation items are labelled as unavailable rather than presented as functional.

### Engineering evidence

- GitHub Actions previously passed TypeScript typecheck, production build, and five Playwright browser interaction tests for the fifth-scenario release.
- PR #6 corrected three stale “4 cases” labels in the header, sidebar, and trust-score explanation. Its Vercel preview reached READY and the PR was merged.
- The merge commit is `4052cffa282eb52c1c0a3b762dc8a5c87d45382b`.
- A new production Vercel deployment for that merge was observed in BUILDING state. It must reach READY and the public alias must be checked before claiming final deployment parity.

### Important product boundary

The prototype uses deterministic fixtures and browser local storage. It does not have live AI inference, real ticketing/billing/policy integrations, server-side persistence, user authentication, role enforcement, or compliance-grade audit storage. The demo trust/readiness indicator is a local illustrative calculation, not a production trust metric.

## Part D — Remaining gaps and required actions

### Critical — before final submission

1. **Verify latest production deployment.**  
   - Why: a successful build does not by itself prove the public alias serves the latest UI.  
   - Needed: Vercel deployment for merge commit `4052cff` must reach READY; open https://proofline-red-eta.vercel.app/ in a fresh/private browser and verify the five-case labels and fifth scenario.  
   - User input: none expected unless Vercel build or alias configuration fails.

2. **Complete genuine primary research.**  
   - Why: mandatory A threshold is not met.  
   - Needed: conduct either three genuine ~15-minute interviews or collect at least 15 genuine structured survey responses. Prioritise actual Support Team Leads if retaining that persona. Record anonymised notes and exact quotes with consent.  
   - User input: real access to participants and the actual sessions/responses. This cannot be fabricated or completed by repository automation.

3. **Complete hands-on competitor teardown.**  
   - Why: mandatory B asks for two realistic tasks tested across two tools.  
   - Needed: perform a second realistic task in Intercom Fin and two realistic tasks in Zendesk AI Agents; record observed steps, friction, trust-break moments, and genuine screenshots.  
   - User input: access to relevant product accounts/trials and permission to test.

### Important — improves credibility

4. **Run two-person external usability sessions.** Use the documented protocol; observe two participants completing first-use and risk scenarios. Record actual friction and iterate only on observed issues. Do not substitute developer walkthroughs for participant testing.
5. **Manually inspect all core journeys on desktop and mobile.** Automated tests cover five critical flows but are not a comprehensive accessibility, browser, or responsive-device audit.
6. **Verify all final links in a signed-out browser.** Confirm both public repositories and the live prototype open without login.

### Optional

7. Add a third competitor only if genuine access and time permit.
8. Add additional screenshots only when they show actual product behaviour; do not imply they are participant or competitor evidence.

## Part E — Verification evidence and limitations

### Verified through connected GitHub / Vercel records

- Proofline Vercel project exists and is linked to GitHub repository `Arunav0207/Proofline`.
- Production domain `proofline-red-eta.vercel.app` is attached to the `proofline` project and marked verified.
- Production deployment for commit `d9ea15d` reached READY.
- PR #6 preview deployment for commit `5e420d7` reached READY.
- PR #6 merged successfully; merge SHA `4052cffa282eb52c1c0a3b762dc8a5c87d45382b`.
- Production deployment for merge commit `4052cff` was BUILDING when checked. The current deployment state and public-page check are recorded in the verification addendum at the top of this report.

### Previously recorded CI evidence

GitHub Actions run 52897397127 passed dependency installation, TypeScript typecheck, production build, Chromium setup, and seven Playwright end-to-end tests covering dependency installation, TypeScript typecheck, production build, Playwright runner setup, Chromium installation, and five end-to-end tests. The tests covered clear-case approval, unclear-input manual review, policy-conflict source resolution/correction, high-value escalation, and missing exception-policy fallback.

### Not executed or not independently verified in this audit

- No fresh local clone/build command was run during this audit.
- No fresh full Playwright run was run after the copy-only PR #6 change.
- No comprehensive manual browser console, accessibility, or mobile device matrix was run.
- No formal security/penetration test was run.
- No real participant usability sessions were run.
- No production metrics or AI quality results exist.
- The post-merge production deployment was still BUILDING at last Vercel check.

## Part F — Final recommendations

Priority order:

1. Confirm the post-merge production deployment reaches READY and verify the public alias shows all five cases and the Proof Gap, and correct the stale “4 cases” labels.
2. Complete the primary research threshold with real target-persona participants.
3. Finish the hands-on two-tool/two-task competitor teardown with screenshots.
4. Run two-person usability tests and document actual iterations.
5. Perform a final signed-out link check and a manual desktop/mobile smoke test.

**Readiness decision:** The deterministic prototype is implemented and has meaningful automated test evidence. The assignment is **not fully submission-ready against the stated rubric** because mandatory primary research and competitive hands-on evidence remain incomplete. Deployment parity after the latest merge also requires final verification. Do not describe the submission as fully compliant until those items are resolved.
