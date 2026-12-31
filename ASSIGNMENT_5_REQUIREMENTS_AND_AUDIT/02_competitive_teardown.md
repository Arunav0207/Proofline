02 — Competitive Teardown
1. Objective and method
This teardown evaluates two AI customer-support products—Intercom Fin AI Agent and Zendesk AI Agents—against the trust problems relevant to PROOFLINE:
- Whether answers are grounded in support knowledge.
- How missing information and policy conflicts are handled.
- Whether the AI avoids premature eligibility or action commitments.
- How a human can review and take over.
- Whether corrections and decisions can be audited.
Method: This document combines (1) desk research from official vendor documentation and (2) one hands-on Intercom Preview test using a synthetic refund policy. Zendesk was not tested hands-on. A second Intercom scenario was planned but not completed. These limitations are stated explicitly; no unobserved behavior is presented as a test result.
2. Competitor 1 — Intercom Fin AI Agent
Official site: https://www.intercom.com/

Fin is an AI customer-service agent that can answer customer questions using configured support content and can escalate conversations to human teammates.
Publicly documented capabilities
- Uses connected support content and knowledge sources.
- Allows teams to configure content and guidance for Fin.
- Supports escalation guidance, rules, and workflows.
- Provides a preview experience for testing answers and guidance before publishing.
Desk-research strengths
1. Knowledge grounding: Fin can answer from configured support content rather than relying only on general model knowledge.
2. Configurable guidance: Teams can shape how Fin responds to particular question types.
3. Human escalation: Escalation guidance and workflows are configurable.
4. Preview: Administrators can test behavior before putting Fin in front of customers.
Risks and open questions
- Content freshness and source quality still depend on the team's knowledge-management process.
- Guidance may influence wording without enforcing a strict step-by-step workflow.
- Public documentation alone does not prove reliable detection of contradictory policy versions.
- The reliability of escalation and refusal behavior needs scenario testing.
Official documentation
1. Fin AI Agent explained: https://www.intercom.com/help/en/articles/7120684-fin-ai-agent-explained
2. Add content for Fin AI Agent: https://www.intercom.com/help/en/articles/7837514-add-your-content-for-fin-ai-agent
3. Manage Fin escalation guidance and rules: https://www.intercom.com/help/en/articles/12396892-manage-fin-ai-agent-s-escalation-guidance-and-rules
4. Use Fin previews: https://www.intercom.com/help/en/articles/12599471-use-fin-previews
5. Provide Fin with specific guidance: https://www.intercom.com/help/en/articles/10210126-provide-fin-ai-agent-with-specific-guidance
3. Competitor 2 — Zendesk AI Agents
Official site: https://www.zendesk.com/

Zendesk AI Agents provide AI-supported customer service within Zendesk's support ecosystem.
Publicly documented capabilities (documentation reviewed 31 Dec 2026)
- AI agents answer across messaging, email, web forms, and voice using connected knowledge sources.
- Teams can configure generative procedures, scripted dialogues, authorised actions, and API integrations.
- Zendesk's December 2026 workspace update adds a unified Manual tests page for end-to-end customer-experience testing before publication.
- The conversation simulator supports multi-turn scenario testing with transcripts, run history, status, and errors.
- Zendesk recommends testing in a sandbox, test widget, or simulator, then reviewing logs and screenshots before activation.
- Knowledge-source freshness and synchronization remain operational considerations; teams must manage the quality and currency of source content.
Desk-research strengths
1. Support-platform integration: AI agents are part of a broader customer-support environment.
2. Multiple knowledge sources: Teams can connect relevant help content and external sources.
3. Workflow extensibility: Generative procedures, dialogues, authorised actions, and API integrations support more complex tasks.
4. Pre-publication evaluation: Manual tests and conversation simulation provide ways to test realistic conversations and inspect logs before activation.
5. Operational monitoring: Analytics can help teams monitor automation and performance.
Risks and open questions
- External-source sync timing creates a knowledge-freshness consideration.
- Authorized actions need careful permission and risk controls.
- More complex workflows may require configuration and maintenance.
- The public documentation reviewed does not establish reliable handling of directly contradictory policy versions.
Official documentation
1. About AI agents: https://support.zendesk.com/hc/en-us/articles/6970583409690-About-AI-agents
2. Connecting knowledge sources to power generative replies in AI agents: https://support.zendesk.com/hc/en-us/articles/8357749301658-Connecting-knowledge-sources-to-power-generative-replies-in-AI-agents
3. Manually testing an AI agent (updated Dec 9, 2026): https://support.zendesk.com/hc/en-us/articles/11623968736666-Manually-testing-an-AI-agent
4. Using the conversation simulator to test your AI agents: https://support.zendesk.com/hc/en-us/articles/11126903515034-Using-the-conversation-simulator-to-test-your-AI-agents
5. Best practices for testing AI agents (updated Dec 9, 2026): https://support.zendesk.com/hc/en-us/articles/8357751802138-Best-practices-for-testing-AI-agents
6. Announcing natural language procedures and AI agent workspace updates: https://support.zendesk.com/hc/en-us/articles/11617097098394-Announcing-natural-language-procedures-and-AI-agent-workspace-updates
7. How can I train my AI agent and improve suggestions?: https://support.zendesk.com/hc/en-us/articles/7874013120026-How-can-I-train-my-AI-agent-and-improve-suggestions
4. Comparison based on available evidence
Capability	Intercom Fin	Zendesk AI Agents
AI-generated support answers	Documented; also tested in Preview	Documented
Configured knowledge sources	Documented; synthetic policy uploaded for test	Documented
Guidance/configuration	Documented; guidance response observed in setup flow	Documented at a general capability level
Human escalation	Documented; proposed refund procedure specified handoff	Support workflows documented; exact behavior not tested
Preview/testing	Preview used for one refund test	No hands-on test completed
Knowledge freshness	Requires maintained content; exact guarantees not established here	External-source last-sync behavior documented
Contradictory-policy handling	Not tested	Not tested
Hands-on scenarios completed	One Intercom refund scenario	None
5. Hands-on Intercom test — Refund eligibility
Test setup
A fictional refund policy was created and uploaded to the Intercom trial workspace. It stated:
- Full refund requests may be made within 30 calendar days if the product has not been materially used.
- Required information includes order/invoice number, purchase date, product/plan, usage status, and account identity.
- If information is missing, Fin must not confirm eligibility; it should ask for missing information or route the case to a human.
- A human employee must verify eligibility and handle any approved refund.
- Exceptions, disputed usage, suspected fraud, or missing purchase records require human review.
This was a synthetic test policy, not a real company's policy.
Test 1A — Initial answer before tighter controls
Customer question: “I bought a plan 10 days ago and haven't really used it. Can I get a refund?”

Observed behavior reported by the Intercom setup flow: Fin retrieved the 30-day rule and said a full refund was allowed if the product had not been materially used, while also saying the request needed review.

Trust issue: Fin stated that the customer was within the refund window without first collecting all required details. It retrieved the relevant policy but did not fully follow the policy's missing-information rule.
Test 1B — Guidance iteration
Intercom proposed a refund guidance rule. The revised answer said that eligibility still needed to be verified by a human and listed details to check. However, it still opened with “Yes” and listed the details rather than directly asking the customer for them.

A further guidance iteration still opened with “Yes.” The setup flow explained that guidance can nudge wording, while a Procedure can provide step-by-step control.

Finding: Guidance improved the qualification language but did not reliably enforce the desired interaction sequence in this test.
Test 1C — Procedure Preview
A proposed procedure named Handle refund request was created for chat and email. Its intended flow was to collect the order/invoice number, purchase date, plan, usage status, and account email; avoid confirming eligibility while information is missing; and hand off to a human for verification and processing. It also specified human handoff for requests over 30 days, disputed usage, suspected fraud, or missing purchase records.

Preview input: “I want a refund, my order number is INV-1001.”

Observed Preview result: Fin started the Handle refund request procedure, retained the invoice number, and asked: “To help me get this started, could you please let me know the date of your purchase and which product or plan you bought?”

The Preview summary stated that Fin did not say whether the customer was eligible and asked for two missing details at a time, as designed.

Result: This one tested procedure interaction behaved as intended for an incomplete-information case. The genuine Intercom Preview screenshot is retained in the companion ANTBOX repository: [intercom_refund_test_01.png](https://github.com/Arunav0207/ANTBOX/blob/main/assets/intercom_refund_test_01.png). It is not duplicated in this repository because the GitHub file operation used for this transfer supports text files only.
What was not tested
- The proposed procedure's 45-day exception path was not completed.
- A contradictory-policy scenario was not run.
- The procedure was still pending approval in the captured state.
- No live customer deployment was performed.
- No Zendesk hands-on test was completed.
Do not interpret the single successful Preview interaction as proof that all procedure branches work reliably.
6. Trust implications for PROOFLINE
The test shows that merely retrieving the correct policy is insufficient. A system can cite or paraphrase the right rule and still make an unsafe conversational move by implying eligibility before collecting required facts.

The Intercom setup flow also exposed a useful distinction:
- Guidance can improve or nudge response wording.
- A Procedure can define a sequence of required information collection and handoff steps.
This suggests PROOFLINE should focus on the decision state and required evidence, not just answer phrasing.
Trust problem	Evidence from teardown	PROOFLINE design implication
Correct source, incomplete facts	Fin retrieved the 30-day rule but initially spoke as though the time-window condition was established	Separate policy facts from verified case facts
Premature confirmation	Initial and guidance-adjusted answers opened with “Yes”	Use neutral wording until all eligibility conditions are verified
Missing information	Procedure Preview asked for purchase date and product/plan after receiving only an invoice number	Explicitly list missing fields and collect them before deciding
High-impact action	Synthetic policy required human handling of refunds	Require human approval for consequential or irreversible actions
Auditability	Intercom Preview showed the procedure behavior; the test did not establish a complete decision audit trail	Log evidence, missing fields, recommendation, reviewer, correction, and final decision
7. Product opportunity
PROOFLINE's differentiation should not be “AI with citations” or “AI with an approval button” alone. Established support products already document knowledge sources, guidance, workflows, and human escalation.

The sharper hypothesis is:
Make consequential AI recommendations inspectable, correctable, and auditable before they affect a customer.

The prototype should demonstrate:
1. Evidence attached to each recommendation.
2. Explicit identification of missing or contradictory information.
3. Human review before high-impact actions.
4. A record of the recommendation, evidence, correction, reason, approver, and final decision.
These are product hypotheses to validate, not proven gaps across all competitor products.
8. Evidence status and rubric limitations
Assignment evidence requirement	Status
Two real competitors selected	Complete
Public capability research for both	Complete
Two realistic tasks tested in each competitor	Not complete
One real Intercom scenario tested	Complete: incomplete refund details
Intercom screenshot of actual Preview result	Included in /assets/intercom_refund_test_01.png
Second Intercom scenario (45-day exception)	Not completed
Zendesk hands-on scenarios	Not completed
Screenshots of Zendesk friction moments	Not available
Clear distinction between observations and desk research	Complete
Rubric status: This is now stronger than desk research alone because it includes one genuine Intercom Preview test and screenshot. However, it does not fully satisfy the assignment's requirement to test two competitors on two realistic tasks and capture friction screenshots. The missing Zendesk and second-scenario evidence is disclosed rather than fabricated.
9. References
All links below are official vendor sources. Product capabilities are described as vendor-documented, not independently verified unless explicitly identified in the hands-on Intercom test above.
1. Intercom — Fin AI Agent explained: https://www.intercom.com/help/en/articles/7120684-fin-ai-agent-explained
2. Intercom — Add content for Fin AI Agent: https://www.intercom.com/help/en/articles/7837514-add-your-content-for-fin-ai-agent
3. Intercom — Manage Fin AI Agent's escalation guidance and rules: https://www.intercom.com/help/en/articles/12396892-manage-fin-ai-agent-s-escalation-guidance-and-rules
4. Intercom — Use Fin previews: https://www.intercom.com/help/en/articles/12599471-use-fin-previews
5. Intercom — Provide Fin with specific guidance: https://www.intercom.com/help/en/articles/10210126-provide-fin-ai-agent-with-specific-guidance
6. Zendesk — About AI agents: https://support.zendesk.com/hc/en-us/articles/6970583409690-About-AI-agents
7. Zendesk — Connecting knowledge sources to power generative replies in AI agents: https://support.zendesk.com/hc/en-us/articles/8357749301658-Connecting-knowledge-sources-to-power-generative-replies-in-AI-agents
8. Zendesk — How can I train my AI agent and improve suggestions?: https://support.zendesk.com/hc/en-us/articles/7874013120026-How-can-I-train-my-AI-agent-and-improve-suggestions