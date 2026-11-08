import { FAQItem, Testimonial } from "@/types";

export const faqList: FAQItem[] = [
  {
    category: "legal",
    question: "How does the initial legal consultation work?",
    answer: "You can book directly through our online scheduler or visit our St François desk. During the 45-minute consultation, our legal advisor reviews your documents, evaluates your situation under the relevant statutory provisions, answers your questions, and delivers an actionable strategy with written recommendations."
  },
  {
    category: "legal",
    question: "Can Papeteria St François draft custom bilingual contracts?",
    answer: "Yes. We specialize in commercial leases, employment agreements, partnerships, and supplier contracts in French, English, and bilingual side-by-side formats compliant with local business law and international commerce norms."
  },
  {
    category: "legal",
    question: "What documents are required to register a new company (SARL / LLC)?",
    answer: "Generally you will need valid photo IDs of all partners, proof of physical address, a lease or title for the corporate registered office, proposed names, and capital deposit details. We guide you through each step and prepare all statutory bylaws."
  },
  {
    category: "papeteria",
    question: "How fast can I get a custom corporate rubber stamp made?",
    answer: "Our standard turnaround time is 2 to 4 business hours. If you submit your company name, logo, and registration numbers before 12:00 PM, your stamp is ready for collection or dispatch the very same afternoon."
  },
  {
    category: "papeteria",
    question: "Can I send documents online for printing and binding and pick them up ready?",
    answer: "Yes! Use our 'Print Order' tool on this site. Upload or detail your files, choose your paper thickness, color options, and binding (spiral or thermal book), and we will have them neatly collated and packed when you arrive."
  },
  {
    category: "general",
    question: "Where is Papeteria St François located and what are your opening hours?",
    answer: "We are open Monday through Friday from 8:00 AM to 6:00 PM, and Saturday from 8:30 AM to 1:00 PM. We also offer emergency out-of-hours document notarization and printing support upon prior appointment."
  }
];

export const testimonialsList: Testimonial[] = [
  {
    id: "test-1",
    clientName: "Marc Antoine D.",
    clientRole: "Managing Director, St François Logistics",
    content: "Papeteria St François handled our company incorporation from A to Z: drafted our bylaws, filed our trade registry, and produced our official corporate stamps and invoice books in just 4 days. Unmatched efficiency and professionalism!",
    rating: 5,
    serviceType: "legal",
    date: "February 2026"
  },
  {
    id: "test-2",
    clientName: "Clarisse M.",
    clientRole: "Architect & Project Consultant",
    content: "The quality of their spiral and thermal bindings for my project proposals is top tier. Plus, their legal advisor helped me revise my client subcontractor agreement with impeccable precision.",
    rating: 5,
    serviceType: "papeteria",
    date: "January 2026"
  },
  {
    id: "test-3",
    clientName: "Maître Jean-Paul B.",
    clientRole: "Independent Practitioner",
    content: "As a jurist, I frequently refer clients needing administrative formal notice letters, lease certifications, and high-volume legal dossier printing to Papeteria St François. Reliable, confidential, and prompt.",
    rating: 5,
    serviceType: "legal",
    date: "March 2026"
  }
];

