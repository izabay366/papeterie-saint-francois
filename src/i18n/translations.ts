export type Language = 'EN' | 'RW' | 'FR';

export interface Translations {
  nav: {
    whoWeAre: string;
    papeterie: string;
    joyful: string;
    publication: string;
    contactUs: string;
    chatWhatsApp: string;
    groupName: string;
    groupLabel: string;
    languageTitle: string;
    english: string;
    kinyarwanda: string;
    french: string;
    toggleMenu: string;
  };
  whoWeAre: {
    badge: string;
    heroHeadline: string;
    heroSub: string;
    explorePapeterie: string;
    exploreJoyful: string;
    twoCompaniesTitle: string;
    twoCompaniesSub: string;
    papeterieBadge: string;
    papeterieTitle: string;
    papeterieDesc: string;
    papeterieBullet1: string;
    papeterieBullet2: string;
    papeterieBullet3: string;
    joyfulBadge: string;
    joyfulTitle: string;
    joyfulDesc: string;
    joyfulBullet1: string;
    joyfulBullet2: string;
    joyfulBullet3: string;
    papeterieCaption: string;
    joyfulCaption: string;
    visionTitle: string;
    visionDesc: string;
    missionTitle: string;
    missionDesc: string;
    valuesTitle: string;
    valuesDesc: string;
    pubBadge: string;
    pubTitle: string;
    pubDesc: string;
    pubBtn: string;
  };
  papeterie: {
    badge: string;
    heroTitle: string;
    heroSub: string;
    tabProducts: string;
    tabServices: string;
    catAll: string;
    catSchool: string;
    catOffice: string;
    catIt: string;
    searchPlaceholder: string;
    inStock: string;
    outOfStock: string;
    orderBtn: string;
    serviceInquireBtn: string;
    supportedAgencies: string;
    trainingPartners: string;
    whatIncluded: string;
    serviceCatalog: Partial<Record<
      "it_training" | "photography" | "egov_secretariat" | "print_binding",
      {
        title: string;
        description: string;
        badge: string;
        deliverables: string[];
      }
    >>;
    productCatalog: Partial<Record<string, { name: string; description: string }>>;
    deskAvailable: string;
    detailsBtn: string;
    noResults: string;
    categoryIt: string;
    unitPrice: string;
    contactForAvailability: string;
    inStockAtDesk: string;
    orderMessage: string;
    productDetails: string;
    selectQuantity: string;
    calculatedTotal: string;
    authenticGuarantee: string;
    closeBtn: string;
    orderOnWhatsApp: string;
    previewTextLabel: string;
    previewTextPlaceholder: string;
    previewInstructions: string;
    textOnPhoto: string;
  };
  joyful: {
    badge: string;
    heroTitle: string;
    heroSub: string;
    kinyarwandaMotto: string;
    kinyarwandaSub: string;
    pillarsTitle: string;
    pillarsSub: string;
    keyDeliverables: string;
    inquireBtn: string;
    formBadge: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    phoneLabel: string;
    serviceLabel: string;
    notesLabel: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    engagement: string;
    anotherMessage: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    otherServiceOption: string;
    notesPlaceholder: string;
    serviceCatalog: Partial<Record<
      "consultancy" | "proposals" | "management" | "training",
      {
        title: string;
        description: string;
        badge: string;
        deliverables: string[];
      }
    >>;
  };
  publication: {
    badge: string;
    heroTitle: string;
    heroSub: string;
    bookSeries: string;
    authorLabel: string;
    priceLabel: string;
    formatLabel: string;
    orderBtn: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    takeawaysTitle: string;
    takeaway1: string;
    takeaway2: string;
    takeaway3: string;
    takeaway4: string;
    edition: string;
    coverTitle: string;
    coverSubtitle: string;
    targetReadership: string;
    targetAudience: string[];
  };
  contact: {
    badge: string;
    heroTitle: string;
    heroSub: string;
    deskTitle: string;
    addressLabel: string;
    phoneLabel: string;
    phoneInputLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursWeek: string;
    hoursSat: string;
    hoursSun: string;
    whatsAppBtn: string;
    formTitle: string;
    formSub: string;
    deptLabel: string;
    msgLabel: string;
    sendBtn: string;
    successTitle: string;
    successDesc: string;
    nameLabel: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    sendAnotherBtn: string;
    deptPapeterieSupplies: string;
    deptPapeterieIt: string;
    deptJoyful: string;
    deptPublication: string;
    deptGeneral: string;
  };
  footer: {
    papSchool: string;
    papOffice: string;
    papIt: string;
    papTraining: string;
    papEgov: string;
    joyfulAccounting: string;
    joyfulProposals: string;
    joyfulManagement: string;
    joyfulTraining: string;
    publicationBy: string;
    contactLocation: string;
    whatsapp: string;
    copyright: string;
    contactHelpdesk: string;
    adminConsole: string;
    papTitle: string;
    joyfulTitle: string;
    pubTitle: string;
    backToTop: string;
    allRightsReserved: string;
    socialTitle: string;
    socialSubtitle: string;
  };
}

export const translations: Record<Language, Translations> = {
  EN: {
    nav: {
      whoWeAre: "Who We Are",
      papeterie: "Papeterie Saint François",
      joyful: "Joyful Advisor",
      publication: "Publication",
      contactUs: "Contact Us",
      chatWhatsApp: "WhatsApp",
      groupName: "SAINT FRANÇOIS",             
      groupLabel: "BUSINESS GROUP",
      languageTitle: "Select language / Hitamo ururimi",
      english: "English (EN)",
      kinyarwanda: "Ikinyarwanda (RW)",
      french: "Français (FR)",
      toggleMenu: "Toggle navigation menu",
    },
    whoWeAre: {
      badge: "Saint François Business Group",
      heroHeadline: "Empowering Businesses. Supporting Education. Creating Opportunities.",
      heroSub: "A dynamic Rwandan business group operating two specialized subsidiaries: premier stationery, office materials & secretariat services alongside professional business consultancy and training.",
      explorePapeterie: "Explore Papeterie",
      exploreJoyful: "Explore Joyful Advisor",
      twoCompaniesTitle: "Our Two Specialized Companies",
      twoCompaniesSub: "Structured to serve learners, educational institutions, startups, and growing enterprises across Rwanda.",
      papeterieBadge: "Products & Bureau Services",
      papeterieTitle: "Papeterie Saint François Co Ltd",
      papeterieDesc: "Your one-stop commercial stationery, office supplies, and administrative bureau center. Supplying schools and businesses while providing photography, computer training, and official e-government support.",
      papeterieBullet1: "School & Office materials (Notebooks, files, A4 copy paper, custom stamps)",
      papeterieBullet2: "Informatics (Printers, genuine ink & toner cartridges, computer accessories)",
      papeterieBullet3: "Computer training, photography & E-Government (Irembo, RRA, RDB, RSSB)",
      joyfulBadge: "Consultancy,Proposals & Training",
      joyfulTitle: "Joyful Advisor Ltd",
      joyfulDesc: "Strategic corporate and financial consultancy dedicated to unlocking financial clarity, winning project funding, and empowering entrepreneurial success through hands-on coaching.",
      joyfulBullet1: "Accounting & Finance consultancy (RRA compliance, bookkeeping, payroll)",
      joyfulBullet2: "Bankable project proposals & feasibility studies for investors and donors",
      joyfulBullet3: "Project implementation, M&E, and entrepreneurship capacity training",
      papeterieCaption: "Retail & Institutional Supply",
      joyfulCaption: "Consultancy,Proposals & Training",
      visionTitle: "Our Vision",
      visionDesc: "To Save work",
      missionTitle: "Our Mission",
      missionDesc: "Best qualiity product , service, price and  value for money",
      valuesTitle: "Core Values",
      valuesDesc: "Integrity, client confidentiality, practical excellence, rapid turnaround, and deep commitment to Rwandan socioeconomic empowerment.",
      pubBadge: "Featured Publication",
      pubTitle: '"Customer Care to Improve Sales Volume"',
      pubDesc: "By Munyampundu Vedaste.",
      pubBtn: "Read Overview ",
    },
    papeterie: {
      badge: "Papeterie Saint François Co Ltd",
      heroTitle: "Stationery Supplies & office Services",
      heroSub: "Quality school & office materials, high-grade printing paper, IT supplies, alongside digital computer training, photographic services, and official administrative secretariat assistance.",
      tabProducts: "Products ",
      tabServices: "Services ",
      catAll: "All Products",
      catSchool: "School Materials",
      catOffice: "Office Materials",
      catIt: "Informatics & Printers Materials",
      searchPlaceholder: "Search notebooks, A4 paper, toners...",
      inStock: "In Stock",
      outOfStock: "Out of Stock",
      orderBtn: "Order",
      serviceInquireBtn: "Contact us on WhatsApp",
      supportedAgencies: "Platforms & institutions we assist with:",
      trainingPartners: "Training partner(s):",
      whatIncluded: "What is included:",
      serviceCatalog: {
        it_training: {
          title: "Computer Training & Digital Literacy",
          description: "Practical computer training for learners, job seekers, and employees, including office software, internet research, and email communication.",
          badge: "Practical Training",
          deliverables: ["Microsoft Office (Word, Excel, PowerPoint)", "Typing accuracy and internet communication", "Digital document management and cloud storage basics", "Certificate of module completion"],
        },
        photography: {
          title: "Photographic & Studio Services",
          description: "Professional passport and visa photos, portrait printing, framing, and event photo reproduction.",
          badge: "Instant Service",
          deliverables: ["Instant passport photos for official applications", "High-gloss photo printing from A6 to A3", "Digital copies via WhatsApp or email", "Document scanning and photo restoration"],
        },
        egov_secretariat: {
          title: "E-Government & Administrative Secretariat",
          description: "Assistance with official online portals and administrative formalities in Rwanda, saving time and ensuring proper documentation.",
          badge: "Official Agency Support",
          deliverables: ["IremboGov services and official applications", "RRA tax declarations and TIN registration", "RDB company registration and trade licences", "RURA authorization documentation", "RSSB pension and Mutuelle de Santé support", "Bank of Kigali Agency payment and slip processing"],
        },
        print_binding: {
          title: "High-Volume Printing, Copying & Binding",
          description: "High-speed laser document reproduction, duplex printing, spiral and thermal binding, and laminating.",
          badge: "Express Turnaround",
          deliverables: ["Black-and-white and full-colour printing at 1200 DPI", "Spiral and Wire-O binding with transparent covers", "Thermal binding for dissertations and reports", "Heavy lamination for diplomas, badges, and certificates"],
        },
      },
      productCatalog: {},
      deskAvailable: "Available ",
      detailsBtn: "Details",
      noResults: "No products found matching your search.",
      categoryIt: "Informatics & IT",
      unitPrice: "Unit Price",
      contactForAvailability: "Contact for availability",
      inStockAtDesk: "In Stock at Desk",
      orderMessage: "Hello Papeterie Saint François, I would like to order: {quantity} x \"{productName}\". Please confirm availability, price, and delivery/collection details.",
      productDetails: "Product Specifications & Details",
      selectQuantity: "Select Quantity:",
      calculatedTotal: "Calculated Total:",
      authenticGuarantee: "Authentic, high-grade stationery guaranteed.",
      closeBtn: "Close",
      orderOnWhatsApp: "Order on WhatsApp",
      previewTextLabel: "Text on product photo",
      previewTextPlaceholder: "Type the text to preview",
      previewInstructions: "Drag the text on the photo with your mouse. Focus it and use the arrow keys to fine-tune its position.",
      textOnPhoto: "Text requested on the photo",
    },
    joyful: {
      badge: "Joyful Advisor Ltd",
      heroTitle: "Consultancy,Proposals & Training",
      heroSub: "Professional accounting & finance, bankable project formulation, project implementation management, and entrepreneurship training.",
      kinyarwandaMotto: '"Guteza imbere ubucuruzi bwawe no gushyigikira iterambere rirambye."',
      kinyarwandaSub: "Ubufasha bunoze mu ibaruramari, imishinga no guhugura ba rwiyemezamirimo.",
      pillarsTitle: "Our Four Professional Pillars",
      pillarsSub: "Proven methodologies designed to make your organization audit-ready, investment-ready, and operationally sound.",
      keyDeliverables: "Key Value Deliverables:",
      inquireBtn: "Contact us on WhatsApp",
      formBadge: "Direct Advisory Request",
      formTitle: "Schedule a Consultation with Joyful Advisor",
      formSub: "Tell us about your organization, project proposal deadline, or training needs. Our advisory team will respond promptly.",
      nameLabel: "Your Full Name *",
      phoneLabel: "Phone / WhatsApp Number *",
      serviceLabel: "Select Service Needed",
      notesLabel: "Briefly Describe Your Requirements",
      submitBtn: "Submit Inquiry to Joyful Advisor",
      successTitle: "Received!",
      successDesc: "Thank you. Our Joyful Advisor team has logged your inquiry and will contact you shortly.",
      engagement: "Bespoke Client Engagement",
      anotherMessage: "Send another message",
      namePlaceholder: "e.g. Jean-Baptiste Habimana",
      phonePlaceholder: "e.g. +250 788 123 456",
      otherServiceOption: "Other Custom Advisory Need",
      notesPlaceholder: "Detail your business type, timeline, or specific challenges...",
      serviceCatalog: {},
    },
    publication: {
      badge: "Publication",
      heroTitle: '"Customer Care to Improve Sales Volume"',
      heroSub: "By Munyampundu Vedaste.",
      bookSeries: "Business Growth Series",
      authorLabel: "Author",
      priceLabel: "Price & availability",
      formatLabel: "Paperback & Digital Copies Available at Saint François ",
      orderBtn: "Order Copy via WhatsApp",
      aboutTitle: "About the Publication",
      aboutP1: "Written from rich firsthand experience in African commercial environments, Customer Care to Improve Sales Volume reveals how practical, deliberate customer service converts one-time buyers into loyal brand advocates.",
      aboutP2: "Author Munyampundu Vedaste",
      takeawaysTitle: "Key Takeaways",
      takeaway1: "Understanding the customer buying mindset and modern expectations in retail and services.",
      takeaway2: "Effective communication techniques to de-escalate customer frustration and build long-term trust.",
      takeaway3: "Proven client retention systems that directly multiply repeat purchases and revenue.",
      takeaway4: "Instilling an organizational culture where every frontline staff member acts as a care ambassador.",
      edition: "Edition ",
      coverTitle: "Customer Care",
      coverSubtitle: "To Improve Sales Volume",
      targetReadership: "Target Audience",
      targetAudience: [
        "Business owners, entrepreneurs, and retail managers",
        "Sales executives, cashier teams, and customer service staff",
        "Institutions seeking higher client satisfaction and retention",
        "Students of business administration and marketing",
      ],
    },
    contact: {
      badge: "Get in Touch",
      heroTitle: "Contact & Location",
      heroSub: "Visit our desk in person, speak with our advisors, or order stationery directly through our WhatsApp hotline.",
      deskTitle: "Desk Information",
      addressLabel: "Physical Location:",
      phoneLabel: "Phone Lines:",
      phoneInputLabel: "Phone / WhatsApp Number *",
      emailLabel: "Official Email:",
      hoursLabel: "Working Hours:",
      hoursWeek: "Monday : Friday: 8:00 AM – 19:00 PM",
      hoursSat: "Saturday : 8:30 AM – 18:30 PM",
      hoursSun: "Sunday: Closed But Open For Special Occasions ",
      whatsAppBtn: "Direct WhatsApp Number for Quick Contact",
      formTitle: "Send Request",
      formSub: "Fill in the form below and our team will get in touch with you .",
      deptLabel: "Select Department",
      msgLabel: "Your Message or Order Details *",
      sendBtn: "Send message to Saint François Team",
      successTitle: "Message Delivered!",
      successDesc: "Thank you. We have received your message and our desk team will contact you shortly.",
      nameLabel: "Your Full Name *",
      namePlaceholder: "e.g. Eric Nshimiyimana",
      phonePlaceholder: "e.g. +250 788 000 000",
      messagePlaceholder: "How can we assist you today?...",
      sendAnotherBtn: "Send another message",
      deptPapeterieSupplies: "Papeterie Saint François (Stationery, School & Office Supplies)",
      deptPapeterieIt: "Papeterie Saint François (IT, Printers, Computer Training, Photography)",
      deptJoyful: "Joyful Advisor (Accounting, Proposals, Implementation, Training)",
      deptPublication: "Publication Order (Customer Care to Improve Sales Volume)",
      deptGeneral: "General  Requests",
    },
    footer: {
      papSchool: "School Materials & Notebooks",
      papOffice: "Office Supplies & A4 Copy Paper",
      papIt: "Printers, Toners & Computer Accessories",
      papTraining: "Computer Training & Photography",
      papEgov: "E-Government (Irembo, RRA, RDB, RSSB, RURA)",
      joyfulAccounting: "Accounting & Finance Consultancy",
      joyfulProposals: "Bankable Project Proposals & Grants",
      joyfulManagement: "Project Implementation & Management",
      joyfulTraining: "Entrepreneurship Capacity Building",
      publicationBy: "Publication by M. Vedaste",
      contactLocation: "Contact & Location",
      whatsapp: "WhatsApp",
      copyright: "© {year} Saint François Business Group. All rights reserved.",
      contactHelpdesk: "Contact Helpdesk",
      adminConsole: "Owner Admin Console",
      papTitle: "Papeterie Saint François",
      joyfulTitle: "Joyful Advisor Ltd",
      pubTitle: "Publication & Desk",
      backToTop: "Back to Top",
      allRightsReserved: "All rights reserved.",
      socialTitle: "Follow & Connect",
      socialSubtitle: "Stay connected with Saint François Business Group",
    },
  },
  RW: {
    nav: {
      whoWeAre: "Abo Turi Bo",
      papeterie: "Papeterie Saint François",
      joyful: "Joyful Advisor",
      publication: "Ibitabo",
      contactUs: "Tuvugishe",
      chatWhatsApp: "WhatsApp",
      groupName: "SAINT FRANÇOIS",
      groupLabel: "ITSINDA RY'UBUCURUZI",
      languageTitle: "Hitamo ururimi / Select language",
      english: "Icyongereza (EN)",
      kinyarwanda: "Ikinyarwanda (RW)",
      french: "Igifaransa (FR)",
      toggleMenu: "Fungura cyangwa ufunge urutonde rw'ibice",
    },
    whoWeAre: {
      badge: "Itsinda ry'Ubucuruzi Saint François",
      heroHeadline: "Guteza imbere Ubucuruzi. Gushyigikira Uburezi. Guhanga Amahirwe.",
      heroSub: "Itsinda rikomeye ry'ubucuruzi mu Rwanda rigizwe n'amasosiyete abiri y'umwuga: icuruza ibikoresho by'amashuri n'ibiro hamwe na serivisi z'ubunyamabanga, n'itanga ubujyanama mu bucuruzi no guhugura ba rwiyemezamirimo.",
      explorePapeterie: "Reba Ibya Papeterie",
      exploreJoyful: "Reba Ibya Joyful Advisor",
      twoCompaniesTitle: "Amasosiyete Yacu Abiri y'Umwuga",
      twoCompaniesSub: "Yubakiwe gufasha abanyeshuri, amashuri, ibigo bya leta n'iby'abikorera, hamwe n'ubucuruzi buto n'ubuciriritse mu Rwanda hose.",
      papeterieBadge: "Ibicuruzwa & Serivisi z'Ibiro",
      papeterieTitle: "Papeterie Saint François Co Ltd",
      papeterieDesc: "Ihuriro ryanyu rya mbere mu bucuruzi bw'ibikoresho by'ishuri n'ibiro, n'ubunyamabanga bwa leta. Dufasha amashuri n'amasosiyete mu gihe dutanga amafoto, amahugurwa ya mudasobwa na serivisi za leta.",
      papeterieBullet1: "Ibikoresho by'ishuri n'ibiro (Amakaye, amadosiye, impapuro za A4, za kashe)",
      papeterieBullet2: "Iby'ikoranabuhanga (Imashini zicapa, wino z'umwimerere, imbeba za mudasobwa)",
      papeterieBullet3: "Amahugurwa ya mudasobwa, amafoto & serivisi za leta (Irembo, RRA, RDB, RSSB)",
      joyfulBadge: "Ubujyanama & Amahugurwa",
      joyfulTitle: "Joyful Advisor Ltd",
      joyfulDesc: "Ikigo cy'ubujyanama mu micungire y'imari n'ubucuruzi kigamije guha ubushobozi abacuruzi, gutegura imishinga itsinda inkunga, no guhugura ba rwiyemezamirimo mu buryo bufatika.",
      joyfulBullet1: "Ubujyanama mu icungamutungo n'imisoro (Kubahiriza amategeko ya RRA, ibitabo by'ibaruramari)",
      joyfulBullet2: "Kwandika imishinga ifatika (Bankable proposals) no kwiga ubushobozi bwayo ku bafatanyabikorwa",
      joyfulBullet3: "Gushyira mu bikorwa imishinga, kuyigenzura (M&E) no guhugura ba rwiyemezamirimo",
      papeterieCaption: "Ubucuruzi & Ibikoresho by'Ibigo",
      joyfulCaption: "Ubujyanama & Amahugurwa",
      visionTitle: "Icyerekezo Cyacu",
      visionDesc: "Kuzigama akazi.",
      missionTitle: "Ubutumwa Bwacu",
      missionDesc: "Ibicuruzwa na serivisi bifite ireme ryiza, ku giciro cyiza kandi bifite agaciro gakwiye ku mafaranga.",
      valuesTitle: "Indangagaciro Zacu",
      valuesDesc: "Ubunyangamugayo, kubika amabanga y'umukiriya, ubunyamwuga, kwihutisha serivisi, no gushyigikira iterambere ry'ubukungu bw'u Rwanda.",
      pubBadge: "Igitabo cy'Umwihariko",
      pubTitle: '"Kwakira Neza Abakiriya hagamijwe Kongera Ubwinshi bw\'Ibicuruzwa"',
      pubDesc: "Cyanditswe na Munyampundu Vedaste. Amabanga n'amahame y'ingenzi yo guhindura uburyo wakira abakiriya isoko yo kongera inyungu n'ubucuruzi bwawe.",
      pubBtn: "Soma Ibisobanuro & Tumiza Igitabo",
    },
    papeterie: {
      badge: "Papeterie Saint François Co Ltd",
      heroTitle: "Ibikoresho by'Ibiro & Serivisi z'Ubunyamabanga",
      heroSub: "Ibikoresho byizewe by'amashuri n'ibiro, impapuro zo gucapaho z'ubwoko bwo hejuru, iby'ikoranabuhanga hamwe n'amahugurwa ya mudasobwa, gufotora na serivisi z'Irembo na Leta.",
      tabProducts: "Ibicuruzwa (Ibyo Ducuruza)",
      tabServices: "Serivisi (Ibyo Dukora)",
      catAll: "Ibicuruzwa Byose",
      catSchool: "Ibikoresho by'Ishuri",
      catOffice: "Ibikoresho by'Ibiro",
      catIt: "Iby'Ikoranabuhanga & Printers",
      searchPlaceholder: "Shakisha amakaye, impapuro, wino...",
      inStock: "Bihari",
      outOfStock: "Ntibihari",
      orderBtn: "Tumiza / Baza",
      serviceInquireBtn: "Baza kuri WhatsApp",
      supportedAgencies: "Ibigo na Porogaramu Dufashamo:",
      trainingPartners: "Abafatanyabikorwa mu mahugurwa:",
      whatIncluded: "Ibikubiye muri serivisi:",
      serviceCatalog: {
        it_training: {
          title: "Amahugurwa ya Mudasobwa n'Ubumenyi bwa Digital",
          description: "Amahugurwa ya mudasobwa ku banyeshuri, abakoresha, n'abakozi, harimo porogaramu za burea, ubushakashatsi ku murongo na imeyili.",
          badge: "Amahugurwa ngiro",
          deliverables: ["Microsoft Office (Word, Excel, PowerPoint)", "Kwandika neza no kuvugana kuri interineti", "Gucunga inyandiko za dijitali n'ububiko bwo kuri murandasi", "Icyemezo cyo kurangiza amahugurwa"],
        },
        photography: {
          title: "Serivisi zo Gufotora no Gukora Amafoto",
          description: "Amafoto y'umwihariko ku passports na visa, gushyira mu mpapuro, gufotora ibiterane no gusubiramo amafoto.",
          badge: "Serivisi y'Igihe Cya Vuba",
          deliverables: ["Amafoto ya pasiporo ku bikorwa byemewe", "Gucapa amafoto kuva A6 kugeza A3", "Amafoto ya dijitali kuri WhatsApp cyangwa imeyili", "Gusikana inyandiko no gusana amafoto"],
        },
        egov_secretariat: {
          title: "Serivisi za Leta n'Ubunyamabanga",
          description: "Gufasha abakiriya gukoresha urubuga rwa Leta no kurangiza ibyangombwa mu Rwanda mu buryo bwihuse kandi bunize.",
          badge: "Ubufasha bwa serivisi za Leta",
          deliverables: ["Serivisi za Irembo n'ubusabe bw'ibyangombwa", "Imenyekanisha ry'imisoro n'iyandikwa rya TIN muri RRA", "Kwiyandikisha kw'ibigo n'impushya z'ubucuruzi muri RDB", "Inyandiko z'impushya za RURA", "Ubufasha bwa RSSB na Mutuelle de Santé", "Kwishyura no gutunganya inyemezabwishyu za Bank of Kigali"],
        },
        print_binding: {
          title: "Gucapa, Gukoporora no Gusohora Inyandiko",
          description: "Gucapa laser byihuse, gucapa impande zombi, gusohora spiral na thermal, no gushyira laminate.",
          badge: "Gutangwa byihuse",
          deliverables: ["Gucapa umweru-n'imukara n'amabara kuri 1200 DPI", "Gusohora spiral na Wire-O hamwe na PVC", "Gusohora thermal ku ngingo n'imishinga", "Laminate ikomeye ku diplomas, badges na certificates"],
        },
      },
      productCatalog: {
        "sch-1": { name: "Amakaye y'Imyitozo n'Amakaye Agororotse", description: "Amakaye y'imirongo, kare n'ibishushanyo by'impapuro 96 cyangwa 192, agenewe amashuri abanza, ayisumbuye na kaminuza." },
        "sch-2": { name: "Ibikoresho by'Ubumenyi bw'Imibare n'Imirongo Ipima", description: "Ibikoresho byuzuye birimo protractor, amakaramu yo gushushanya, compass, divider n'imirongo ipima ya cm 30." },
        "sch-3": { name: "Amakaramu n'Amakaramu y'Amabara", description: "Amakaramu y'ubururu, umukara n'umutuku yandika neza, hamwe n'amakaramu y'amabara y'udupaki twa 12 cyangwa 24 n'ibikoresho byo kuyatyaza." },
        "sch-4": { name: "Inkeri z'Ishuri Zitagira Umukungugu", description: "Inkeri z'umweru n'iz'amabara zo ku kibaho, zidafite uburozi kandi zikoreshwa mu mashuri no mu bigo by'amahugurwa." },
        "sch-backpack-for-pc": { name: "Igikapu cyo mu mugongo cya Mudasobwa", description: "Igikapu cyo gutwaramo mudasobwa igendanwa n'ibindi bikoresho bya buri munsi by'ishuri cyangwa akazi." },
        "sch-laptop-bag": { name: "Igikapu cya Mudasobwa", description: "Igikapu cyo gutwaramo no kurinda mudasobwa igendanwa mu rugendo rwo ku ishuri cyangwa ku kazi." },
        "sch-school-bag-children": { name: "Igikapu cy'Ishuri cy'Abana", description: "Igikapu cy'ishuri gifasha abana gutwaramo ibitabo n'ibikoresho by'ishuri bya buri munsi." },
        "off-1": { name: "Impapuro zo Gucapisha A4 z'Ubwiza bwo Hejuru (80 GSM)", description: "Impapuro za A4 zera kandi zitazana ikibazo mu mashini, amapaki y'impapuro 500 yo gucapisha cyane no gukora inyandiko zemewe." },
        "off-2": { name: "Amadosiye Akomeye yo Kubikamo Inyandiko", description: "Amadosiye akomeye afite ubugari bwa mm 75 n'ibyuma birinda impande, akoreshwa mu bubiko bw'ibigo no mu nyandiko z'ibaruramari." },
        "off-3": { name: "Kashe za Rubber n'Inkeri zo Gushyiraho", description: "Kashe za Trodat Printy zishyiraho inkeri, zikozweho izina ry'ikigo, nimero ya TIN n'ikirango cyacyo." },
        "off-4": { name: "Imashini Zifunga Impapuro, Staples na Tape", description: "Imashini zo mu biro zifunga impapuro 20 kugeza 100, staples No. 10 cyangwa 24/6 na tape zifatanya zikomeye." },
        "it-1": { name: "Imashini zo Gucapa Laser na Inkjet", description: "Imashini zihuta zo gucapa amabara n'umukara n'umweru, gukoporora, gusikana no gukoresha Wi-Fi za HP, Canon na Epson." },
        "it-2": { name: "Inkeri za HP, Canon na Epson n'Ibikoresho bya Toner", description: "Inkeri z'umwimerere z'umukara n'amabara n'ibikoresho bya toner bya laser, bitanga icapiro risobanutse kandi bimara igihe." },
        "it-3": { name: "Ibikoresho bya Mudasobwa (Mouse, Keyboard na USB)", description: "Mouse za USB, keyboards, flash drives za Kingston cyangwa SanDisk (32GB, 64GB na 128GB) n'insinga zongerera umuriro." },
        "sch-manuscript-book": { name: "Igitabo kinini cy'imyandikire", description: "Igitabo kinini gifite igifuniko gikomeye n'impapuro z'utudirishya, gikoreshwa mu masomo no kwandikaho." },
        "sch-colored-exercise-book": { name: "Amakaye y'imyitozo afite amabara", description: "Amakaye afite ibifuniko by'amabara, akoreshwa mu kwandikamo amasomo n'imyitozo ya buri munsi." },
        "sch-pencil-sharpener": { name: "Amakaramu y'igiti n'agatyazura", description: "Amakaramu y'igiti n'agatyazura akoreshwa mu kwandika no gushushanya." },
        "sch-highlighter-set": { name: "Amakaramu agaragaza amagambo y'ingenzi", description: "Amakaramu afite amabara agaragara, akoreshwa mu kugaragaza amagambo y'ingenzi mu nyandiko." },
        "sch-jambo-notebook": { name: "Ikaye ya Jambo", description: "Ikaye y'ishuri ya Jambo ifite igifuniko cy'ubururu, ikoreshwa mu kwandika buri munsi." },
        "sch-nkunda-amahoro-book": { name: "Ikaye y'imyitozo ya Nkunda Amahoro", description: "Ikaye y'ishuri ifite igifuniko cya Nkunda Amahoro n'ahantu ho kwandika amakuru y'umunyeshuri." },
        "sch-pen-holder": { name: "Agakoresho ko gushyiramo amakaramu", description: "Agakoresho k'icyuma gikoreshwa ku meza mu gutunganya amakaramu, amakasi n'ibindi bikoresho bito." },
        "sch-periodic-table": { name: "Imbonerahamwe y'ibinyabutabire", description: "Imbonerahamwe y'ibinyabutabire ifasha abanyeshuri kwiga no gukoreshwa mu ishuri." },
        "off-adhesive-tape": { name: "Tape ifatanya impande zombi", description: "Tape ifatanya impande zombi, ikoreshwa mu biro, mu ishuri no mu mirimo y'ubukorikori." },
        "off-stamp-pad": { name: "Agakoresho ko gushyiraho wino ya kashe", description: "Agakoresho karimo wino gakoreshwa mu gushyiraho kashe isanzwe; ibara rya wino riterwa n'ibihari." },
        "it-brother-printer": { name: "Mucapyi ya Brother ikora imirimo myinshi", description: "Mucapyi ya Brother ikoreshwa mu gucapa no gukoporora inyandiko za buri munsi." },
        "it-canon-printer": { name: "Mucapyi ya Canon", description: "Mucapyi ya Canon ikoreshwa mu gucapa inyandiko; ubwoko n'imikorere byayo biterwa n'ibihari." },
        "it-hp-printer": { name: "Mucapyi ya HP", description: "Mucapyi ya HP ikoreshwa mu gucapa inyandiko; ubwoko n'imikorere byayo biterwa n'ibihari." },
        "it-laptop": { name: "Mudasobwa igendanwa", description: "Mudasobwa igendanwa ikoreshwa mu kwiga, mu kazi ko mu biro no mu bindi bikorwa bya buri munsi; ubushobozi bwayo buterwa n'ubwoko buhari." },
        "it-ink-refill-bottles": { name: "Amacupa y'ino yo gucapa", description: "Amacupa y'ino y'umukara, cyan, magenta n'umuhondo; kureba niba bihura na mucapyi yawe birakenewe." },
        "it-keyboard": { name: "Mwandikisho ya mudasobwa", description: "Mwandikisho ya mudasobwa ikoreshwa mu kwandika buri munsi." },
        "it-mouse": { name: "Mouse ya mudasobwa ifite umugozi", description: "Mouse ya mudasobwa ifite umugozi wa USB, ikoreshwa kuri mudasobwa isanzwe." },
        "it-sandisk-flash-drive": { name: "Flash ya SanDisk", description: "Flash ya SanDisk ikoreshwa mu kubika no kwimura amadosiye; ubushobozi bwayo buterwa n'ibihari." },
        "it-toner-cartridge": { name: "Toner ya mucapyi ya laser", description: "Toner ikoreshwa muri mucapyi ya laser; ubwoko n'amabara byayo biterwa n'ibihari." },
      },
      deskAvailable: "Biboneka ku biro bya Saint François",
      detailsBtn: "Ibisobanuro",
      noResults: "Nta bicuruzwa bihuye n'ibyo washakishije bibonetse.",
      categoryIt: "Ikoranabuhanga na Mudasobwa",
      unitPrice: "Igiciro kuri kimwe",
      contactForAvailability: "Twandikire tumenyeshe uboneka",
      inStockAtDesk: "Bihari ku Biro",
      orderMessage: "Muraho Papeterie Saint François, ndifuza gutumiza: {quantity} x \"{productName}\". Nyamuneka mumenye uboneka, igiciro n'uburyo bwo kunyikiriza cyangwa kujyayo.",
      productDetails: "Ibisobanuro by'Ibicuruzwa",
      selectQuantity: "Hitamo Umubare:",
      calculatedTotal: "Igiciro Cyose Hamwe:",
      authenticGuarantee: "Ibikoresho byiza kandi by'umwimerere turabyizeza.",
      closeBtn: "Funga",
      orderOnWhatsApp: "Tumiza kuri WhatsApp",
      previewTextLabel: "Amagambo ku ifoto y'igicuruzwa",
      previewTextPlaceholder: "Andika amagambo ushaka kureba",
      previewInstructions: "Kurura amagambo ku ifoto ukoresheje imbeba. Yatoranye maze ukoreshe imyambi ya keyboard kugira ngo uhindure aho ari.",
      textOnPhoto: "Amagambo ashyirwa ku ifoto",
    },
    joyful: {
      badge: "Joyful Advisor Ltd",
      heroTitle: "Ubujyanama, Imishinga & Amahugurwa",
      heroSub: "Ubunyamwuga mu gucunga imari n'ibaruramari, gutegura imishinga itsindira inkunga, gushyira mu bikorwa imishinga no guhugura ba rwiyemezamirimo.",
      kinyarwandaMotto: '"Guteza imbere ubucuruzi bwawe no gushyigikira iterambere rirambye."',
      kinyarwandaSub: "Ubufasha bunoze mu ibaruramari, imishinga no guhugura ba rwiyemezamirimo.",
      pillarsTitle: "Inkingi Zacu Enye z'Umwuga",
      pillarsSub: "Uburyo bwizewe bwateguwe kugira ngo ikigo cyanyu gihore cyiteguye isuzuma ry'imari (audit), gikurure abashoramari kandi gikore neza.",
      keyDeliverables: "Iby'ingenzi Bigenerwa Umukiriya:",
      inquireBtn: "Baza kuri WhatsApp",
      formBadge: "Gusaba Ubujyanama Ako Kanya",
      formTitle: "Fata Gahunda y'Ubujyanama na Joyful Advisor",
      formSub: "Tumenyeshe ibyerekeye ubucuruzi bwawe, itariki yo gutanga umushinga cyangwa amahugurwa ukeneye. Itsinda ryacu rizakuvugisha vuba.",
      nameLabel: "Amazina Yanyu Yose *",
      phoneLabel: "Nimero ya Telefone / WhatsApp *",
      serviceLabel: "Hitamo Serivisi Ukeneye",
      notesLabel: "Sobanura Muri Make Icyo Ukeneye",
      submitBtn: "Ohereza Icyifuzo kuri Joyful Advisor",
      successTitle: "Icyifuzo Cyakiriwe!",
      successDesc: "Murakoze cyane. Itsinda rya Joyful Advisor ryakiriye ubutumwa bwanyu kandi rirabavugisha mu kanya gato.",
      engagement: "Gufasha Buri Mukiriya ku Giti Cye",
      anotherMessage: "Ohereza ubundi butumwa",
      namePlaceholder: "Urugero: Jean-Baptiste Habimana",
      phonePlaceholder: "Urugero: +250 788 123 456",
      otherServiceOption: "Ikindi Cyifuzo cy'Ubujyanama",
      notesPlaceholder: "Sobanura ubwoko bw'ubucuruzi, igihe cyangwa imbogamizi ufite...",
      serviceCatalog: {
        consultancy: {
          title: "Ubujyanama mu Ibaruramari n'Imari",
          description: "Gucunga neza ibitabo by'ibaruramari, gutegura raporo z'imari, gutanga imisoro no gutanga inama ku bigo bishya, ibigo bito n'ibigo by'amashuri.",
          badge: "Ubujyanama bwemewe",
          deliverables: ["Gutangiza ibitabo by'ibaruramari (QuickBooks, Excel, Cloud Accounting)", "Raporo z'imari za buri kwezi na buri mwaka", "Inama ku misoro, VAT no kubahiriza amabwiriza ya RRA", "Gucunga imishahara no gutanga imisanzu ya RSSB"],
        },
        proposals: {
          title: "Imishinga Ishobora Kubona Inkunga n'Inyigo z'Ubushobozi",
          description: "Gutegura imigambi y'ubucuruzi, gusaba inkunga, kwerekana imishinga ku bashoramari no gukora inyigo zigaragaza ubushobozi bwo kubona inkunga.",
          badge: "Yiteguye Gushaka Inkunga",
          deliverables: ["Imigambi y'ubucuruzi yuzuye ijyanye n'ibigo by'imari", "Imishinga isaba inkunga y'abaterankunga n'imiryango itegamiye kuri Leta", "Iteganyamari, isesengura ry'inyungu n'igihombo, na ROI", "Incamake n'inyandiko zo kwerekana umushinga"],
        },
        management: {
          title: "Gushyira mu Bikorwa no Gucunga Imishinga",
          description: "Gukurikirana ibikorwa kugira ngo imigambi ibe impamo: gusuzuma no kugenzura, gukurikirana ibyiciro, amasoko no kugabanya ibyago.",
          badge: "Gushyira mu Bikorwa Neza",
          deliverables: ["Gahunda y'akazi, Gantt chart n'ibipimo by'ibikorwa", "Uburyo bwo gukurikirana no gusuzuma (M&E) n'uko imirimo igenda", "Gukurikirana ingengo y'imari no gusesengura itandukaniro", "Gukurikirana amasoko no kugenzura abatanga ibicuruzwa"],
        },
        training: {
          title: "Amahugurwa yo Kwihangira Imirimo no Kongera Ubushobozi",
          description: "Amahugurwa y'urubyiruko, amakoperative y'abagore na ba rwiyemezamirimo ku micungire y'ubucuruzi, kwakira abakiriya no gukura kurambye.",
          badge: "Amahugurwa Asabana",
          deliverables: ["Ubumenyi bw'imari ku bigo bito no gucunga igishoro", "Kubona abakiriya, ubucuruzi no kubagumana", "Amahugurwa y'urubyiruko n'amakoperative y'abagore", "Gukurikirana abahuguwe no kubafasha gushyira mu bikorwa imigambi"],
        },
      },
    },
    publication: {
      badge: "Igitabo cy'Ubucuruzi cy'Umwimerere",
      heroTitle: '"Kwakira Neza Abakiriya hagamijwe Kongera Ubwinshi bw\'Ibicuruzwa"',
      heroSub: "Cyanditswe na Munyampundu Vedaste. Amabanga n'amahame yo guhindura uburyo wakira abakiriya isoko y'iterambere n'ubwiyongere bw'abakiriya bahoraho.",
      bookSeries: "Urutonde rw'Ibitabo by'Iterambere ry'Ubucuruzi",
      authorLabel: "Umwanditsi",
      priceLabel: "Kubaza igiciro n'uko igitabo kiboneka",
      formatLabel: "Igitabo Gicapye n'Ibikoresho by'Ikoranabuhanga Biboneka ku Biro bya Saint François",
      orderBtn: "Tumiza Igitabo kuri WhatsApp",
      aboutTitle: "Ibyerekeye Iki Gitabo",
      aboutP1: "Iki gitabo cyanditswe hifashishijwe uburambe bwo ku rwego rwo hejuru mu bucuruzi bwo muri Afurika, cyerekana uburyo kwakira neza abakiriya bihindura umukiriya uje bwa mbere umufatanyabikorwa uhoraho.",
      aboutP2: "Umwanditsi Munyampundu Vedaste asobanura ingamba zifatika zafasha abafite amaduka, amashuri, ibigo by'ubujyanama, na ba rwiyemezamirimo bashya bifuza kwagura umubare w'abakiriya babo.",
      takeawaysTitle: "Iby'Ingenzi Uzigiramo",
      takeaway1: "Gusobanukirwa imitekerereze y'umukiriya n'ibyo yiteze mu bucuruzi bw'iki gihe.",
      takeaway2: "Uburyo bunoze bwo kuvugana n'umukiriya urakaye no kongera kumugarurira icyizere.",
      takeaway3: "Ingamba zizewe zo gutuma abakiriya bahora bagaruka kugura kenshi no kongera inyungu.",
      takeaway4: "Kubaka umuco mu kigo cyose aho buri mukozi aba umusemburo wo kwakira neza abakiriya.",
      edition: "Icapwa rya 2026",
      coverTitle: "Kwakira Neza Abakiriya",
      coverSubtitle: "Hagamijwe Kongera Ubwinshi bw'Ibicuruzwa",
      targetReadership: "Abagenewe Iki Gitabo",
      targetAudience: [
        "Ba nyir'ubucuruzi, ba rwiyemezamirimo n'abayobozi b'amaduka",
        "Abashinzwe kugurisha, abakora kuri caisse n'abakozi bashinzwe kwakira abakiriya",
        "Ibigo byifuza kongera kunyurwa n'abakiriya no kubagumana",
        "Abanyeshuri biga imicungire y'ubucuruzi n'iyamamazabikorwa",
      ],
    },
    contact: {
      badge: "Tuvugishe",
      heroTitle: "Aho Duherereye & Tuvugishe",
      heroSub: "Sura ibiro byacu imbona nkubone, vugana n'abajyanama bacu, cyangwa tumiza ibikoresho by'ibiro n'amashuri kuri WhatsApp yacu.",
      deskTitle: "Amakuru y'Ibiro Byacu",
      addressLabel: "Aho Dukorera:",
      phoneLabel: "Telefone:",
      phoneInputLabel: "Nimero ya Telefone / WhatsApp *",
      emailLabel: "Imeri:",
      hoursLabel: "Amasaha yo Gukora:",
      hoursWeek: "Kuwa Mbere – Kuwa Gatanu: 8:00 AM – 6:00 PM",
      hoursSat: "Kuwa Gatandatu: 8:30 AM – 1:00 PM",
      hoursSun: "Ku Cyumweru: Turafunga",
      whatsAppBtn: "Tuvugishe kuri WhatsApp Ako Kanya",
      formTitle: "Ohereza Ubutumwa Cyangwa Ikibazo",
      formSub: "Uzuza iyi fomu ikurikira maze itsinda ryacu rikugereho mu buryo bwihuse.",
      deptLabel: "Hitamo Igice Ushakamo Ubufasha",
      msgLabel: "Ubutumwa Bwanyu Cyangwa Icyo Mutegetse *",
      sendBtn: "Ohereza Ubutumwa ku Itsinda rya Saint François",
      successTitle: "Ubutumwa Bwoherejwe!",
      successDesc: "Murakoze cyane. Twakiriye ubutumwa bwanyu kandi abashinzwe ibiro barabavugisha mu gihe gito cyane.",
      nameLabel: "Amazina Yanyu Yose *",
      namePlaceholder: "Urugero: Eric Nshimiyimana",
      phonePlaceholder: "Urugero: +250 788 000 000",
      messagePlaceholder: "Twabafasha dute uyu munsi?...",
      sendAnotherBtn: "Ohereza ubundi butumwa",
      deptPapeterieSupplies: "Papeterie Saint François (Ibikoresho by'Amashuri n'Ibiro)",
      deptPapeterieIt: "Papeterie Saint François (Mudasobwa, Printers, Amahugurwa, Amafoto)",
      deptJoyful: "Joyful Advisor (Ibaruramari, Imishinga, Amahugurwa)",
      deptPublication: "Gutumiza Igitabo (Customer Care to Improve Sales Volume)",
      deptGeneral: "Ibibazo Rusange ku Itsinda",
    },
    footer: {
      papSchool: "Ibikoresho by'Amashuri n'Amakaye",
      papOffice: "Ibikoresho by'Ibiro n'Impapuro za A4",
      papIt: "Imashini Zicapa, Wino n'Ibikoresho bya Mudasobwa",
      papTraining: "Amahugurwa ya Mudasobwa n'Amafoto",
      papEgov: "Serivisi za Leta (Irembo, RRA, RDB, RSSB)",
      joyfulAccounting: "Ubujyanama mu Ibaruramari n'Imari",
      joyfulProposals: "Imishinga Iteguriwe Gushaka Inkunga",
      joyfulManagement: "Gushyira mu Bikorwa no Gucunga Imishinga",
      joyfulTraining: "Amahugurwa yo Guteza Imbere Ubucuruzi",
      publicationBy: "Igitabo cya M. Vedaste",
      contactLocation: "Aho Duherereye & Tuvugishe",
      whatsapp: "WhatsApp",
      copyright: "© {year} Itsinda ry'Ubucuruzi Saint François. Uburenganzira bwose burabitswe.",
      contactHelpdesk: "Tuvugishe",
      adminConsole: "Urubuga rw'Ubuyobozi",
      papTitle: "Papeterie Saint François",
      joyfulTitle: "Joyful Advisor Ltd",
      pubTitle: "Ibitabo & Ibiro",
      backToTop: "Kuzamuka Hejuru",
      allRightsReserved: "Uburenganzira bwose buraboshywe.",
      socialTitle: "Dukurikire kandi Tuvugane",
      socialSubtitle: "Komeza kuvugana na Saint François Business Group",
    },
  },
  FR: {
    nav: {
      ...({} as Translations["nav"]),
      whoWeAre: "Qui sommes-nous",
      papeterie: "Papeterie Saint François",
      joyful: "Joyful Advisor",
      publication: "Publication",
      contactUs: "Nous contacter",
      chatWhatsApp: "WhatsApp",
      groupLabel: "GROUPE D'AFFAIRES",
      languageTitle: "Choisir la langue",
      english: "English (EN)",
      kinyarwanda: "Ikinyarwanda (RW)",
      french: "Français (FR)",
      toggleMenu: "Afficher ou masquer le menu",
    },
    whoWeAre: {
      ...({} as Translations["whoWeAre"]),
      badge: "Groupe d'affaires Saint François",
      heroHeadline: "Renforcer les entreprises. Soutenir l'éducation. Créer des opportunités.",
      heroSub: "Un groupe d'affaires rwandais dynamique réunissant deux filiales spécialisées: une papeterie, des fournitures de bureau et des services de secrétariat de qualité, ainsi que du conseil aux entreprises et de la formation.",
      explorePapeterie: "Découvrir la Papeterie",
      exploreJoyful: "Découvrir Joyful Advisor",
      twoCompaniesTitle: "Nos deux sociétés spécialisées",
      twoCompaniesSub: "Nos sociétés accompagnent les apprenants, les établissements scolaires, les startups et les entreprises en croissance partout au Rwanda.",
      papeterieBadge: "Fournitures et services de bureau",
      papeterieTitle: "Papeterie Saint François Co Ltd",
      papeterieDesc: "Votre centre complet de papeterie, de fournitures de bureau et de services administratifs. Nous approvisionnons les écoles et les entreprises et proposons aussi la photographie, la formation informatique et l'assistance aux services officiels en ligne.",
      joyfulBadge: "Conseil, projets et formation",
      joyfulTitle: "Joyful Advisor Ltd",
      joyfulDesc: "Conseil stratégique en gestion d'entreprise et en finance pour améliorer la clarté financière, mobiliser des financements de projets et renforcer la réussite entrepreneuriale grâce à un accompagnement pratique.",
      papeterieBullet1: "Fournitures scolaires et de bureau (cahiers, classeurs, papier A4 et tampons personnalisés)",
      papeterieBullet2: "Informatique (imprimantes, encres et toners authentiques, accessoires informatiques)",
      papeterieBullet3: "Formation informatique, photographie et services e-gouvernementaux (Irembo, RRA, RDB, RSSB)",
      joyfulBullet1: "Conseil en comptabilité et finance (conformité RRA, tenue de comptes, paie)",
      joyfulBullet2: "Propositions de projets finançables et études de faisabilité pour investisseurs et bailleurs",
      joyfulBullet3: "Mise en œuvre de projets, suivi-évaluation et renforcement des capacités entrepreneuriales",
      papeterieCaption: "Fournitures pour particuliers et institutions",
      joyfulCaption: "Conseil, projets et formation",
      visionTitle: "Notre vision",
      visionDesc: "Économiser le travail.",
      missionTitle: "Notre mission",
      missionDesc: "Des produits et services de la meilleure qualité, au meilleur prix et avec un bon rapport qualité-prix.",
      valuesTitle: "Nos valeurs",
      valuesDesc: "Intégrité, confidentialité des clients, excellence pratique, rapidité de service et engagement profond en faveur du développement socio-économique du Rwanda.",
      pubBadge: "Publication",
      pubTitle: "Le service client pour augmenter le volume des ventes",
      pubDesc: "Un guide pratique pour améliorer le service client et développer durablement le volume des ventes.",
      pubBtn: "Découvrir le livre",
    },
    papeterie: {
      ...({} as Translations["papeterie"]),
      badge: "Papeterie Saint François",
      heroTitle: "Fournitures scolaires et de bureau",
      heroSub: "Des fournitures fiables pour les écoles, les bureaux et les particuliers.",
      tabProducts: "Produits",
      tabServices: "Services",
      catAll: "Toutes les catégories",
      catSchool: "Fournitures scolaires",
      catOffice: "Matériel de bureau",
      catIt: "Informatique",
      searchPlaceholder: "Rechercher cahiers, papier A4, cartouches...",
      inStock: "Disponible",
      outOfStock: "Indisponible",
      orderBtn: "Commander",
      serviceInquireBtn: "Nous contacter sur WhatsApp",
      supportedAgencies: "Plateformes et institutions accompagnées:",
      trainingPartners: "Partenaire(s) de formation :",
      whatIncluded: "Ce qui est inclus:",
      serviceCatalog: {
        it_training: {
          title: "Formation informatique et maîtrise du numérique",
          description: "Formation pratique destinée aux apprenants, demandeurs d'emploi et employés, couvrant les logiciels bureautiques, internet et les e-mails.",
          badge: "Formation pratique",
          deliverables: ["Microsoft Office (Word, Excel, PowerPoint)", "Frappes au clavier et communications internet", "Gestion numérique des documents et stockage en ligne", "Attestation de fin de module"],
        },
        photography: {
          title: "Services photographiques et studio",
          description: "Photos professionnelles pour passeports et visas, impression de portraits, encadrements et reproduction de photos d'événements.",
          badge: "Service instantané",
          deliverables: ["Photos de passeport pour les demandes officielles", "Impression photo brillante du format A6 au A3", "Copies numériques par WhatsApp ou e-mail", "Numérisation de documents et restauration de photos"],
        },
        egov_secretariat: {
          title: "Services e-gouvernementaux et secrétariat administratif",
          description: "Accompagnement pour les portails officiels et les formalités administratives au Rwanda, afin de gagner du temps et assurer des dossiers conformes.",
          badge: "Soutien des agences officielles",
          deliverables: ["Services IremboGov et demandes officielles", "Déclarations fiscales RRA et enregistrement TIN", "Création d'entreprise et licences RDB", "Documents d'autorisation RURA", "Soutien RSSB pour la pension et Mutuelle de Santé", "Paiements et traitements des bordereaux Bank of Kigali"],
        },
        print_binding: {
          title: "Impression, photocopie et reliure en grand volume",
          description: "Reproduction laser rapide, impression recto-verso, reliure spirale ou thermique et plastification.",
          badge: "Délai express",
          deliverables: ["Impression noir-blanc et couleur à 1200 DPI", "Reliure spirale et Wire-O avec couvertures transparentes", "Reliure thermique pour mémoires et rapports", "Plastification pour diplômes, badges et certificats"],
        },
      },
      productCatalog: {
        "sch-1": { name: "Cahiers d'exercices et cahiers lignés", description: "Cahiers à lignes, quadrillés ou à graphiques de 96 ou 192 pages, adaptés aux élèves du primaire, du secondaire et aux étudiants." },
        "sch-2": { name: "Instruments de géométrie et règles de précision", description: "Étuis de géométrie complets comprenant rapporteur, équerres, compas, séparateur et règles de 30 cm." },
        "sch-3": { name: "Stylos à bille et crayons de couleur", description: "Stylos bleus, noirs et rouges à écriture fluide, ainsi que des crayons de couleur en boîtes de 12 ou 24 avec taille-crayons." },
        "sch-4": { name: "Craies scolaires blanches et colorées sans poussière", description: "Craies non toxiques pour tableaux, adaptées aux écoles et aux centres de formation." },
        "sch-backpack-for-pc": { name: "Sac à dos pour ordinateur portable", description: "Un sac à dos pour transporter un ordinateur portable et les affaires du quotidien pour l'école ou le travail." },
        "sch-laptop-bag": { name: "Sacoche pour ordinateur portable", description: "Une sacoche pour transporter et protéger un ordinateur portable lors des déplacements à l'école ou au travail." },
        "sch-school-bag-children": { name: "Sac d'école pour enfants", description: "Un sac d'école permettant aux enfants de transporter leurs livres et leurs fournitures scolaires." },
        "off-1": { name: "Papier multifonction A4 premium (80 g/m²)", description: "Rames de 500 feuilles A4 très blanches, conçues pour limiter les bourrages et adaptées aux impressions de bureau et aux documents officiels." },
        "off-2": { name: "Classeurs à levier et dossiers renforcés", description: "Classeurs robustes à dos de 75 mm avec renforts métalliques, adaptés aux archives d'entreprise et aux dossiers comptables." },
        "off-3": { name: "Tampons en caoutchouc personnalisés et encreurs", description: "Tampons encreurs Trodat Printy personnalisés avec le nom de votre entreprise, son numéro TIN et son logo." },
        "off-4": { name: "Agrafeuses de bureau, agrafes et ruban d'emballage", description: "Agrafeuses de bureau pour 20 à 100 feuilles, agrafes standard n° 10 ou 24/6 et rubans adhésifs résistants." },
        "it-1": { name: "Imprimantes multifonctions laser et jet d'encre", description: "Imprimantes multifonctions rapides couleur et monochrome (impression, copie, numérisation et Wi-Fi) HP, Canon et Epson." },
        "it-2": { name: "Encres HP, Canon et Epson et cartouches toner", description: "Encres authentiques haute capacité et cartouches toner laser noires et couleur pour des impressions nettes." },
        "it-3": { name: "Accessoires informatiques (souris, claviers, clés USB)", description: "Souris USB ergonomiques, claviers, clés Kingston ou SanDisk (32, 64 et 128 Go) et rallonges." },
        "sch-manuscript-book": { name: "Cahier de manuscrit grand format", description: "Grand cahier à couverture rigide et pages quadrillées, adapté aux cours, aux notes et aux exercices." },
        "sch-colored-exercise-book": { name: "Cahiers d'exercices colorés", description: "Cahiers scolaires à couvertures colorées pour les notes et les exercices du quotidien." },
        "sch-pencil-sharpener": { name: "Crayons à papier et taille-crayon", description: "Crayons à papier et taille-crayon pour les cours, le dessin et l'usage quotidien." },
        "sch-highlighter-set": { name: "Surligneurs", description: "Surligneurs de couleurs vives pour repérer les informations importantes dans les notes et les documents." },
        "sch-jambo-notebook": { name: "Cahier Jambo", description: "Cahier scolaire Jambo à couverture bleue résistante, pour l'écriture quotidienne." },
        "sch-nkunda-amahoro-book": { name: "Cahier scolaire Nkunda Amahoro", description: "Cahier d'exercices avec une couverture Nkunda Amahoro et des espaces pour les informations de l'élève." },
        "sch-pen-holder": { name: "Pot à crayons en maille métallique", description: "Pot de bureau en maille pour ranger stylos, crayons, ciseaux et petits accessoires." },
        "sch-periodic-table": { name: "Tableau périodique des éléments", description: "Tableau de référence pour l'affichage en classe et l'étude des éléments chimiques." },
        "off-adhesive-tape": { name: "Ruban adhésif double face", description: "Rouleau de ruban adhésif double face pour le bureau, l'école et les travaux manuels." },
        "off-stamp-pad": { name: "Encreur pour tampon", description: "Encreur pour tampons manuels; la couleur de l'encre dépend de la disponibilité." },
        "it-brother-printer": { name: "Imprimante multifonction Brother", description: "Imprimante Brother destinée à l'impression et à la copie de documents au quotidien." },
        "it-canon-printer": { name: "Imprimante Canon", description: "Imprimante Canon pour les documents et les impressions du quotidien; le modèle et les fonctions dépendent de la disponibilité." },
        "it-hp-printer": { name: "Imprimante HP", description: "Imprimante HP pour les documents et les impressions du quotidien; le modèle et les fonctions dépendent de la disponibilité." },
        "it-laptop": { name: "Ordinateur portable", description: "Ordinateur portable pour les études, le travail de bureau et les usages quotidiens; les caractéristiques dépendent du modèle disponible." },
        "it-ink-refill-bottles": { name: "Flacons d'encre de recharge pour imprimante", description: "Flacons d'encre noire, cyan, magenta et jaune; vérifier la compatibilité avec le modèle d'imprimante." },
        "it-keyboard": { name: "Clavier d'ordinateur", description: "Clavier d'ordinateur pour la saisie et l'utilisation quotidienne." },
        "it-mouse": { name: "Souris d'ordinateur filaire", description: "Souris USB filaire pour l'utilisation quotidienne d'un ordinateur de bureau." },
        "it-sandisk-flash-drive": { name: "Clé USB SanDisk", description: "Clé USB SanDisk pour transporter des fichiers; les capacités disponibles dépendent du stock." },
        "it-toner-cartridge": { name: "Cartouche de toner laser", description: "Cartouche toner pour imprimante laser; les modèles et les couleurs dépendent de la disponibilité." },
      },
      deskAvailable: "Disponible au comptoir",
      detailsBtn: "Détails",
      noResults: "Aucun produit ne correspond à votre recherche.",
      categoryIt: "Informatique et imprimantes",
      unitPrice: "Prix unitaire",
      contactForAvailability: "Contactez-nous pour disponibilité",
      inStockAtDesk: "Disponible au comptoir",
      orderMessage: "Bonjour Papeterie Saint François, je souhaite commander: {quantity} x \"{productName}\". Veuillez confirmer la disponibilité, le prix et les modalités de livraison ou de retrait.",
      productDetails: "Caractéristiques du produit",
      selectQuantity: "Choisir la quantité:",
      calculatedTotal: "Total calculé:",
      authenticGuarantee: "Produits authentiques et de haute qualité garantis.",
      closeBtn: "Fermer",
      orderOnWhatsApp: "Commander sur WhatsApp",
      previewTextLabel: "Texte sur la photo du produit",
      previewTextPlaceholder: "Saisissez le texte à prévisualiser",
      previewInstructions: "Faites glisser le texte sur la photo avec la souris. Sélectionnez-le puis utilisez les flèches du clavier pour ajuster sa position.",
      textOnPhoto: "Texte demandé sur la photo",
    },
    joyful: {
      ...({} as Translations["joyful"]),
      badge: "Joyful Advisor Ltd",
      heroTitle: "Conseil, projets et formation",
      heroSub: "Conseil professionnel en comptabilité, finance, formulation de projets et entrepreneuriat.",
      kinyarwandaMotto: '"Développer votre entreprise et soutenir un progrès durable."',
      kinyarwandaSub: "Des conseils professionnels en comptabilité, projets et entrepreneuriat.",
      pillarsTitle: "Nos quatre domaines professionnels",
      pillarsSub: "Des méthodes éprouvées pour rendre votre organisation prête pour les audits, les investissements et les opérations.",
      keyDeliverables: "Livrables principaux:",
      inquireBtn: "Nous contacter sur WhatsApp",
      formBadge: "Demande de conseil directe",
      formTitle: "Planifier une consultation avec Joyful Advisor",
      formSub: "Parlez-nous de votre organisation, de votre projet ou de vos besoins en formation.",
      nameLabel: "Votre nom complet *",
      phoneLabel: "Téléphone / WhatsApp *",
      serviceLabel: "Sélectionner le service",
      notesLabel: "Décrire brièvement vos besoins",
      submitBtn: "Envoyer la demande à Joyful Advisor",
      successTitle: "Demande reçue!",
      successDesc: "Merci. Notre équipe Joyful Advisor a reçu votre demande et vous contactera prochainement.",
      engagement: "Accompagnement personnalisé",
      anotherMessage: "Envoyer un autre message",
      namePlaceholder: "ex. Jean-Baptiste Habimana",
      phonePlaceholder: "ex. +250 788 123 456",
      otherServiceOption: "Autre besoin de conseil",
      notesPlaceholder: "Précisez votre activité, vos délais ou vos besoins spécifiques...",
      serviceCatalog: {
        consultancy: {
          title: "Conseil en comptabilité et finance",
          description: "Tenue rigoureuse des comptes, rapports financiers périodiques, déclarations fiscales et conseils pour les startups, PME et établissements scolaires.",
          badge: "Conseil certifié",
          deliverables: ["Mise en place de la comptabilité générale (QuickBooks, Excel, comptabilité en ligne)", "États financiers mensuels et annuels", "Conseil fiscal, déclarations de TVA et conformité RRA", "Gestion de la paie et déclarations des cotisations RSSB"],
        },
        proposals: {
          title: "Propositions de projets et études de faisabilité",
          description: "Élaboration de plans d'affaires finançables, demandes de subvention, présentations aux investisseurs et études de faisabilité socio-économique.",
          badge: "Prêt pour la recherche de financement",
          deliverables: ["Plans d'affaires adaptés aux institutions financières", "Demandes de subvention pour les bailleurs et ONG avec cadres logiques", "Prévisions financières, seuil de rentabilité et indicateurs de rendement", "Résumé exécutif et présentation du projet"],
        },
        management: {
          title: "Mise en œuvre et gestion de projets",
          description: "Suivi opérationnel pour concrétiser les plans: suivi-évaluation, étapes clés, achats et réduction des risques.",
          badge: "Excellence d'exécution",
          deliverables: ["Plans de travail, diagrammes de Gantt et définition des étapes", "Systèmes de suivi-évaluation et rapports d'avancement", "Suivi budgétaire et analyse des écarts", "Supervision des achats et vérification des fournisseurs"],
        },
        training: {
          title: "Formation à l'entrepreneuriat et renforcement des capacités",
          description: "Formations interactives destinées aux jeunes, coopératives de femmes et entrepreneurs sur la gestion, le service client et la croissance durable.",
          badge: "Ateliers interactifs",
          deliverables: ["Culture financière des PME et gestion du fonds de roulement", "Acquisition de clients, techniques de vente et fidélisation", "Ateliers pour les jeunes et les coopératives entrepreneuriales de femmes", "Mentorat après la formation et suivi des plans d'action"],
        },
      },
    },
    publication: {
      ...({} as Translations["publication"]),
      badge: "Publication",
      heroTitle: "\"Le service client pour augmenter le volume des ventes\"",
      heroSub: "Par Munyampundu Vedaste.",
      bookSeries: "Série Développement des affaires",
      authorLabel: "Auteur",
      priceLabel: "Prix et disponibilité",
      formatLabel: "Copies imprimées et numériques disponibles chez Saint François",
      orderBtn: "Commander une copie sur WhatsApp",
      aboutTitle: "À propos de la publication",
      aboutP1: "Issu d'une riche expérience pratique dans les environnements commerciaux africains, cet ouvrage explique comment un service client délibéré transforme les acheteurs ponctuels en clients fidèles.",
      aboutP2: "Le livre propose des méthodes simples et applicables pour renforcer la relation client, développer les ventes et améliorer la qualité du service.",
      takeawaysTitle: "Les principaux enseignements",
      takeaway1: "Comprendre les besoins réels des clients.",
      takeaway2: "Créer des expériences positives et constantes.",
      takeaway3: "Renforcer la fidélité et la confiance.",
      takeaway4: "Augmenter les ventes grâce à un service efficace.",
      edition: "Édition Saint François",
      coverTitle: "Soin aux clients",
      coverSubtitle: "Pour accroître le volume des ventes",
      targetReadership: "Public visé",
      targetAudience: [
        "Propriétaires d'entreprises, entrepreneurs et responsables de magasins",
        "Commerciaux, caissiers et personnel du service client",
        "Institutions souhaitant améliorer la satisfaction et la fidélisation de leurs clients",
        "Étudiants en gestion des entreprises et en marketing",
      ],
    },
    contact: {
      ...({} as Translations["contact"]),
      badge: "Contact",
      heroTitle: "Nous contacter",
      heroSub: "Nous sommes disponibles pour répondre à vos questions et demandes.",
      deskTitle: "Nos coordonnées",
      addressLabel: "Adresse",
      phoneLabel: "Téléphone",
      phoneInputLabel: "Téléphone",
      emailLabel: "Email",
      hoursLabel: "Horaires",
      hoursWeek: "Lundi - Vendredi: 8h00 - 18h00",
      hoursSat: "Samedi: 8h00 - 17h00",
      hoursSun: "Dimanche: Fermé",
      whatsAppBtn: "Discuter sur WhatsApp",
      formTitle: "Envoyer un message",
      formSub: "Remplissez ce formulaire et notre équipe vous répondra rapidement.",
      deptLabel: "Choisir un département",
      msgLabel: "Votre message",
      sendBtn: "Envoyer",
      successTitle: "Message envoyé!",
      successDesc: "Merci. Notre équipe a reçu votre message.",
      nameLabel: "Nom complet",
      namePlaceholder: "ex. Eric Nshimiyimana",
      phonePlaceholder: "ex. +250 788 000 000",
      messagePlaceholder: "Comment pouvons-nous vous aider?",
      sendAnotherBtn: "Envoyer un autre message",
      deptPapeterieSupplies: "Papeterie - Fournitures scolaires et de bureau",
      deptPapeterieIt: "Papeterie - Informatique et services",
      deptJoyful: "Joyful Advisor - Comptabilité et projets",
      deptPublication: "Publication",
      deptGeneral: "Demande générale",
    },
    footer: {
      ...({} as Translations["footer"]),
      papSchool: "Fournitures scolaires",
      papOffice: "Fournitures de bureau",
      papIt: "Imprimantes et informatique",
      papTraining: "Formation informatique",
      papEgov: "Services e-gouvernement",
      joyfulAccounting: "Conseil comptable",
      joyfulProposals: "Projets de financement",
      joyfulManagement: "Gestion de projets",
      joyfulTraining: "Formation entrepreneuriale",
      publicationBy: "Publication de M. Vedaste",
      contactLocation: "Adresse et contact",
      whatsapp: "WhatsApp",
      copyright: "© {year} Groupe d'affaires Saint François. Tous droits réservés.",
      contactHelpdesk: "Nous contacter",
      adminConsole: "Console administrateur",
      papTitle: "Papeterie Saint François",
      joyfulTitle: "Joyful Advisor Ltd",
      pubTitle: "Publication",
      backToTop: "Retour en haut",
      allRightsReserved: "Tous droits réservés.",
      socialTitle: "Suivez-nous",
      socialSubtitle: "Restez en contact avec Saint François Business Group",
    },
  },
};

translations.FR = {
  nav: { ...translations.RW.nav, ...translations.FR.nav },
  whoWeAre: { ...translations.RW.whoWeAre, ...translations.FR.whoWeAre },
  papeterie: { ...translations.RW.papeterie, ...translations.FR.papeterie },
  joyful: { ...translations.RW.joyful, ...translations.FR.joyful },
  publication: { ...translations.RW.publication, ...translations.FR.publication },
  contact: { ...translations.RW.contact, ...translations.FR.contact },
  footer: { ...translations.RW.footer, ...translations.FR.footer },
};
