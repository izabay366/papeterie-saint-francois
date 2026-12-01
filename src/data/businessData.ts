import { ProductItem, ServiceItem, PublicationItem } from "@/types";

export const groupInfo = {
  name: "Saint François Business Group",
  tagline: "Empowering Businesses. Supporting Education. Creating Opportunities.",
  taglineRw: "Guteza imbere ubucuruzi. Gushyigikira uburezi. Guhanga amahirwe.",
  vision: "To be a premier hub in Rwanda bridging practical education, essential business supplies, and transformative professional advisory services.",
  mission: "Equipping schools, learners, and enterprises with top-tier supplies while unlocking institutional growth through expert accounting, project management, and entrepreneurship training.",
  phone: "+250 788 247 068 / +250 788 793 776 / +250 785 974 312",
  phoneLines: ["+250 788 247 068", "+250 788 793 776", "+250 785 974 312"],
  whatsapp: "250788247068",
  email: "vedastechristine@gmail.com",
  address: "Muhanga, Rwanda",
};

export const businessLogos = {
  papeterie:
    "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/papeterie-logo%20(1).jpg",
  joyfulAdvisor:
    "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/joyful-advisor-logo%20(1).jpg",
};

export const papeterieProducts: ProductItem[] = [
  // School Materials
  {
    id: "sch-1",
    name: "Exercise Books & Ruled Notebooks (Cahiers)",
    category: "school",
    description: "Quality lined, squared, and graph notebooks (96 / 192 pages) suitable for primary, secondary, and university students.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Exercise%20Books%20%26%20Ruled%20Notebooks%20(Cahiers).jpg",
    priceRwf: 800,
    priceUsd: 0.60,
    unit: "per unit",
    inStock: true,
    featured: true,
  },
  {
    id: "sch-2",
    name: "Mathematical Geometry Sets & Precision Rulers",
    category: "school",
    description: "Complete metal and transparent geometry tins including protractor, set squares, compass, divider, and 30cm rulers.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Mathematical%20Geometry%20Sets%20%26%20Precision%20Rulers.jpg",
    priceRwf: 2500,
    priceUsd: 1.90,
    unit: "per set",
    inStock: true,
    featured: true,
  },
  {
    id: "sch-3",
    name: "Ballpoint Pens & Colored Pencils Sets",
    category: "school",
    description: "Smooth-writing blue, black, and red pens, plus 12-pack and 24-pack artist colored pencils and sharpeners.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Ballpoint%20Pens%20%26%20Colored%20Pencils%20Sets.jpg",
    priceRwf: 3500,
    priceUsd: 2.70,
    unit: "box / pack",
    inStock: true,
  },
  {
    id: "sch-4",
    name: "Dust-Free White & Colored School Chalk",
    category: "school",
    description: "High-grade non-toxic blackboard chalk for schools and training academies.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Dust-Free%20White%20%26%20Colored%20School%20Chalk.jpg",
    priceRwf: 3000,
    priceUsd: 2.30,
    unit: "box of 100",
    inStock: true,
  },

  // Office Materials
  {
    id: "off-1",
    name: "Premium Multipurpose A4 Copy Paper (80 GSM)",
    category: "office",
    description: "High-brightness, jam-free A4 paper reams (500 sheets) ideal for high-volume office printing and official documents.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Premium%20Multipurpose%20A4%20Copy%20Paper%20(80%20GSM).jpg",
    priceRwf: 6500,
    priceUsd: 5.00,
    unit: "per ream (500 sheets)",
    inStock: true,
    featured: true,
  },
  {
    id: "off-2",
    name: "Heavy-Duty Lever Arch Files & Folders (Classeurs)",
    category: "office",
    description: "Rigid 75mm spine document storage binders with metal edge protectors for company archives and accounting files.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Heavy-Duty%20Lever%20Arch%20Files%20%26%20Folders%20(Classeurs).jpg",
    priceRwf: 4500,
    priceUsd: 3.50,
    unit: "per binder",
    inStock: true,
    featured: true,
  },
  {
    id: "off-3",
    name: "Custom Corporate Rubber Stamps & Ink Pads",
    category: "office",
    description: "Trodat Printy self-inking stamps customized with your company name, registration number (TIN), and logo.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Custom%20Corporate%20Rubber%20Stamps%20%26%20Ink%20Pads.jpg",
    priceRwf: 25000,
    priceUsd: 19.00,
    unit: "per stamp",
    inStock: true,
    featured: true,
  },
  {
    id: "off-4",
    name: "Heavy Duty Desktop Staplers, Staples & Packaging Tape",
    category: "office",
    description: "Office staplers (20 to 100 sheets capacity), standard No. 10 / 24/6 staples, and durable adhesive packing tapes.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Heavy%20Duty%20Desktop%20Staplers,%20Staples%20%26%20Packaging%20Tape.jpg",
    priceRwf: 7500,
    priceUsd: 5.80,
    unit: "per item",
    inStock: true,
  },

  // Informatics (IT) Materials
  {
    id: "it-1",
    name: "Multifunction Laser & Inkjet Office Printers",
    category: "it",
    description: "High-speed color and monochrome multifunction printers (Print, Copy, Scan, Wi-Fi) from HP, Canon, and Epson.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Multifunction%20Laser%20%26%20Inkjet%20Office%20Printers.jpg",
    priceRwf: 195000,
    priceUsd: 150.00,
    unit: "per unit",
    inStock: true,
    featured: true,
  },
  {
    id: "it-2",
    name: "Original HP, Canon & Epson Ink Bottles & Toner Cartridges",
    category: "it",
    description: "Genuine high-yield black and color replacement ink tanks and laser toner cartridges for crisp printing.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Original%20HP,%20Canon%20%26%20Epson%20Ink%20Bottles%20%26%20Toner%20Cartridges.jpg",
    priceRwf: 18000,
    priceUsd: 14.00,
    unit: "per cartridge / bottle",
    inStock: true,
    featured: true,
  },
  {
    id: "it-3",
    name: "Computer Accessories (Mice, Keyboards, USB Flash Drives)",
    category: "it",
    description: "Ergonomic USB optical mice, keyboards, Kingston/SanDisk flash drives (32GB, 64GB, 128GB), and extension cables.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Computer%20Accessories%20(Mice,%20Keyboards,%20USB%20Flash%20Drives).jpg",
    priceRwf: 9000,
    priceUsd: 7.00,
    unit: "per unit",
    inStock: true,
  },
];

export const papeterieServices: ServiceItem[] = [
  {
    id: "srv-comp-train",
    title: "Computer Training & Digital Literacy",
    category: "it_training",
    description: "Hands-on computer training modules for learners, job seekers, and business employees: Word processing, Excel spreadsheets, PowerPoint presentations, internet research, and email communication.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Digital%20Literacy%20Training%20Classroom%20(1).png",
    deliverables: [
      "Microsoft Office suite mastery (Word, Excel, PowerPoint)",
      "Typing accuracy and internet communications",
      "Digital document management and cloud storage basics",
      "Certificate of module completion"
    ],
    badge: "Practical Training",
  },
  {
    id: "srv-photo",
    title: "Photographic & Studio Services",
    category: "photography",
    description: "Professional passport and visa photography compliant with international standards, portrait photo printing, framing, and event photo reproduction.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Papeterie%20Studio%20Services%20Promotional%20Banner.png",
    deliverables: [
      "Instant passport photos for official applications (Irembo, Passports, Driving Licences)",
      "High-gloss photographic printing (A6 to A3 sizes)",
      "Digital soft copies delivered via WhatsApp / Email",
      "Document scanning and photo restoration"
    ],
    badge: "Instant Service",
  },
  {
    id: "srv-egov",
    title: "E-Government & Administrative Secretariat",
    category: "egov_secretariat",
    description: "Assistance with official online portals and administrative formalities in Rwanda, saving you time and ensuring proper documentation.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/papeteria%20Rwanda%20E-Government%20Assistance%20Guide.png",
    deliverables: [
      "IremboGov services (Birth/Marriage certificates, Driving licence applications, Land services)",
      "Rwanda Revenue Authority (RRA) tax declarations, TIN registrations & motor vehicle queries",
      "Rwanda Development Board (RDB) company registration and trade license updates",
      "Rwanda Utilities Regulatory Authority (RURA) authorization documentation",
      "Rwanda Social Security Board (RSSB) pension & Mutuelle de Santé registration support",
      "Bank of Kigali (BK Agency) official banking slip processing & payments"
    ],
    partnerLogos: ["Irembo", "RRA", "RDB", "RURA", "RSSB", "Bank of Kigali"],
    badge: "Official Agency Support",
  },
  {
    id: "srv-print-bind",
    title: "High-Volume Printing, Copying & Binding",
    category: "print_binding",
    description: "High-speed laser document reproduction, duplex printing, spiral ring binding, thermal book-grade binding, and heavy-gauge laminating.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/papeteria%20High-Volume%20Printing,%20Copying%20&%20Binding.png",
    deliverables: [
      "Black & White and Full-Color digital printing at 1200 DPI",
      "Spiral plastic and Wire-O ring binding with transparent PVC covers",
      "Thermal resin book binding for dissertations, project proposals, and corporate reports",
      "Heavy lamination (125 Micron) for diplomas, badges, and certificates"
    ],
    badge: "Express Turnaround",
  },
];

export const joyfulServices: ServiceItem[] = [
  {
    id: "jf-acc",
    title: "Accounting & Finance Consultancy",
    category: "consultancy",
    description: "Accurate financial bookkeeping, periodic accounting reports, tax filing and advisory for startups, growing SMEs, and educational institutions.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Accounting%20&%20Finance%20Consultanc.png",
    deliverables: [
      "Bookkeeping and general ledger setup (QuickBooks, Excel, Cloud Accounting)",
      "Monthly and annual financial statements (Balance Sheet, Income Statement, Cash Flow)",
      "Tax advisory, VAT filing, and RRA tax compliance support",
      "Payroll administration and statutory social contribution filings (RSSB)"
    ],
    badge: "Certified Consultancy",
  },
  {
    id: "jf-prop",
    title: "Project Proposals & Feasibility Studies",
    category: "proposals",
    description: "Formulation of bankable business plans, grant applications, investment pitches, and socio-economic feasibility reports that win funding.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Project%20Proposals%20&%20Feasibility%20Studies%20Banner.png",
    deliverables: [
      "Comprehensive bankable business plans tailored for financial institutions",
      "Donor and NGO grant funding proposals with logical frameworks (LogFrames)",
      "Financial projections, break-even analysis, and ROI metrics",
      "Executive summary and presentation deck"
    ],
    badge: "Fundraising Ready",
  },
  {
    id: "jf-mgmt",
    title: "Project Implementation & Management",
    category: "management",
    description: "Hands-on operational oversight to turn plans into reality: Monitoring and Evaluation (M&E), milestone tracking, procurement, and risk mitigation.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Project%20Implementation%20&%20Management%20Infographic.png",
    deliverables: [
      "Project work plans, Gantt charts, and milestones definition",
      "Monitoring & Evaluation (M&E) systems and progress reporting",
      "Budget execution tracking and variance analysis",
      "Procurement oversight and vendor verification"
    ],
    badge: "Execution Excellence",
  },
  {
    id: "jf-train",
    title: "Entrepreneurship Training & Capacity Building",
    category: "training",
    description: "Interactive training programs for youth, women cooperatives, and business owners on business management, customer care, and sustainable growth.",
    imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/Joyful%20Advisor%20Training%20and%20Consulting%20Collage.png",
    deliverables: [
      "SME financial literacy and working capital management",
      "Customer acquisition, sales psychology, and retention techniques",
      "Interactive workshops for youth and women entrepreneurial cooperatives",
      "Post-training mentorship and action plan follow-up"
    ],
    badge: "Interactive Workshops",
  },
];

export const featuredPublication: PublicationItem = {
  title: "Customer Care to Improve Sales Volume",
  author: "Munyampundu Vedaste",
  subtitle: "A practical guide to transforming service excellence into exponential revenue growth for modern businesses.",
  description: "Written from deep frontline experience in African business environments, this book reveals how intentional, proactive customer care converts first-time buyers into loyal brand advocates, drives repeat transactions, and outpaces competition.",
  keyPoints: [
    "Understanding the buyer journey in modern retail and professional services",
    "Effective communication techniques that de-escalate customer frustration",
    "Practical customer retention strategies that multiply sales volume",
    "Creating a team-wide culture where every employee is a customer care ambassador",
    "Measuring customer satisfaction and translating feedback into profit"
  ],
  targetAudience: [
    "Business owners, entrepreneurs, and retail managers",
    "Sales executives, cashier teams, and customer service staff",
    "Institutions seeking higher client satisfaction and retention",
    "Students of business administration and marketing"
  ],
  priceRwf: 10000,
  priceUsd: 8.00,
  format: "Paperback & Digital Copy Available at Saint François Desk",
};
