05 — Metrics and Experiment
1. Measurement objective
Measure whether PROOFLINE helps customer-support teams make more verified AI-assisted decisions without increasing the risk of incorrect or unauthorised actions.

The prototype is not a production service and does not yet generate reliable live usage telemetry. The metrics below are proposed definitions and targets for a future controlled pilot. They are not observed results.
2. North Star metric
Verified AI-Assisted Decisions per Active Support Team per Week
Definition: The number of support cases in a week where an AI recommendation is reviewed by a human, the supporting evidence is inspected or explicitly acknowledged, and a final human decision is recorded.

Count a decision only if:
- A case has an AI-generated recommendation.
- The reviewer can access the supporting evidence or sees that evidence is missing.
- A human records approve, reject, correct, or escalate.
- The decision event is saved with a timestamp and reviewer identity.
Do not count:
- AI-generated answers that are never reviewed.
- Recommendations with no recorded human outcome.
- Duplicate events for the same case decision.
- Demo interactions from local browser storage as production usage.
Why this metric: It measures useful, accountable AI-assisted work rather than raw AI output volume or automation rate.
3. Supporting metrics
Activation — First Verified Decision Rate
Definition: Percentage of newly onboarded teams that record at least one Verified AI-Assisted Decision within 24 hours of onboarding.

Formula:

Teams with ≥1 verified decision within 24 hours ÷ Teams onboarded × 100

Proposed initial target: 70%.

Interpretation: If activation is low, users may not reach a useful first result quickly or may not understand how to review and record a decision.
Retention — Week-3 Active Team Retention
Definition: Percentage of activated teams that record at least one Verified AI-Assisted Decision during days 15–21 after their first verified decision.

Formula:

Activated teams with ≥1 verified decision on days 15–21 ÷ Activated teams eligible for the Week-3 window × 100

Proposed initial target: 50%.

Interpretation: Week-3 retention tests whether the workflow continues to provide value after initial curiosity. The assignment's 68% Week-3 drop-off is a scenario premise, not a PROOFLINE baseline or measured result.
4. AI guardrail metrics
Guardrail 1 — Human Override Rate
Definition: Percentage of AI recommendations receiving a human correction or rejection.

Formula:

Corrected or rejected AI recommendations ÷ AI recommendations receiving a human decision × 100

Proposed monitoring approach: Segment by case type, policy source, and failure category. Do not automatically treat a high override rate as proof of poor quality: appropriate human correction is a core safety mechanism. A sudden increase or concentration in one scenario should trigger investigation.

Proposed alert: Investigate if the rate rises by more than 10 percentage points from the established pilot baseline, or if a single failure category shows a sustained increase. This is a proposed operational trigger, not a validated threshold.
Guardrail 2 — Silent Error Rate
Definition: Percentage of AI recommendations that contain a material factual or policy error, are not corrected or flagged by the user during the workflow, and are later found to be wrong by an independent audit.

Formula:

Audited recommendations with an unflagged material error ÷ All recommendations independently audited × 100

Proposed target: Below 2%.

Measurement method:
- Randomly sample completed recommendations.
- Have a qualified reviewer compare each recommendation against the applicable source policy and case facts.
- Label material errors using a predefined rubric.
- Compare audit findings with the user-visible correction/flag history.
- Report the numerator, denominator, sample period, and confidence interval.
Important: A low user override rate is not evidence of accuracy. Silent errors require independent review because users may fail to notice them.
5. Experiment — Shadow Mode to Assisted Review
Hypothesis
If PROOFLINE exposes evidence, missing information, policy conflicts, and human decision controls, support professionals will be able to verify AI recommendations with less effort while maintaining a low rate of unflagged material errors.
Stage 1 — Shadow Mode
Purpose: Evaluate recommendation quality without allowing the AI to affect customer outcomes.

Workflow:
- AI processes a copy of eligible support cases.
- Recommendations and evidence are recorded for internal review only.
- Human agents continue the existing support process.
- A qualified reviewer independently audits sampled AI recommendations.
Time window: Complete the initial Shadow Mode assessment within 30 calendar days. If the required sample or case mix is not reached, remain in Shadow Mode and extend the assessment; do not lower the sample or safety thresholds to meet the calendar target.

Exit conditions to Assisted Review:
- At least 150 eligible recommendations have been independently audited across a representative case mix, with the audit window and exclusions reported.
- At least 95% meet the predefined evidence-and-policy correctness rubric.
- Zero silent material errors are observed in the 150-case gate sample. With zero errors in 150 independent audits, the rule-of-three approximation gives an upper 95% bound of about 2%; this is a screening bound, not a guarantee of future performance.
- No critical safety failure is observed.
- Missing-information and conflict cases are routed to review rather than receiving unsupported definitive answers.
- Audit records are complete enough to reconstruct the recommendation and final decision.
Stage 2 — Assisted Review
Purpose: Allow support professionals to use PROOFLINE recommendations while retaining final decision authority.

Workflow:
- AI recommendations and supporting evidence are visible to the human reviewer.
- The reviewer approves, rejects, corrects, or escalates.
- High-impact actions remain subject to authorised human approval.
- All decisions and corrections are recorded.
- A sample of decisions continues to receive independent audit.
Proposed monitoring window: Two weeks initially, with weekly safety review.
Stage 3 — Selective automation (not part of the first sprint)
Consider only low-risk, reversible actions after sufficient evidence. High-value refunds, policy conflicts, unclear inputs, and other high-impact actions remain human-controlled unless separately validated and authorised.
6. Ship-or-kill decision rule
Ship to Assisted Review only if all conditions are met
1. At least 150 eligible recommendations have been independently audited across representative clear, incomplete, conflicting, and high-impact cases within the approved Shadow Mode assessment window.
2. Evidence-and-policy correctness is at least 95%.
3. Zero silent material errors are observed in the 150-case gate sample (approximate one-sided 95% upper bound of 2% using the rule of three).
4. No critical safety failure has occurred.
5. Required missing-information and conflict cases are safely blocked or routed.
6. Human approval and override controls work as specified.
7. Audit records are complete and traceable.
Hold / do not ship if any condition fails
- Keep the system in Shadow Mode.
- Identify the failure category and affected workflow.
- Fix the underlying issue.
- Re-run the relevant scenario tests and independent audit.
- Do not relax a safety threshold merely to reach the sample target.
Kill or roll back the pilot if
- A critical unauthorised action occurs.
- A material policy error reaches a customer without being flagged.
- Human approval can be bypassed for a high-impact action.
- Audit records cannot reconstruct who made the final decision and why.
A “kill” decision means stopping the affected AI workflow, preserving logs for investigation, and reverting to the existing human process.
7. Sample-size logic and limitations
The 150-audit gate is an initial operational screening threshold, not proof of production-grade reliability. If zero silent errors are observed in 150 independent audits, the approximate one-sided upper 95% confidence bound for the true error rate is about 2% (rule-of-three approximation). This approximation assumes independent, representative observations; clustering by team, policy, or case type weakens the inference. Any observed silent error requires investigation and a larger sample rather than treating the original gate as passed.

To make a stronger claim that the silent error rate is below 2%, the team needs a larger sample and an appropriate confidence interval. The exact sample size depends on the desired confidence level, acceptable error bound, expected error rate, and case mix.

Proposed pilot design:
- Start with a 100-audit operational screen, then continue to at least 150 independent, representative audits before considering the statistical screening gate.
- Include representative clear, incomplete, conflicting, and high-impact cases.
- Report results by scenario, not only as one aggregate.
- Expand the audit sample if the observed error rate is near the threshold or the confidence interval is too wide.
- Do not treat repeated cases from the same team or same policy template as fully independent without accounting for clustering.
The initial pilot is intended to identify failure modes and operational feasibility, not to prove broad causal impact on retention.
8. Experiment design and comparison
Where operationally feasible, compare teams or time periods using the same eligibility criteria.
Group	Experience	Measurement
Baseline / control	Existing support workflow without PROOFLINE decision review	Verification time, correction rate, sampled material error rate, escalation outcomes
Assisted Review	PROOFLINE evidence and review workflow with human final decision	Same measures plus evidence inspection, override reasons, and audit completeness
Assignment approach: If enough comparable teams are available, randomise at team level to reduce workflow contamination. If the pilot is too small, use a matched or sequential rollout and label findings exploratory.

Primary comparison: Change in median human verification time per eligible case, subject to non-inferior safety performance.

Secondary comparisons: Evidence inspection rate, human override rate, escalation appropriateness, user-reported clarity, and audit completeness.

Do not claim causal impact from a small, non-randomised pilot or from a simple before/after comparison without acknowledging confounders.
9. Event instrumentation
A production implementation should record the following events:
Event	Required properties
case_opened	case ID, team ID, case type, timestamp
recommendation_generated	recommendation ID, case ID, model/version, timestamp
evidence_viewed	recommendation ID, source ID/version, timestamp
missing_information_flagged	recommendation ID, missing field category
policy_conflict_detected	recommendation ID, source IDs/versions
human_decision_recorded	recommendation ID, decision type, reviewer ID, timestamp
recommendation_overridden	recommendation ID, override category, reason
audit_error_found	recommendation ID, error category, severity, auditor ID
case_escalated	case ID, reason category, destination role
Avoid collecting unnecessary customer personal data in analytics events. Use pseudonymous identifiers and access controls.
10. Dashboard specification
A weekly operating dashboard should show:
- Verified AI-Assisted Decisions per Active Support Team.
- First Verified Decision Rate.
- Week-3 Active Team Retention.
- Human Override Rate, segmented by reason.
- Silent Error Rate with audit numerator and denominator.
- Evidence inspection rate.
- Missing-information and policy-conflict frequency.
- High-impact approval compliance.
- Audit-log completeness.
Display proposed targets separately from observed results. Do not populate the dashboard with fabricated or synthetic performance values.
11. Current status
The metrics, definitions, proposed thresholds, and staged rollout logic are specified. No production telemetry, live pilot, or statistically valid performance results have been collected. The prototype's local browser events are not sufficient to calculate these production metrics.

Assignment status: The metrics and ship-or-kill framework are documented. The targets are proposals, not measured outcomes. The pilot and rollout remain unexecuted.
12. Decision principle
PROOFLINE should advance only when evidence quality and human control are demonstrated—not because automation volume is high or a deadline has arrived. Safety failures override growth targets.