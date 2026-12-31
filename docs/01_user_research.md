01 — User Research
1. Research Objective
Understand why customer-support professionals may lose trust in AI-powered workflow tools, particularly when AI produces confident but incorrect recommendations involving refunds, complaints and escalations.

The research investigates:
- What causes AI-related trust failures?
- How do support professionals verify AI recommendations?
- What happens when AI produces an incorrect recommendation?
- What makes AI recommendations more reliable?
- How can AI reduce workload without removing human control?
2. Target Persona
Primary persona: Customer Support Team Leads.

Workflow: Reviewing customer complaints, refund requests and escalation tickets.

Key responsibilities:
- Maintaining response quality.
- Handling complex customer complaints.
- Reviewing refund and escalation decisions.
- Monitoring support-agent performance.
- Ensuring company policies are followed.
Persona relevance note: The available primary respondent identified their role as Customer Support Representative / Agent, not Team Lead. Their response is relevant to frontline support workflows, but it does not directly validate the selected Team Lead persona. This is an important limitation.
3. Research Methodology
The research uses three evidence categories:
1. Primary survey response collected through Google Forms.
2. Secondary research from academic and industry publications.
3. A separately labelled synthetic scenario dataset used to explore potential user problems.
Primary research sample: 1 genuine survey response was available in the exported response file reviewed for this report. The assignment asks for either three genuine interviews of approximately 15 minutes each or at least 15 genuine structured survey responses. Therefore, the primary-research requirement is not met.

The synthetic dataset contains 15 hypothetical scenarios. These are not counted as primary research participants or responses.
4. Primary Research Findings
4.1 Respondent profile
Field	Anonymised response
Participant ID	P01
Reported role	Customer Support Representative / Agent
Customer-support experience	1–2 years
AI-powered customer-support tools used	ChatGPT; Zendesk AI; Microsoft Copilot
Frequency of AI use	Yes, occasionally
Privacy treatment	Direct identifiers are excluded from this report
The respondent's role and experience are included because they help assess relevance to the selected workflow. No name, email address or other direct identifier is reproduced.
4.2 Anonymised research notes
P01 — Frontline customer-support representative
- AI usage: Has occasionally used AI-powered tools in customer-support work, including ChatGPT, Zendesk AI and Microsoft Copilot.
- Reported reliability issue: Has encountered incorrect information, outdated company policies, incorrect refund or escalation recommendations, missing customer context and inconsistent answers.
- Verification behaviour: Checks company policies or documentation when reviewing an AI recommendation.
- Response to an incorrect recommendation: Would correct the recommendation and continue using AI, rather than automatically abandoning the tool.
- Trust requirements: Wants sources shown for recommendations, explanations of recommendations, visible uncertainty or missing information, the ability to correct AI recommendations, a record of AI mistakes and corrections, and human approval for sensitive decisions.
- Adoption risk: Repeated confident errors are a reason to stop using the tool. The respondent said that having to double-check every response could make AI more of a burden than a useful tool.
- Specific incident: An AI-generated refund response included a timeline that did not match company policy. The respondent checked the policy document and corrected the response before sending it.
- Perceived value: AI saved time in drafting, but the incorrect policy detail reduced confidence in relying on the response without verification.
4.3 Verbatim participant quotations
The following quotations are reproduced from P01's submitted survey answers. They have not been rewritten.
“The biggest reason would be repeatedly receiving incorrect answers with high confidence. If I have to double-check every response before sending it to a customer, it becomes more of a burden than a useful tool.”

“I once used an AI tool to prepare a response to a customer asking about a refund. The response was well-written, but it included a refund timeline that did not match the company's actual policy. I had to check the policy document and correct the response before sending it.”

“The tool saved time in drafting, but the incorrect information made me realise that AI recommendations should always be supported by reliable sources.”

Attribution: P01, Customer Support Representative / Agent, 1–2 years of customer-support experience; Google Forms response export reviewed for this report.
4.4 Directly supported observations
The single response directly supports these limited observations:
1. At least one frontline support professional in this sample has encountered an AI-generated refund timeline that did not match company policy.
2. The respondent checked the company policy and corrected the response before sending it.
3. The respondent values source visibility, explanations, uncertainty indicators, correction controls, correction history and human approval for sensitive decisions.
4. The respondent identifies repeated confident errors and repeated manual verification as reasons AI could become a burden.
5. The respondent sees a productivity benefit in AI drafting, but that benefit is weakened when factual claims require correction.
These are observations from one respondent. They must not be generalised to all support professionals.
5. Exploratory Synthetic Dataset
To explore additional possible failure modes, 15 hypothetical customer-support scenarios were developed.

These scenarios are design inputs, not actual participant responses.
Potential failure patterns
Failure pattern	Example scenario	Potential product response
Outdated policies	Incorrect refund timeline	Show current policy sources
Missing context	Inaccurate escalation summary	Display conversation evidence
Hallucinations	Invented product details	Highlight unsupported claims
Verification workload	Repeated manual checks	Display evidence alongside recommendations
Exceptional cases	AI misses special circumstances	Enable human override
Incomplete history	Previous refunds ignored	Include relevant customer history
Conflicting policies	Different policy interpretations	Detect source conflicts
Ambiguous input	Unclear customer message	Request missing information
Misleading confidence	Confident response with incomplete information	Explain uncertainty
Accountability	Recurring AI mistakes are difficult to track	Maintain correction history
Exploratory pattern analysis
The hypothetical scenarios identify five areas worth validating:
1. Evidence traceability.
2. Policy accuracy and consistency.
3. Uncertainty communication.
4. Human approval and correction.
5. Auditability of AI decisions.
These patterns must not be interpreted as measured user preferences or prevalence estimates.
6. Secondary Research
6.1 Academic research on AI hallucinations
Larsen et al. (2025), published in the International Journal of Human–Computer Interaction, studied 274 potential end-users of conversational AI for customer service.

The research examined how hallucinations affect trust, particularly when incorrect information could have negative consequences.

Source: https://doi.org/10.1080/10447318.2025.2580540
6.2 Customer expectations for complex support
A 2026 CMSWire Insights survey commissioned by Zingtree included 1,040 US consumers.

Reported findings included:
- 68% would abandon AI support after two failures or fewer.
- 50% received generic or unhelpful AI answers during their most recent complex support issue.
- 64% reported greater trust when they controlled access to human support.
These are consumer findings, not measurements of customer-support employee behaviour.

Source: https://l5.zingtree.com/blog/complex-customer-support-ai-consumer-survey-2026
7. Evidence Synthesis
Observed or hypothesised problem	Evidence source	Strength and limitation	Product implication
Incorrect AI information	P01's reported refund-timeline incident; academic research	Directly reported by one respondent; not prevalence evidence	Display supporting policy evidence
Confident but unreliable answers	P01 quotation; academic research	Directly reported by one respondent and examined in secondary research	Communicate uncertainty
Incorrect refund information	P01's reported incident	One specific experience	Verify policy before recommendation
Missing customer context	Synthetic exploratory scenarios	Hypothesis only; not validated by primary response	Preserve conversation context
Conflicting policies	Synthetic exploratory scenarios	Hypothesis only; not validated by primary response	Flag policy conflicts
Difficult human handoffs	Secondary consumer research	Consumer-side evidence, not employee workflow evidence	Preserve context during escalation
Recurring AI mistakes	Synthetic exploratory scenarios and P01's requested correction history	P01 expresses a desired feature; recurring team-level pattern is not established	Maintain decision history
8. Assumptions and Evidence-Based Reassessment
The available sample is too small to claim that two assumptions have been conclusively disproved across the target market. The following table therefore distinguishes an assumption that is directly challenged by P01 from a broader hypothesis that remains unvalidated.
Initial assumption	Evidence from actual respondent	Reassessment	Product decision
A fluent, well-written AI response is sufficiently reliable to use.	P01 described a well-written refund response that contained a timeline inconsistent with company policy. The respondent checked the policy and corrected the response.	Challenged by direct evidence. Fluency did not establish policy accuracy in this reported case. One response cannot establish how common this is.	Do not treat writing quality or model confidence as proof of correctness. Show the supporting policy source beside the recommendation.
AI errors are mainly a content-quality problem that can be fixed by generating a better answer.	P01 reported that repeated confident errors create extra verification work and requested source visibility, explanations, uncertainty indicators, correction controls, correction history and human approval for sensitive decisions.	Broadened by direct evidence. The reported problem includes verification effort and lack of control, not only incorrect wording. The relative importance of each factor remains unvalidated.	Design PROOFLINE around inspectability and human correction, not answer generation alone.
Important: These are evidence-based reassessments from one genuine response, not claims that the assumptions have been statistically disproved. Further primary research is required to validate them with the selected Team Lead persona.
9. Demonstrated Before-and-After Research Decisions
Before the response	Evidence discovered in P01's response	After the response
Treat a polished AI-generated customer response as the main useful output.	P01 described a polished refund response containing an incorrect policy timeline.	PROOFLINE should show the applicable policy source beside the recommendation so the user can verify the factual basis.
Focus primarily on improving generated answer quality.	P01 said repeated confident errors and the need to double-check every response can make AI a burden.	PROOFLINE should expose uncertainty and make correction and human review part of the workflow.
Treat correction as an exceptional edge case.	P01 explicitly requested the ability to correct AI recommendations and maintain a record of mistakes and corrections.	Include a correction action and decision history in the prototype.
Assume AI drafting value is enough to sustain trust.	P01 reported that AI saved drafting time, but the incorrect refund timeline required manual policy checking and correction.	Evaluate usefulness alongside evidence verification effort and error handling, not drafting speed alone.
These are documented changes to the product direction based on P01's actual account. They are qualitative design decisions, not proof that the changes will improve adoption across a larger user population.
10. Product Implications
The primary response and secondary research support the following product hypotheses:
1. AI should show the exact policy or conversation evidence supporting its recommendation.
2. AI should identify missing or conflicting information.
3. Sensitive decisions should require human approval.
4. Corrections should be recorded so teams can identify recurring AI failures.
5. Product evaluation should measure verification effort and the handling of incorrect recommendations, not just response speed.
The synthetic scenarios provide additional design inputs, but they do not independently validate these hypotheses.
11. Research Limitations
The primary research export reviewed for this report contains one genuine survey response.

This is substantially below the assignment requirement of either three genuine interviews of approximately 15 minutes each or at least 15 genuine structured survey responses.

Additional limitations:
- P01 is a Customer Support Representative / Agent, not a Customer Support Team Lead. The response is relevant to frontline support work but does not directly validate the selected primary persona.
- One response cannot establish prevalence, representativeness or consensus.
- The synthetic dataset contains hypothetical scenarios and cannot be counted as participant evidence.
- Secondary consumer research provides context but does not replace direct research with support employees or team leads.
- The assumptions in Section 8 are challenged or broadened by one response; they are not conclusively disproved across the target segment.
Further research should validate:
- Whether team leads share these concerns.
- Which errors create the greatest operational cost.
- How much verification effort teams currently spend.
- Whether evidence visibility changes trust and adoption.
- Whether correction history is useful in team-level quality management.
12. Preliminary Conclusion
The available evidence does not establish how widespread AI trust failures are among customer-support teams. It does, however, provide one concrete example of a polished AI-generated refund response containing an incorrect policy timeline, and a clear account of the verification and correction work that followed.

The central product opportunity is therefore not simply to make AI generate better answers.

It is to make AI recommendations inspectable, correctable and safe to use.

PROOFLINE aims to help support teams understand what AI recommends, why it recommends it, what evidence supports it and when human intervention is necessary.