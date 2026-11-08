import { LegalService } from "@/types";

export const legalServices: LegalService[] = [
  {
    id: "business-registration",
    title: "Company Formation & Registration",
    shortDesc: "Comprehensive assistance for registering your business, drafting statutes, and trade registry compliance.",
    fullDesc: "From selecting the optimal legal form (LLC, SARL, Sole Proprietorship) to drafting company bylaws, obtaining tax IDs, and completing trade register filings. We handle all administrative and legal formalities with speed and legal certainty.",
    category: "business",
    priceEstimate: "Starting from $150",
    turnaroundTime: "3 to 5 business days",
    deliverables: [
      "Drafted Articles of Association / Bylaws",
      "Official Trade Registry Registration (RCCM/Registrar)",
      "Tax Registration Number / NIF",
      "Publication in Official Legal Notices Gazette"
    ],
    requirements: [
      "Valid ID of shareholders & managers",
      "Proof of registered company address",
      "Proposed company names (3 options)",
      "Statement of share capital"
    ],
    icon: "Building2"
  },
  {
    id: "contract-drafting",
    title: "Contract Drafting & Legal Review",
    shortDesc: "Custom drafting and scrutiny of commercial leases, employment agreements, NDAs, and partnerships.",
    fullDesc: "Protect your interests with bulletproof legal agreements tailored to your exact transaction. We draft from scratch or review existing contracts to eliminate liabilities, clarify clauses, and ensure enforceability.",
    category: "contracts",
    priceEstimate: "Starting from $80 / contract",
    turnaroundTime: "24 to 48 hours",
    deliverables: [
      "Customised contractual agreement (Bilingual available)",
      "Annotated clause-by-clause risk assessment report",
      "One complimentary revision cycle included",
      "Formal signature execution guidelines"
    ],
    requirements: [
      "Identities of both contracting parties",
      "Core terms (payment, duration, deliverables, penalties)",
      "Prior agreements or relevant drafts (if any)"
    ],
    icon: "FileCheck"
  },
  {
    id: "consultation-advisory",
    title: "General Legal Consultation",
    shortDesc: "One-on-one confidential sessions with a legal expert on civil, business, and labor law matters.",
    fullDesc: "Get clear, actionable advice on complex situations before taking legal steps. We analyze your situation, explain your legal rights, outline risks, and define concrete strategic solutions.",
    category: "litigation",
    priceEstimate: "$50 / 45-minute session",
    turnaroundTime: "Same-day or next-day booking",
    deliverables: [
      "45-minute in-depth consultation (In-office or Video call)",
      "Written summary of legal position and recommendations",
      "Next actionable steps roadmap"
    ],
    requirements: [
      "Summary description of the matter",
      "Relevant supporting documents or correspondence"
    ],
    icon: "Scale"
  },
  {
    id: "administrative-secretariat",
    title: "Administrative & Public Secretariat",
    shortDesc: "Official administrative letters, government applications, attestations, and compliance paperwork.",
    fullDesc: "We relieve you of bureaucratic headaches. Our team crafts formal administrative petitions, legal complaints, formal demands, certified translations coordination, and official declarations.",
    category: "administrative",
    priceEstimate: "Starting from $35",
    turnaroundTime: "Same-day to 24 hours",
    deliverables: [
      "Formalized administrative request / letter according to protocol",
      "Official tracking and filing submission package",
      "Follow-up docket sheet"
    ],
    requirements: [
      "Target administrative authority details",
      "Context and key evidence documents"
    ],
    icon: "Briefcase"
  },
  {
    id: "formal-notice-recovery",
    title: "Formal Notice & Debt Recovery (Mise en demeure)",
    shortDesc: "Legally enforceable formal demands and amicable debt collection procedures for businesses and individuals.",
    fullDesc: "When clients or tenants fail to honor payment obligations or contract clauses, a formal legal notice (mise en demeure) is the decisive legal step before litigation. We ensure full procedural conformity to maximize amicable resolution.",
    category: "contracts",
    priceEstimate: "Starting from $65",
    turnaroundTime: "24 hours",
    deliverables: [
      "Statutorily compliant Formal Demand Letter (Mise en Demeure)",
      "Proof of formal service / bailiff coordination guidelines",
      "Negotiation framework for payment installment plans"
    ],
    requirements: [
      "Unpaid invoice or breached contract",
      "Proof of prior delivery of goods or services rendered",
      "Debtor coordinates and current address"
    ],
    icon: "AlertCircle"
  },
  {
    id: "lease-real-estate",
    title: "Real Estate & Lease Agreements",
    shortDesc: "Residential and commercial lease contracts, rent receipts, inventory checklists, and property conveyance review.",
    fullDesc: "Secure your tenancy or property rentals. We produce standardized and customized lease contracts conforming to local tenancy laws, complete with inventory templates (état des lieux) and payment tracking vouchers.",
    category: "contracts",
    priceEstimate: "Starting from $70",
    turnaroundTime: "24 to 48 hours",
    deliverables: [
      "Complete Residential or Commercial Tenancy Agreement",
      "Standard Entry / Exit Condition Checklist (État des lieux)",
      "Rent receipt booklet / Quittances template"
    ],
    requirements: [
      "Landlord and Tenant identification",
      "Property physical description and rental amounts",
      "Specific house rules or security deposit terms"
    ],
    icon: "Home"
  }
];

