export type ProductCategorySlug = "idols" | "yantras" | "strips-rods" | "remedies";

export interface RemedyProduct {
  id: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  category: ProductCategorySlug;
  categoryLabelEn: string;
  categoryLabelHi: string;
  mrpInr: number;
  priceInr: number;
  puritySpec: string;
  weightLabel: string;
  zoneBadgeEn: string;
  zoneBadgeHi: string;
  bundleEligible: boolean;
  featured: boolean;
  descriptionEn: string;
  descriptionHi: string;
}

export const REMEDY_PRODUCTS: RemedyProduct[] = [
  {
    id: "kuber-ji-brass-8in",
    slug: "kuber-ji-brass-8in",
    nameEn: "Kuber Ji 8″ Brass",
    nameHi: "कुबेर जी (8 इंच शुद्ध पीतल)",
    category: "idols",
    categoryLabelEn: "Sacred Brass Idols",
    categoryLabelHi: "पीतल की मूर्तियां",
    mrpInr: 4600,
    priceInr: 3700,
    puritySpec: "100% Virgin Brass",
    weightLabel: "1,450 g",
    zoneBadgeEn: "Place in North",
    zoneBadgeHi: "उत्तर दिशा में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "Hand-cast solid virgin brass Kubera murti designed for North (Money & Opportunity) activation in homes, offices, and billing desks.",
    descriptionHi:
      "घर, ऑफिस और कैश काउंटर की उत्तर दिशा को सक्रिय करने हेतु शुद्ध वर्जिन पीतल से निर्मित कुबेर जी।",
  },
  {
    id: "brass-shree-yantra",
    slug: "brass-shree-yantra",
    nameEn: "Brass Shree Yantra",
    nameHi: "पीतल श्री यंत्र (मेरू पृष्ठ)",
    category: "yantras",
    categoryLabelEn: "Energized Yantras",
    categoryLabelHi: "सिद्ध यंत्र",
    mrpInr: 3400,
    priceInr: 2750,
    puritySpec: "Solid Panchdhatu & Virgin Brass",
    weightLabel: "620 g",
    zoneBadgeEn: "Place in North-East",
    zoneBadgeHi: "ईशान कोण में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "Precision geometric Meru-elevation Shree Yantra crafted for Ishanya (NE) clarity, Mandir alignment, and balanced prosperity.",
    descriptionHi:
      "ईशान कोण (उत्तर-पूर्व) व पूजा स्थल की सकारात्मक ऊर्जा के लिए सटीक ज्यामितीय श्री यंत्र।",
  },
  {
    id: "kamdhenu-cow-1kg",
    slug: "kamdhenu-cow-1kg",
    nameEn: "Kamdhenu Cow 1 kg",
    nameHi: "कामधेनु गाय बछड़ा (1 किग्रा)",
    category: "idols",
    categoryLabelEn: "Sacred Brass Idols",
    categoryLabelHi: "पीतल की मूर्तियां",
    mrpInr: 2300,
    priceInr: 1850,
    puritySpec: "100% Virgin Brass",
    weightLabel: "1,000 g",
    zoneBadgeEn: "Place in East / SE",
    zoneBadgeHi: "पूर्व / आग्नेय में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "1 kg solid brass Kamdhenu with calf anchoring nourishment, South-East cashflow warmth, and peaceful domestic harmony.",
    descriptionHi:
      "1 किग्रा शुद्ध पीतल की कामधेनु गाय जो आग्नेय और पूर्व दिशा में समृद्धि व शांति लाती है।",
  },
  {
    id: "brass-owl-idol",
    slug: "brass-owl-idol",
    nameEn: "Brass Owl Idol",
    nameHi: "पीतल उल्लू (वायव्य रक्षक)",
    category: "idols",
    categoryLabelEn: "Sacred Brass Idols",
    categoryLabelHi: "पीतल की मूर्तियां",
    mrpInr: 1350,
    priceInr: 1050,
    puritySpec: "100% Virgin Brass",
    weightLabel: "420 g",
    zoneBadgeEn: "Place in North-West",
    zoneBadgeHi: "उत्तर-पश्चिम में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "Compact virgin brass Owl idol for North-West support stabilization, banking liquidity, and commercial client retention.",
    descriptionHi:
      "उत्तर-पश्चिम दिशा में सहयोग, बैंकिंग और व्यावसायिक गतिशीलता के लिए पीतल उल्लू।",
  },
  {
    id: "brass-vastu-strip",
    slug: "brass-vastu-strip",
    nameEn: "Brass Vastu Energy Strip",
    nameHi: "पीतल वास्तु ऊर्जा पट्टी",
    category: "strips-rods",
    categoryLabelEn: "Strips & Energy Rods",
    categoryLabelHi: "पट्टियां और रॉड",
    mrpInr: 1800,
    priceInr: 1450,
    puritySpec: "Pure Virgin Brass (4mm)",
    weightLabel: "650 g",
    zoneBadgeEn: "Place in SW / WC Rim",
    zoneBadgeHi: "शौचालय / SW सीमा में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Non-demolition floor/grout Brass barrier strip used to block Earth/Water zone leakage around misplaced bathrooms.",
    descriptionHi:
      "बिना किसी तोड़फोड़ के शौचालय या तत्व दोष को सील करने वाली शुद्ध पीतल की वास्तु पट्टी।",
  },
  {
    id: "copper-vastu-strip",
    slug: "copper-vastu-strip",
    nameEn: "Copper Vastu Balancing Strip",
    nameHi: "तांबा वास्तु संतुलन पट्टी",
    category: "strips-rods",
    categoryLabelEn: "Strips & Energy Rods",
    categoryLabelHi: "पट्टियां और रॉड",
    mrpInr: 1650,
    priceInr: 1350,
    puritySpec: "99.9% Electrolytic Copper",
    weightLabel: "580 g",
    zoneBadgeEn: "Place in South-East / East",
    zoneBadgeHi: "आग्नेय / पूर्व में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Pure electrolytic copper strips for main entrance thresholds, South-East kitchen burners, and industrial power-panel balancing.",
    descriptionHi:
      "मुख्य द्वार की दहलीज, आग्नेय रसोई और फैक्ट्री पावर पैनल के संतुलन हेतु शुद्ध तांबे की पट्टी।",
  },
  {
    id: "aluminium-vastu-strip",
    slug: "aluminium-vastu-strip",
    nameEn: "Aluminium Anti-Element Strip",
    nameHi: "एल्युमिनियम तत्व पट्टी",
    category: "strips-rods",
    categoryLabelEn: "Strips & Energy Rods",
    categoryLabelHi: "पट्टियां और रॉड",
    mrpInr: 1200,
    priceInr: 950,
    puritySpec: "Anodized Pure Aluminium",
    weightLabel: "410 g",
    zoneBadgeEn: "Place in North / NE WC",
    zoneBadgeHi: "उत्तर / ईशान WC में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Specialized Water-element cut neutralizer placed seamlessly along tiles around toilets located in North, NNE, or North-East.",
    descriptionHi:
      "उत्तर या ईशान कोण के शौचालय दोष को बिना तोड़फोड़ शांत करने वाली विशेष एल्युमिनियम पट्टी।",
  },
  {
    id: "panchdhatu-vastu-rods",
    slug: "panchdhatu-vastu-rods",
    nameEn: "45-Devta Panchdhatu Energy Rods (Set of 4)",
    nameHi: "45-देवता पंचधातु ऊर्जा रॉड (4 का सेट)",
    category: "remedies",
    categoryLabelEn: "Non-Demolition Remedies",
    categoryLabelHi: "बिना तोड़फोड़ उपाय",
    mrpInr: 2950,
    priceInr: 2400,
    puritySpec: "Solid Panchdhatu Alloy",
    weightLabel: "880 g",
    zoneBadgeEn: "Place in Plot / Factory Corners",
    zoneBadgeHi: "प्लॉट / फैक्ट्री कोनों में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Balanced five-metal rods calibrated for irregular plots, factory sheds, and South-West extension corrections without civil demolition.",
    descriptionHi:
      "टेढ़े-मेढ़े प्लॉट, फैक्ट्री शेड और नैऋत्य कोण दोष सुधार हेतु बिना तोड़फोड़ पंचधातु रॉड।",
  },
  {
    id: "vastu-yantra-kit",
    slug: "vastu-yantra-kit",
    nameEn: "Complete Home Sanctuary Bundle (10% Off)",
    nameHi: "संपूर्ण गृह वास्तु बंडल (10% छूट)",
    category: "yantras",
    categoryLabelEn: "Energized Yantras",
    categoryLabelHi: "सिद्ध यंत्र",
    mrpInr: 5200,
    priceInr: 4250,
    puritySpec: "Solid Panchdhatu & Virgin Brass",
    weightLabel: "1,900 g",
    zoneBadgeEn: "Eligible Free Shipping",
    zoneBadgeHi: "मुफ्त शिपिंग योग्य",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Curated bundle combining Brass Shree Yantra, Copper Threshold Strip, and directional Devta plates—qualifies automatically for free shipping.",
    descriptionHi:
      "पीतल श्री यंत्र, तांबा दहलीज पट्टी और देव प्लेट का संपूर्ण बंडल — मुफ्त शिपिंग के साथ।",
  },
];

export interface ConsultationService {
  id: string;
  category: "residential" | "commercial" | "industrial" | "numerology";
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  priceInr: number;
  durationEn: string;
  turnaroundEn: string;
  deliverablesEn: string[];
  deliverablesHi: string[];
}

export const CONSULTATION_SERVICES: ConsultationService[] = [
  {
    id: "residential-review",
    category: "residential",
    titleEn: "Residential Vastu Plan Review",
    titleHi: "आवासीय वास्तु नक्शा समीक्षा",
    subtitleEn: "Apartments, Villas, Independent Homes & Plots",
    subtitleHi: "फ्लैट, विला, स्वतंत्र घर और आवासीय प्लॉट",
    priceInr: 2100,
    durationEn: "25-Min Diagnostic Review",
    turnaroundEn: "48-Hr Report Turnaround",
    deliverablesEn: [
      "16-Zone Chakra overlay on your floor plan",
      "Entrance, Kitchen, Mandir & Bedroom directional check",
      "Zero-demolition metal strip & color correction sheet",
    ],
    deliverablesHi: [
      "आपके नक्शे पर 16-ज़ोन चक्र मैपिंग",
      "मुख्य द्वार, रसोई, मंदिर और बेडरूम की जांच",
      "बिना तोड़फोड़ धातु पट्टी और रंग सुधार योजना",
    ],
  },
  {
    id: "commercial-audit",
    category: "commercial",
    titleEn: "Commercial & Office Vastu Audit",
    titleHi: "व्यावसायिक और कार्यालय वास्तु ऑडिट",
    subtitleEn: "Offices, Clinics, Showrooms & Hospitality",
    subtitleHi: "ऑफिस, क्लिनिक, शोरूम और व्यापार स्थल",
    priceInr: 5100,
    durationEn: "35-Min Strategy Session",
    turnaroundEn: "48-Hr Action Blueprint",
    deliverablesEn: [
      "Owner cabin, reception & cash-desk North/SE alignment",
      "Client conversion & team retention zone balancing",
      "Custom Yantra & non-structural placement chart",
    ],
    deliverablesHi: [
      "मालिक केबिन, रिसेप्शन और कैश डेस्क का सटीक स्थान",
      "ग्राहक वृद्धि और स्टाफ स्थिरता हेतु ज़ोन संतुलन",
      "बिना तोड़फोड़ यंत्र और उपाय चार्ट",
    ],
  },
  {
    id: "flagship-deep-dive",
    category: "residential",
    titleEn: "Flagship 45-Min 45-Devta Deep Dive",
    titleHi: "फ्लैगशिप 45-मिनट 45-देवता गहन परामर्श",
    subtitleEn: "Complete Residential / Multi-Floor / Pre-Purchase",
    subtitleHi: "संपूर्ण आवास / बहुमंजिला / संपत्ति क्रय पूर्व जांच",
    priceInr: 9900,
    durationEn: "45-Min 1-on-1 (Hindi / English)",
    turnaroundEn: "48-Hr Comprehensive Dossier",
    deliverablesEn: [
      "Full 45-Devta & Vastu Purusha Mandala mapping",
      "Ayadi Shadvarga plot/room harmony check + family Moolank",
      "Online video or Jodhpur in-person session + follow-up Q&A",
    ],
    deliverablesHi: [
      "संपूर्ण 45-देवता और वास्तु पुरुष मंडल विश्लेषण",
      "आयादि षड्वर्ग और परिवार मूलांक समन्वय",
      "ऑनलाइन या जोधपुर व्यक्तिगत सत्र + फॉलो-अप सहायता",
    ],
  },
  {
    id: "industrial-factory-vastu",
    category: "industrial",
    titleEn: "Industrial & Factory Vastu Engineering",
    titleHi: "औद्योगिक और फैक्ट्री वास्तु समाधान",
    subtitleEn: "Manufacturing Plants, Warehouses, Cold Storage & Sheds",
    subtitleHi: "फैक्ट्री, गोदाम, मैन्युफैक्चरिंग प्लांट और शेड",
    priceInr: 15500,
    durationEn: "60-Min Industrial Layout Session",
    turnaroundEn: "48–72 Hr CAD Overlay Report",
    deliverablesEn: [
      "Heavy machinery (SW), boilers/transformers (SE) & borewell (NE) audit",
      "Raw material inward flow vs finished-goods NW dispatch path",
      "Zero-downtime remedy mapping without halting production",
    ],
    deliverablesHi: [
      "भारी मशीनरी (SW), बॉयलर/ट्रांसफार्मर (SE) और बोरवेल (NE) संतुलन",
      "कच्चा माल आवक और तैयार माल प्रेषण दिशा सुधार",
      "उत्पादन रोके बिना व्यावहारिक औद्योगिक वास्तु उपाय",
    ],
  },
  {
    id: "numerology-alignment",
    category: "numerology",
    titleEn: "Vedic Numerology & Astro-Vastu Session",
    titleHi: "वैदिक अंक ज्योतिष और एस्ट्रो-वास्तु परामर्श",
    subtitleEn: "Moolank, Bhagyank, House Number & Name Harmony",
    subtitleHi: "मूलांक, भाग्यांक, मकान नंबर और नाम संतुलन",
    priceInr: 2100,
    durationEn: "25-Min Personal Session",
    turnaroundEn: "48-Hr PDF Numerology Report",
    deliverablesEn: [
      "Moolank & Bhagyank Lo-Shu & planetary strength analysis",
      "Favorable property facing, vehicle & business naming alignment",
      "Compatible Rudraksha, crystal & color recommendations",
    ],
    deliverablesHi: [
      "मूलांक, भाग्यांक और ग्रह बल का संपूर्ण विश्लेषण",
      "शुभ मकान मुखी, वाहन और व्यवसाय नाम मार्गदर्शन",
      "उपयुक्त रुद्राक्ष, रंग और यंत्र सुझाव",
    ],
  },
];

export interface AcademyTier {
  id: string;
  partLabel: string;
  titleEn: string;
  titleHi: string;
  priceInr: number;
  depositInr: number;
  formatEn: string;
  topicsEn: string[];
  topicsHi: string[];
}

export const ACADEMY_TIERS: AcademyTier[] = [
  {
    id: "part-1-vastu",
    partLabel: "Part 1",
    titleEn: "Foundational & 45-Devta Vastu Shastra",
    titleHi: "भाग 1: आधारभूत एवं 45-देवता वास्तु शास्त्र",
    priceInr: 22500,
    depositInr: 4500,
    formatEn: "Live Online Cohort · Bilingual Notes",
    topicsEn: [
      "16-Zone Panch Tatva balance & directional attributes",
      "Ayadi Shadvarga calculations & Hasta geometry",
      "Non-demolition metal strip & Yantra placement protocols",
    ],
    topicsHi: [
      "16-ज़ोन पंच तत्व संतुलन और दिशा गुणधर्म",
      "आयादि षड्वर्ग गणना और हस्त माप पद्धति",
      "बिना तोड़फोड़ धातु पट्टी और यंत्र प्रयोग नियम",
    ],
  },
  {
    id: "part-2-astrology",
    partLabel: "Part 2",
    titleEn: "Practical Vedic Astrology & Numerology",
    titleHi: "भाग 2: व्यावहारिक वैदिक ज्योतिष एवं अंक शास्त्र",
    priceInr: 22500,
    depositInr: 4500,
    formatEn: "Live Online Cohort · Kundli & Lo-Shu Labs",
    topicsEn: [
      "Planetary houses, Moolank & Bhagyank diagnostics",
      "Timing remedies with Muhurta & Panchang windows",
      "Matching occupant charts to architectural entrances",
    ],
    topicsHi: [
      "कुंडली भाव, मूलांक और भाग्यांक निदान",
      "मुहूर्त और पंचांग आधारित सटीक उपाय चयन",
      "निवासी की जन्मपत्री के अनुसार प्रवेश द्वार चयन",
    ],
  },
  {
    id: "part-3-astro-vastu",
    partLabel: "Part 3",
    titleEn: "Master Astro-Vastu & Industrial Practice",
    titleHi: "भाग 3: मास्टर एस्ट्रो-वास्तु एवं औद्योगिक परामर्श",
    priceInr: 70000,
    depositInr: 4500,
    formatEn: "Live Mentorship · Real Case Blueprints",
    topicsEn: [
      "45-Devta energy field mapping on residential & factory CADs",
      "Synthesizing Kundli dashas with 16-zone defects",
      "Client consultation ethics: no fear-selling, verifiable results",
    ],
    topicsHi: [
      "आवासीय व फैक्ट्री नक्शों पर 45-देवता ऊर्जा मैपिंग",
      "दशा और 16-ज़ोन वास्तु दोष का एकीकृत विश्लेषण",
      "नैतिक परामर्श विधि: बिना भय-विक्रय सटीक समाधान",
    ],
  },
];

export interface CaseStudy {
  id: string;
  tagEn: string;
  tagHi: string;
  headlineEn: string;
  headlineHi: string;
  quoteEn: string;
  quoteHi: string;
  remedyApplied: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-business-east",
    tagEn: "Commercial · East · 90 Days (Illustrative Practice Pattern)",
    tagHi: "व्यावसायिक · पूर्व · 90 दिन (उदाहरण पैटर्न)",
    headlineEn: "Blocked showroom cashflow & sluggish leads stabilized without structural changes",
    headlineHi: "बिना किसी तोड़फोड़ के शोरूम के रुके हुए व्यापार और लीड प्रवाह में सुधार",
    quoteEn:
      "After shifting the billing desk orientation and applying a Copper Vastu Balancing Strip along the East entrance frame, client inquiries became steady.",
    quoteHi:
      "बिलिंग डेस्क की दिशा ठीक करने और पूर्व प्रवेश पर तांबे की वास्तु पट्टी लगाने के बाद ग्राहक आवक नियमित हुई।",
    remedyApplied: "Copper Vastu Balancing Strip + North Kuber Ji 8\" Brass",
  },
  {
    id: "case-residential-ne",
    tagEn: "Residential · North-East · 45 Days (Illustrative Practice Pattern)",
    tagHi: "आवासीय · ईशान कोण · 45 दिन (उदाहरण पैटर्न)",
    headlineEn: "North-East toilet water-element clash neutralized with zero tile breaking",
    headlineHi: "टाइल्स तोड़े बिना ईशान कोण के शौचालय दोष का सफल संतुलन",
    quoteEn:
      "Instead of demolishing our newly built bathroom, sealing the WC perimeter with Brass & Aluminium strips and placing Brass Shree Yantra in the Mandir restored calm.",
    quoteHi:
      "नए बाथरूम को तोड़े बिना पीतल-एल्युमिनियम पट्टी से सीमा सील की गई और पूजा में श्री यंत्र से घर में शांति लौटी।",
    remedyApplied: "Brass & Aluminium Vastu Strips + Brass Shree Yantra",
  },
  {
    id: "case-industrial-sw-se",
    tagEn: "Industrial & Factory · SE / SW · 120 Days (Illustrative Practice Pattern)",
    tagHi: "औद्योगिक / फैक्ट्री · आग्नेय / नैऋत्य · 120 दिन (उदाहरण पैटर्न)",
    headlineEn: "Machinery downtime & finished-goods dispatch bottlenecks resolved on active floor",
    headlineHi: "फैक्ट्री उत्पादन रोके बिना मशीनरी खराबी और माल प्रेषण अवरोध में सुधार",
    quoteEn:
      "Re-zoning raw storage to South-West, anchoring corners with 45-Devta Panchdhatu Energy Rods, and balancing the SE transformer cut repeat stoppages.",
    quoteHi:
      "कच्चा माल SW में व्यवस्थित करने, पंचधातु रॉड लगाने और SE ट्रांसफॉर्मर संतुलन से बार-बार होने वाली रुकावटें कम हुईं।",
    remedyApplied: "45-Devta Panchdhatu Energy Rods + Copper Balancing Strip",
  },
];
