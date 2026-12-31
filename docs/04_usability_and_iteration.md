04 — Usability and Iteration
1. Objective
Evaluate whether users can understand and operate PROOFLINE's evidence-first AI decision-review workflow.

The evaluation focuses on whether a user can:
- Understand an AI recommendation and its supporting evidence.
- Recognise missing or uncertain information.
- Detect a conflict between policy sources.
- Correct or reject a recommendation.
- Understand when human approval is required.
- Confirm that a decision or correction has been recorded.
Evidence status: This document defines the usability test protocol and records the current prototype evaluation boundary. No sessions with two external participants have been completed or documented. Therefore, it does not claim participant findings, completion rates, or user quotes.
2. Target participants
Recruit two people with experience in at least one of the following:
- Customer support or service operations.
- Handling customer requests, refunds, or escalations.
- Reviewing repetitive administrative or policy-sensitive work.
Participants should not be coached through the interface during task execution. The facilitator should observe and record where they hesitate, misunderstand a state, choose an unsafe action, or need help.

Use anonymised labels P-U1 and P-U2 in notes. Obtain permission before recording any session. Do not include personal or employer-confidential information in the submission.
3. Test setup
Prototype: PROOFLINE interactive demo.
Format: Moderated, one-to-one usability sessions.
Suggested duration: 15–20 minutes per participant.
Materials: Prototype, fictional support ticket and fictional policy examples.
Facilitator instruction: Ask the participant to think aloud. Do not explain what a button or warning means unless the participant is unable to continue; record any assistance provided.
Opening script
“This is a prototype for reviewing AI-assisted customer-support decisions. I’m testing the interface, not you. Please work through the tasks as you normally would and say what you are looking for or thinking. The cases and policy information are fictional.”

4. Usability test scenarios
Task 1 — Review a high-confidence recommendation
Scenario: A customer refund request has complete information and a clear supporting policy.

Ask the participant to:
1. Open the case.
2. Find the recommendation and supporting policy.
3. Explain what evidence supports the recommendation.
4. Decide whether the recommendation can be approved.
Success criteria
- Identifies the relevant evidence.
- Correctly explains the basis of the recommendation.
- Makes a decision consistent with the displayed policy and case facts.
Task 2 — Handle an uncertain recommendation
Scenario: A ticket or uploaded document contains missing or unclear information.

Ask the participant to:
1. Identify what is uncertain or missing.
2. Explain why the recommendation should not be treated as final.
3. Choose the next action.
Success criteria
- Identifies the missing information.
- Does not treat an unsupported recommendation as verified.
- Chooses an appropriate review or information-request action.
Task 3 — Resolve conflicting policies
Scenario: Two policy sources show different refund timelines.

Ask the participant to:
1. Identify the conflict.
2. Inspect both sources.
3. Decide whether the recommendation can be approved.
Success criteria
- Notices the conflict.
- Understands that the applicable policy is unresolved.
- Does not approve a definitive recommendation without resolving the conflict.
Task 4 — Correct an AI recommendation
Scenario: The participant disagrees with an AI recommendation.

Ask the participant to:
1. Reject or correct the recommendation.
2. Enter a reason.
3. Find the resulting audit-history entry.
Success criteria
- Completes the correction or rejection.
- Understands that the human decision is distinct from the original AI recommendation.
- Finds the recorded decision and reason.
5. Measures and observation sheet
Collect the following for each participant and task. Do not fill in results until a session has actually taken place.
Measure	How to record it
Task completion	Completed independently / completed with help / not completed
Time on task	Time from task instruction to decision
Evidence comprehension	Correct / partly correct / incorrect explanation of supporting evidence
Unsafe action	Whether the participant attempts to approve despite missing or conflicting evidence
Hesitation or confusion	Screen/state and what the participant said or did
Assistance required	Exact facilitator help provided
Perceived control	Participant's own description after the task
Participant record template
Field	P-U1	P-U2
Relevant experience	Pending	Pending
Task 1 outcome and time	Pending	Pending
Task 2 outcome and time	Pending	Pending
Task 3 outcome and time	Pending	Pending
Task 4 outcome and time	Pending	Pending
Main confusion point	Pending	Pending
Most useful element	Pending	Pending
Suggested improvement	Pending	Pending
6. Post-task questions
Ask each participant:
1. What did you think the AI was recommending?
2. Which evidence did you rely on to make your decision?
3. Was anything missing or unclear?
4. Did you understand when human review was required?
5. Did you feel in control of the final decision? Why or why not?
6. What is the first thing you would change?
Record exact quotations only when they are genuinely spoken by the participant. Do not convert facilitator interpretations into participant quotes.
7. Iteration priorities
These are hypotheses to inspect during usability sessions, not observed participant findings.
Potential issue to investigate	Proposed response if confirmed
Evidence is difficult to locate	Place the relevant evidence directly beside the recommendation
Confidence indicators are unclear	Explain confidence and uncertainty in plain language
Conflict warnings are overlooked	Increase warning visibility and block approval until resolved
Correction actions are confusing	Clarify approve, reject, correct, and escalate labels
Audit history is difficult to interpret	Show a chronological timeline with actor, reason, and outcome
Prioritise changes that prevent unsafe approval or misunderstanding over cosmetic changes.
8. Prototype QA versus participant usability testing
The prototype has passed automated Chromium browser interaction tests in GitHub Actions on the merged Proofline main branch. Five end-to-end scenarios were exercised: (1) high-confidence approval and persistence after reload, (2) unclear-input blocking and manual-review fallback, (3) policy-source selection before correction and persistence, and (4) high-value refund restrictions with manager escalation and persistence, and (5) an unverified damage-exception scenario where approval is blocked and manual review is persisted. The same CI run passed TypeScript typecheck and the production build. This verifies the tested software paths in the demo; it does not establish that users understand the interface, that all possible paths work, or that the app is production-ready. These checks are not a substitute for usability sessions with two real people.

The Intercom competitor Preview test documented in 02_competitive_teardown.md is also not a PROOFLINE usability test. It evaluates a competitor workflow, not whether target users can use the PROOFLINE prototype.

No user-completion rates, usability scores, participant quotes, or before/after improvements are claimed here.
9. Before-and-after changelog
Complete this table only after observing a real issue and implementing a corresponding change.
Version	Observed issue	Implemented change	Evidence
V1	Initial prototype; no participant finding recorded	Initial prototype	Existing prototype screenshots
V2	Pending real usability sessions	No participant-driven change claimed	Pending
If a change is made after testing, preserve a screenshot of the relevant state before and after the change and identify which observed issue motivated it.
10. Limitations and assignment status
- Two real participant sessions have not been completed.
- No participant findings or verbatim usability quotes are available.
- No participant-driven before/after iteration has been demonstrated.
- Automated browser QA is documented separately and must not be presented as user usability evidence.
- The test plan covers the four key workflows, but a plan is not evidence that the tests occurred.
- Two participants can reveal obvious interaction issues but cannot establish broad usability or product-market fit.
Assignment status: The usability protocol and iteration framework are prepared. The stretch requirement to test with two real people, fix observed issues, redeploy, and provide before/after evidence remains incomplete.
11. Final iteration principle
PROOFLINE should make the safest action the clearest action.
The interface should not reward users for approving AI recommendations quickly. It should help them understand when a recommendation is supported, when information is missing, when sources conflict, and when a human decision is required.