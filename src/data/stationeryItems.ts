import { StationeryItem } from "@/types";

export const stationeryItems: StationeryItem[] = [
  {
    id: "pap-a4-paper-ream",
    name: "Premium Copy Paper A4 80g (Ream 500 sheets)",
    category: "paper",
    description: "Ultra-white high-opacity multipurpose paper. Jam-free guarantee for laser and inkjet printers and copiers.",
    price: 6.50,
    currency: "USD",
    unit: "per ream (500 sheets)",
    inStock: true,
    featured: true,
    specifications: ["A4 (210 x 297 mm)", "80 gsm", "CIE Whiteness 168", "100% Recyclable FSC certified"]
  },
  {
    id: "pap-custom-stamp-trodat",
    name: "Custom Self-Inking Corporate Rubber Stamp",
    category: "stamps",
    description: "Professional rectangular self-inking stamp (Trodat Printy 4913 or Colop). Ideal for company seals, registration numbers, and signatures.",
    price: 24.00,
    currency: "USD",
    unit: "per unit",
    inStock: true,
    featured: true,
    specifications: ["Impression size: 58 x 22 mm", "Up to 5 lines of text", "Colors: Black, Blue, Red, Green", "Re-inkable pad"]
  },
  {
    id: "pap-pocket-stamp-colop",
    name: "Pocket Stamp Plus (Mobile Notary / Professional)",
    category: "stamps",
    description: "Compact sliding stamp for legal advisors, lawyers, doctors, and traveling professionals.",
    price: 19.50,
    currency: "USD",
    unit: "per unit",
    inStock: true,
    featured: false,
    specifications: ["Compact clip design", "Impression: 38 x 14 mm", "Clean one-handed operation"]
  },
  {
    id: "pap-legal-pad-executive",
    name: "Executive Ruled Legal Pad (Yellow / White, 50 Sheets)",
    category: "office",
    description: "Heavyweight paper legal writing pads with perforated tear-off top and reinforced cardboard backing.",
    price: 3.20,
    currency: "USD",
    unit: "pack of 2 pads",
    inStock: true,
    featured: true,
    specifications: ["A4 / Letter size", "Narrow ruled with margin", "80 gsm fountain-pen friendly"]
  },
  {
    id: "pap-lever-arch-binder",
    name: "Heavy Duty Lever Arch File / Classeur (75mm spine)",
    category: "office",
    description: "Robust polypropylene-coated lever arch binder for archiving legal files, contracts, and accounting records.",
    price: 4.80,
    currency: "USD",
    unit: "per binder",
    inStock: true,
    featured: true,
    specifications: ["Holds up to 500 sheets", "Spine label pocket", "Metal edge protectors", "Strong rado locking system"]
  },
  {
    id: "pap-spiral-binding-service",
    name: "Document Spiral Binding Service (Plastic / Wire-O)",
    category: "binding",
    description: "Full binding service including crystal clear PVC front cover, leathergrain back card, and durable comb/wire binding.",
    price: 2.50,
    currency: "USD",
    unit: "per document (up to 100 pages)",
    inStock: true,
    featured: true,
    specifications: ["Includes clear front cover", "Navy/Black leathergrain back", "Fast 15-minute turnaround", "For reports, audits, theses"]
  },
  {
    id: "pap-thermal-book-binding",
    name: "Thermal Hardcover / Softcover Book Binding",
    category: "binding",
    description: "Permanent resin heat-sealed book binding for official corporate statutes, balance sheets, and legal dockets.",
    price: 5.50,
    currency: "USD",
    unit: "per volume",
    inStock: true,
    featured: false,
    specifications: ["Book-style flat spine", "Capacity 15 to 250 sheets", "Clean, permanent corporate finish"]
  },
  {
    id: "pap-gel-pens-box",
    name: "Archival Quality Document Rollerball Pens (Box of 12)",
    category: "school",
    description: "Fade-proof, waterproof, and tamper-resistant black and blue ink pens compliant with official signing standards.",
    price: 9.80,
    currency: "USD",
    unit: "box of 12",
    inStock: true,
    featured: false,
    specifications: ["0.7mm tip", "ISO 14145-2 documentary proof", "Quick drying, no smearing"]
  },
  {
    id: "pap-lamination-a4",
    name: "Heavy Duty A4 Protective Lamination (125 Micron)",
    category: "binding",
    description: "Glossy protective laminating pouch to waterproof and preserve diplomas, certificates, notices, and IDs.",
    price: 0.80,
    currency: "USD",
    unit: "per sheet",
    inStock: true,
    featured: false,
    specifications: ["125 Micron double side", "High gloss optical clarity", "Waterproof and tear-proof"]
  },
  {
    id: "pap-high-speed-print-bw",
    name: "Digital High-Volume B&W Printing / Copying",
    category: "paper",
    description: "Crisp 1200 DPI black & white reproduction for briefs, dossiers, flyers, and multi-page contract sets.",
    price: 0.05,
    currency: "USD",
    unit: "per page (volume discounts available)",
    inStock: true,
    featured: false,
    specifications: ["Duplex / Double-sided available", "Fast 90 ppm laser engine", "Collation and stapling included"]
  }
];

