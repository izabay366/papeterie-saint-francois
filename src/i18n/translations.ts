export type Language = 'EN' | 'RW';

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
    whatIncluded: string;
    deskAvailable: string;
    detailsBtn: string;
    noResults: string;
    categoryIt: string;
    unitPrice: string;
    inStockAtDesk: string;
    orderMessage: string;
    productDetails: string;
    selectQuantity: string;
    calculatedTotal: string;
    authenticGuarantee: string;
    closeBtn: string;
    orderOnWhatsApp: string;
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
      joyfulBadge: "Consultancy & Capacity Building",
      joyfulTitle: "Joyful Advisor Ltd",
      joyfulDesc: "Strategic corporate and financial consultancy dedicated to unlocking financial clarity, winning project funding, and empowering entrepreneurial success through hands-on coaching.",
      joyfulBullet1: "Accounting & Finance consultancy (RRA compliance, bookkeeping, payroll)",
      joyfulBullet2: "Bankable project proposals & feasibility studies for investors and donors",
      joyfulBullet3: "Project implementation, M&E, and entrepreneurship capacity training",
      papeterieCaption: "Retail & Institutional Supply",
      joyfulCaption: "Advisory & Capacity Building",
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
      heroTitle: "Stationery Supplies & Bureau Services",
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
      supportedAgencies: "Supported Platforms & Institutions:",
      whatIncluded: "What is included:",
      deskAvailable: "Available ",
      detailsBtn: "Details",
      noResults: "No products found matching your search.",
      categoryIt: "Informatics & IT",
      unitPrice: "Unit Price",
      inStockAtDesk: "In Stock at Desk",
      orderMessage: "Hello Papeterie Saint François, I would like to order: {quantity} x \"{productName}\" (Estimated Total: {totalRwf} RWF / ${totalUsd} USD). Please confirm availability and delivery/collection details.",
      productDetails: "Product Specifications & Details",
      selectQuantity: "Select Quantity:",
      calculatedTotal: "Calculated Total:",
      authenticGuarantee: "Authentic, high-grade stationery guaranteed.",
      closeBtn: "Close",
      orderOnWhatsApp: "Order on WhatsApp",
    },
    joyful: {
      badge: "Joyful Advisor Ltd",
      heroTitle: "Consultancy, Proposals & Training",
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
    },
    publication: {
      badge: "Official Business Publication",
      heroTitle: '"Customer Care to Improve Sales Volume"',
      heroSub: "By Munyampundu Vedaste. Proven principles for turning customer care into sustained commercial growth and customer retention.",
      bookSeries: "Business Growth Series",
      authorLabel: "Author",
      priceLabel: "Standard Price",
      formatLabel: "Paperback & Digital Copies Available at Saint François Desk",
      orderBtn: "Order Copy via WhatsApp",
      aboutTitle: "About the Publication",
      aboutP1: "Written from rich firsthand experience in African commercial environments, Customer Care to Improve Sales Volume reveals how practical, deliberate customer service converts one-time buyers into loyal brand advocates.",
      aboutP2: "Author Munyampundu Vedaste breaks down actionable strategies for retail businesses, educational institutions, service agencies, and growing startups looking to scale their client base.",
      takeawaysTitle: "Key Practical Takeaways",
      takeaway1: "Understanding the customer buying mindset and modern expectations in retail and services.",
      takeaway2: "Effective communication techniques to de-escalate customer frustration and build long-term trust.",
      takeaway3: "Proven client retention systems that directly multiply repeat purchases and revenue.",
      takeaway4: "Instilling an organizational culture where every frontline staff member acts as a care ambassador.",
      edition: "Edition 2026",
      coverTitle: "Customer Care",
      coverSubtitle: "To Improve Sales Volume",
      targetReadership: "Target Readership",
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
      hoursWeek: "Monday – Friday: 8:00 AM – 19:00 PM",
      hoursSat: "Saturday: 8:30 AM – 18:00 PM",
      hoursSun: "Sunday: Closed ",
      whatsAppBtn: "Direct WhatsApp Hotline",
      formTitle: "Send an Inquiry",
      formSub: "Fill in the form below and our team will get in touch with you promptly.",
      deptLabel: "Select Department",
      msgLabel: "Your Message or Order Details *",
      sendBtn: "Transmit message to Saint François Team",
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
      deptGeneral: "General Group Inquiries",
    },
    footer: {
      papSchool: "School Materials & Notebooks",
      papOffice: "Office Supplies & A4 Copy Paper",
      papIt: "Printers, Toners & Computer Accessories",
      papTraining: "Computer Training & Photography",
      papEgov: "E-Government (Irembo, RRA, RDB, RSSB)",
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
      visionDesc: "Kuba ihuriro ry'indashyikirwa mu Rwanda ryunga uburezi bufatika, ibikoresho by'ingenzi by'ubucuruzi n'ubujyanama bw'umwuga buhindura ubuzima.",
      missionTitle: "Ubutumwa Bwacu",
      missionDesc: "Guha amashuri, abanyeshuri n'amasosiyete ibikoresho byo ku rwego rwo hejuru mu gihe dufungura amarembo y'iterambere binyuze mu icungamutungo, imishinga no guhugura ba rwiyemezamirimo.",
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
      whatIncluded: "Ibikubiye muri serivisi:",
      deskAvailable: "Biboneka ku biro bya Saint François",
      detailsBtn: "Ibisobanuro",
      noResults: "Nta bicuruzwa bihuye n'ibyo washakishije bibonetse.",
      categoryIt: "Ikoranabuhanga na Mudasobwa",
      unitPrice: "Igiciro kuri kimwe",
      inStockAtDesk: "Bihari ku Biro",
      orderMessage: "Muraho Papeterie Saint François, ndifuza gutumiza: {quantity} x \"{productName}\" (Yose hamwe: {totalRwf} RWF). Nyamuneka mumbwire uko nayabona.",
      productDetails: "Ibisobanuro by'Ibicuruzwa",
      selectQuantity: "Hitamo Umubare:",
      calculatedTotal: "Igiciro Cyose Hamwe:",
      authenticGuarantee: "Ibikoresho byiza kandi by'umwimerere turabyizeza.",
      closeBtn: "Funga",
      orderOnWhatsApp: "Tumiza kuri WhatsApp",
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
    },
    publication: {
      badge: "Igitabo cy'Ubucuruzi cy'Umwimerere",
      heroTitle: '"Kwakira Neza Abakiriya hagamijwe Kongera Ubwinshi bw\'Ibicuruzwa"',
      heroSub: "Cyanditswe na Munyampundu Vedaste. Amabanga n'amahame yo guhindura uburyo wakira abakiriya isoko y'iterambere n'ubwiyongere bw'abakiriya bahoraho.",
      bookSeries: "Urutonde rw'Ibitabo by'Iterambere ry'Ubucuruzi",
      authorLabel: "Umwanditsi",
      priceLabel: "Igiciro cy'Igitabo",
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
    },
  },
};
