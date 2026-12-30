export type RiskLevel = 'low' | 'medium' | 'high'
export type VerificationStatus = 'verified' | 'unverified' | 'conflict' | 'missing'
export type CaseKind = 'clear' | 'unclear' | 'conflict' | 'high-value'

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
  reasoning: string[]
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
      'Order delivered 4 days ago, within the 30-day damaged-goods window.',
      'Order value of $86 is below the $250 photo-optional threshold, but carrier claim requires one image.',
      'No prior refund claims on this account in the last 12 months.',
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
      'OCR extracted 38% of the invoice; order number and totals are illegible.',
      'No matching duplicate charge could be located without an order number.',
      'Customer email matches 3 orders in the last 60 days.',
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
      'Purchase was 41 days ago, unopened.',
      'Help Center article states a 45-day window; Internal Returns SOP states 30 days.',
      'Cannot determine which document is authoritative for this order date.',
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
      'Order value $1,240 exceeds the $1,000 agent refund limit.',
      'Defect reported within the 30-day warranty window.',
      'Refund is irreversible once issued to the payment processor.',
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
