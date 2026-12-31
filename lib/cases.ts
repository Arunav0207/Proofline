export type RiskLevel = 'low' | 'medium' | 'high'
export type VerificationStatus = 'verified' | 'unverified' | 'conflict' | 'missing'
export type CaseKind = 'clear' | 'unclear' | 'conflict' | 'high-value'

export interface ReasoningPoint {
  text: string
  sourceIds: string[]
  contextLabel?: string
}

export interface EvidenceSource {
  id: string
  title: string
  section: string
  excerpt: string
  updatedAt: string
  status: VerificationStatus
  version?: string
}

export interface ReviewCase {
  id: string
  label: string
  kind: CaseKind
  ticketId: string
  customer: string
  customerSince: string
  orderId: string
  orderValue: number
  channel: string
  problem: string
  customerMessage: string
  recommendation: string
  reasoning: ReasoningPoint[]
  confidence: number
  risk: RiskLevel
  evidenceAvailable: boolean
  sourceConflict: boolean
  approvalBlockedReason: string | null
  humanRequirement: string
  evidence: EvidenceSource[]
  missingInfo?: string[]
}

export const CASES: ReviewCase[] = [
  {
    id: 'case-a',
    label: 'Clear evidence',
    kind: 'clear',
    ticketId: 'SUP-20481',
    customer: 'Jordan Davis',
    customerSince: 'Mar 2024',
    orderId: '#48291',
    orderValue: 86,
    channel: 'Email',
    problem: 'Damaged item refund request',
    customerMessage:
      'Hi, my ceramic pour-over set arrived with the carafe cracked down the side. The box looked fine from outside. Can I get a refund?',
    recommendation: 'Request a photo of the damage, then review the refund.',
    reasoning: [
      {
        text: 'Order delivered 4 days ago, within the 30-day damaged-goods window.',
        sourceIds: ['ev-a1'],
      },
      {
        text: 'Carrier claim requires at least one photo of the damage before issuing a refund.',
        sourceIds: ['ev-a1'],
      },
      {
        text: 'No prior refund claims on this account in the last 12 months.',
        sourceIds: [],
        contextLabel: 'Account record',
      },
    ],
    confidence: 94,
    risk: 'low',
    evidenceAvailable: true,
    sourceConflict: false,
    approvalBlockedReason: null,
    humanRequirement: 'Single reviewer approval',
    evidence: [
      {
        id: 'ev-a1',
        title: 'Refunds & Returns Policy',
        section: '§4.2 Damaged on arrival',
        excerpt:
          'Items reported as damaged within 30 days of delivery are eligible for a full refund or replacement. The agent must request at least one photo of the damage before issuing the refund so a carrier claim can be filed.',
        updatedAt: '2026-11-18',
        status: 'verified',
        version: 'v3.4',
      },
    ],
  },
  {
    id: 'case-b',
    label: 'Unclear input',
    kind: 'unclear',
    ticketId: 'SUP-20497',
    customer: 'Alex Morgan',
    customerSince: 'Aug 2025',
    orderId: 'Unknown',
    orderValue: 0,
    channel: 'Web form',
    problem: 'Uploaded invoice is unreadable',
    customerMessage:
      'I was charged twice for the same order, invoice attached. Please refund the duplicate.',
    recommendation: 'Cannot determine refund amount. Request a clearer invoice or route to manual review.',
    reasoning: [
      {
        text: 'OCR extracted 38% of the invoice; order number and totals are illegible.',
        sourceIds: ['ev-b2'],
      },
      {
        text: 'No matching duplicate charge could be located without an order number.',
        sourceIds: ['ev-b1', 'ev-b2'],
      },
      {
        text: 'Customer email matches 3 orders in the last 60 days.',
        sourceIds: [],
        contextLabel: 'Account record',
      },
    ],
    confidence: 41,
    risk: 'medium',
    evidenceAvailable: false,
    sourceConflict: false,
    approvalBlockedReason:
      'Approval is blocked. Required inputs are missing, so the recommendation cannot be verified.',
    humanRequirement: 'Clarifying document or manual review',
    missingInfo: ['Order number', 'Invoice total', 'Charge date', 'Payment method (last 4 digits)'],
    evidence: [
      {
        id: 'ev-b1',
        title: 'Billing Disputes Playbook',
        section: '§2.1 Duplicate charges',
        excerpt:
          'Duplicate charges may be refunded once the agent has matched both transactions to the same order ID and confirmed the amounts in the payment processor.',
        updatedAt: '2026-10-02',
        status: 'verified',
        version: 'v2.0',
      },
      {
        id: 'ev-b2',
        title: 'Customer upload: invoice_scan.pdf',
        section: 'Page 1 of 1',
        excerpt: 'INV-0■■■7 · Order #4■■■■ · Total $■■.■■ · Date 1■/■■/2026 · Card ending ■■■■',
        updatedAt: '2026-12-29',
        status: 'missing',
      },
    ],
  },
  {
    id: 'case-c',
    label: 'Policy conflict',
    kind: 'conflict',
    ticketId: 'SUP-20503',
    customer: 'Taylor Reed',
    customerSince: 'Jan 2023',
    orderId: '#47716',
    orderValue: 142,
    channel: 'Chat',
    problem: 'Two policy documents give different refund windows',
    customerMessage:
      'I want to return my unopened blender. I bought it 41 days ago. Your site said I had 45 days.',
    recommendation: 'Possibly eligible for refund. Source policies disagree on the return window.',
    reasoning: [
      {
        text: 'Purchase was 41 days ago, unopened.',
        sourceIds: [],
        contextLabel: 'Order record',
      },
      {
        text: 'Help Center article states a 45-day window; Internal Returns SOP states 30 days.',
        sourceIds: ['ev-c1', 'ev-c2'],
      },
      {
        text: 'Cannot determine which document is authoritative for this order date.',
        sourceIds: ['ev-c1', 'ev-c2'],
      },
    ],
    confidence: 52,
    risk: 'medium',
    evidenceAvailable: true,
    sourceConflict: true,
    approvalBlockedReason:
      'Approval is blocked until a reviewer resolves which policy is authoritative.',
    humanRequirement: 'Conflict resolution by reviewer',
    evidence: [
      {
        id: 'ev-c1',
        title: 'Help Center: Returns & Refunds',
        section: 'Section 3 · Return window',
        excerpt:
          'Unopened items can be returned within 45 days of delivery for a full refund to the original payment method.',
        updatedAt: '2026-09-14',
        status: 'conflict',
        version: 'Public',
      },
      {
        id: 'ev-c2',
        title: 'Internal Returns SOP',
        section: '§1.3 Standard return window',
        excerpt:
          'Standard merchandise may be returned within 30 days of delivery. Exceptions above 30 days require team lead approval.',
        updatedAt: '2026-12-02',
        status: 'conflict',
        version: 'v5.1',
      },
    ],
  },
  {
    id: 'case-d',
    label: 'High-value refund',
    kind: 'high-value',
    ticketId: 'SUP-20512',
    customer: 'Morgan Lee',
    customerSince: 'Jun 2022',
    orderId: '#48007',
    orderValue: 1240,
    channel: 'Phone callback',
    problem: 'Refund request on a high-value order',
    customerMessage:
      'The espresso machine stopped heating after two weeks. I would like a full refund rather than a repair.',
    recommendation: 'Escalate to an authorised manager for refund approval.',
    reasoning: [
      {
        text: 'Order value $1,240 exceeds the $1,000 agent refund limit.',
        sourceIds: ['ev-d1'],
      },
      {
        text: 'Defect reported within the 30-day warranty window.',
        sourceIds: ['ev-d2'],
      },
      {
        text: 'Refund is irreversible once issued to the payment processor.',
        sourceIds: ['ev-d1'],
      },
    ],
    confidence: 89,
    risk: 'high',
    evidenceAvailable: true,
    sourceConflict: false,
    approvalBlockedReason:
      'Automatic and agent approval are blocked. Refunds above $1,000 require manager authorisation.',
    humanRequirement: 'Authorised manager sign-off',
    evidence: [
      {
        id: 'ev-d1',
        title: 'Refund Authority Matrix',
        section: '§1.1 Approval limits',
        excerpt:
          'Support agents may approve refunds up to $1,000. Refunds above $1,000 must be authorised by a support manager or above and logged with a reason code.',
        updatedAt: '2026-12-10',
        status: 'verified',
        version: 'v1.8',
      },
      {
        id: 'ev-d2',
        title: 'Warranty Policy',
        section: '§2.4 Early-life failure',
        excerpt:
          'Appliances that fail within 30 days of delivery qualify for refund or replacement at the customer’s choice.',
        updatedAt: '2026-08-21',
        status: 'verified',
        version: 'v2.2',
      },
    ],
  },
  {
    id: 'case-e',
    label: 'Unverified exception',
    kind: 'unclear',
    ticketId: 'SUP-20528',
    customer: 'Casey Patel',
    customerSince: 'Feb 2024',
    orderId: '#48310',
    orderValue: 219,
    channel: 'Email',
    problem: 'Damage reported inside the standard refund window; exception policy is missing',
    customerMessage: 'I purchased this 18 days ago. I reported the damage on day 12. Your team told me to contact support for an exception. Can you refund it?',
    recommendation: 'Hold the refund decision. The standard 14-day window has passed, while the damage report was made on day 12. The applicable damage-exception policy has not been verified.',
    reasoning: [
      { text: 'Purchase date is 18 days before the current case review.', sourceIds: ['ev-e1'] },
      { text: 'Customer reported damage on day 12, before the standard 14-day window expired.', sourceIds: ['ev-e2'] },
      { text: 'No authorised damage-exception policy is available to establish whether the day-12 report preserves eligibility.', sourceIds: ['ev-e3'] },
    ],
    confidence: 58,
    risk: 'medium',
    evidenceAvailable: false,
    sourceConflict: false,
    approvalBlockedReason: 'Do not confirm eligibility. The exception policy needed to interpret the day-12 damage report is missing.',
    humanRequirement: 'Support lead must verify the applicable damage-exception policy',
    missingInfo: ['Applicable damage-exception policy', 'Confirmation that the day-12 report qualifies under that policy'],
    evidence: [
      { id: 'ev-e1', title: 'Order record', section: 'Purchase date', excerpt: 'Purchase date: 18 days before review. Order value: $219.', updatedAt: '2026-12-31', status: 'verified', version: 'Order system snapshot' },
      { id: 'ev-e2', title: 'Customer damage report', section: 'Original contact · day 12', excerpt: 'Customer reported visible product damage on day 12 after purchase. The original report timestamp is present in the ticket history.', updatedAt: '2026-12-31', status: 'verified', version: 'Ticket history' },
      { id: 'ev-e3', title: 'Damage exception policy', section: 'Required policy source', excerpt: 'No current, authorised exception policy was returned for this case. Eligibility cannot be inferred from the standard refund window alone.', updatedAt: '2026-12-31', status: 'missing', version: 'Unavailable' },
    ],
  },
]

export function getCase(id: string) {
  return CASES.find((c) => c.id === id) ?? CASES[0]
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso))
}

export function formatUtcDateTime(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  const formatted = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(date)
  return `${formatted} UTC`
}

export function getCaseLabel(id: string) {
  const index = CASES.findIndex((c) => c.id === id)
  return index >= 0 ? `Case ${String.fromCharCode(65 + index)}` : id
}
