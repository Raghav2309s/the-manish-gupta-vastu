export interface NavItem {
  id: string;
  href: string;
  labelEn: string;
  labelHi: string;
  kind: "vertical" | "pillar";
}

export interface PracticeVerticalMeta extends NavItem {
  kind: "vertical";
  homeAnchor: string;
  badgeEn: string;
  badgeHi: string;
  summaryEn: string;
  summaryHi: string;
  ctaEn: string;
  ctaHi: string;
}

export const PRACTICE_VERTICALS: PracticeVerticalMeta[] = [
  {
    id: "vastu-astro-vastu",
    href: "/tools",
    homeAnchor: "#vastu-astro-vastu",
    labelEn: "Vastu & Astro-Vastu",
    labelHi: "वास्तु व एस्ट्रो-वास्तु",
    kind: "vertical",
    badgeEn: "Vertical 01 · Spatial Diagnostics",
    badgeHi: "स्तंभ 01 · स्थानिक निदान",
    summaryEn:
      "45-Devta Mandala, 16-Zone Panch Tatva color rules, Ayadi Hasta proportions, and 60-second home scoring.",
    summaryHi:
      "45-देवता मंडल, 16-ज़ोन पंच तत्व रंग विज्ञान, आयादि हस्त अनुपात और 60-सेकंड गृह वास्तु स्कोरिंग।",
    ctaEn: "Open Vastu Tools",
    ctaHi: "वास्तु टूल खोलें",
  },
  {
    id: "numerology",
    href: "/numerology",
    homeAnchor: "#numerology",
    labelEn: "Numerology",
    labelHi: "अंक ज्योतिष",
    kind: "vertical",
    badgeEn: "Vertical 02 · Birth & Property Sync",
    badgeHi: "स्तंभ 02 · जन्म व मकान अंक समन्वय",
    summaryEn:
      "Vedic Moolank, Bhagyank, house/office number harmony, and personal planetary direction alignment.",
    summaryHi:
      "वैदिक मूलांक, भाग्यांक, मकान/ऑफिस नंबर सामंजस्य और व्यक्तिगत ग्रह-दिशा संतुलन।",
    ctaEn: "Explore Numerology",
    ctaHi: "अंक ज्योतिष देखें",
  },
  {
    id: "consultations",
    href: "/consultation",
    homeAnchor: "#consultations",
    labelEn: "Consultations",
    labelHi: "परामर्श",
    kind: "vertical",
    badgeEn: "Vertical 03 · 1-on-1 Audits",
    badgeHi: "स्तंभ 03 · व्यक्तिगत परामर्श",
    summaryEn:
      "Non-demolition Residential, Commercial, Industrial & Factory Vastu audits and Numerology reviews from ₹2,100.",
    summaryHi:
      "बिना तोड़फोड़ आवासीय, व्यावसायिक व फैक्ट्री वास्तु ऑडिट और अंक ज्योतिष सत्र (₹2,100 से प्रारंभ)।",
    ctaEn: "Compare Tiers",
    ctaHi: "परामर्श पैकेज देखें",
  },
  {
    id: "shop",
    href: "/shop/all",
    homeAnchor: "#shop",
    labelEn: "Shop",
    labelHi: "स्टोर",
    kind: "vertical",
    badgeEn: "Vertical 04 · Authentic Metallurgy",
    badgeHi: "स्तंभ 04 · प्रमाणिक उपाय स्टोर",
    summaryEn:
      "100% Virgin Brass idols, 3D Meru Shree Yantras, Panchdhatu rods, and zero-demolition metal barrier strips.",
    summaryHi:
      "100% वर्जिन पीतल मूर्तियां, मेरू श्री यंत्र, पंचधातु रॉड और बिना तोड़फोड़ धातु वास्तु पट्टियां।",
    ctaEn: "Browse Remedies",
    ctaHi: "उपाय स्टोर देखें",
  },
  {
    id: "academy",
    href: "/academy",
    homeAnchor: "#academy",
    labelEn: "Academy",
    labelHi: "अकादमी",
    kind: "vertical",
    badgeEn: "Vertical 05 · Live Certification",
    badgeHi: "स्तंभ 05 · लाइव प्रशिक्षण",
    summaryEn:
      "3-tier live mentorship covering Foundational Vastu, Practical Astrology & Numerology, and Master Astro-Vastu.",
    summaryHi:
      "आधारभूत वास्तु, व्यावहारिक ज्योतिष व अंक शास्त्र तथा मास्टर एस्ट्रो-वास्तु के 3 लाइव पाठ्यक्रम।",
    ctaEn: "View Curriculum",
    ctaHi: "पाठ्यक्रम देखें",
  },
];

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  ...PRACTICE_VERTICALS,
  {
    id: "knowledge-centre",
    href: "/guides",
    labelEn: "Knowledge Centre",
    labelHi: "ज्ञान केंद्र",
    kind: "pillar",
  },
  {
    id: "about-manish-gupta",
    href: "/about",
    labelEn: "About Manish Gupta",
    labelHi: "मनीष गुप्ता परिचय",
    kind: "pillar",
  },
];
