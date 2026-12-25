import type { ConsultationService, RemedyProduct } from "./catalog.ts";
import type { Locale } from "../lib/i18n.ts";

export type CalculatorDisclaimerKey =
  | "general"
  | "devta-mandala"
  | "zone-color"
  | "ayadi"
  | "home-scorer"
  | "numerology";

export interface CalculatorDisclaimer {
  id: CalculatorDisclaimerKey;
  methodologyEn: string;
  methodologyHi: string;
  limitationEn: string;
  limitationHi: string;
}

export const CALCULATOR_DISCLAIMERS: Record<CalculatorDisclaimerKey, CalculatorDisclaimer> = {
  general: {
    id: "general",
    methodologyEn:
      "All tools run locally in your browser using classical 9×9 Vastu Purusha Mandala, 16-zone Panch Tatva, Ayadi Shadvarga Hasta, and Vedic base-9 digital root formulas.",
    methodologyHi:
      "सभी टूल्स आपके ब्राउज़र में शास्त्रीय 9×9 वास्तु पुरुष मंडल, 16-ज़ोन पंच तत्व, आयादि षड्वर्ग हस्त और वैदिक मूलांक सूत्रों से गणना करते हैं।",
    limitationEn:
      "Outputs are preliminary educational diagnostics assuming an orthogonal plot and approximate compass headings. They are not structural engineering, legal, financial, or medical advice—skewed plots (>7°), multi-floor cuts, and active industrial sheds require a scaled CAD/compass review.",
    limitationHi:
      "ये परिणाम नियमित आयताकार प्लॉट और अनुमानित दिशा पर आधारित प्रारंभिक शैक्षिक मार्गदर्शन हैं। ये सिविल इंजीनियरिंग, कानूनी, वित्तीय या चिकित्सकीय सलाह का विकल्प नहीं हैं — तिरछे प्लॉट (>7°) या फैक्ट्री लेआउट हेतु नक्शे की डिग्री जांच आवश्यक है।",
  },
  "devta-mandala": {
    id: "devta-mandala",
    methodologyEn:
      "Maps 1 central Brahma Bindu, 12 Inner Mandala fields, and 32 Outer 11.25° Padas across the classical 81-pada Paramasayika grid.",
    methodologyHi:
      "शास्त्रीय 81-पद परमशायिका ग्रिड पर 1 केंद्रीय ब्रह्म बिंदु, 12 आंतरिक देव और 32 बाहरी 11.25° पदों का मानचित्रण।",
    limitationEn:
      "Entrance valence (N4, N5, E3, E4, S3, S4, W3, W4) requires standing at the true geometric centroid (Brahmasthan) with a calibrated degree reading; L-shaped or cut corners shift angular boundaries.",
    limitationHi:
      "द्वार शुभता (N4, N5, E3, E4 आदि) की सटीक पहचान के लिए भवन के वास्तविक ज्यामितीय केंद्र (ब्रह्मस्थान) से डिग्री मापन आवश्यक है; कटे या L-आकार के प्लॉट में कोणीय सीमाएं बदल जाती हैं।",
  },
  "zone-color": {
    id: "zone-color",
    methodologyEn:
      "Evaluates room-to-sector compatibility across 16 angular zones (22.5° each) governed by the five Panch Tatva cycles (Water, Air, Fire, Earth, Space).",
    methodologyHi:
      "पांच पंच तत्व चक्रों (जल, वायु, अग्नि, पृथ्वी, आकाश) द्वारा शासित 16 कोणीय ज़ोन (प्रत्येक 22.5°) के आधार पर कक्ष और रंग अनुकूलता की जांच।",
    limitationEn:
      "Assesses a single room-zone pair in isolation; rooms straddling two adjacent zones, low natural daylight, or existing stone flooring should use subtle accent balancing rather than full-room repainting.",
    limitationHi:
      "यह एक समय में केवल एक कक्ष-दिशा युग्म का मूल्यांकन करता है; दो ज़ोन में फैले कमरों या कम प्राकृतिक प्रकाश वाले स्थानों में पूरे कमरे को रंगने के बजाय सूक्ष्म संतुलन अपनाएं।",
  },
  ayadi: {
    id: "ayadi",
    methodologyEn:
      "Converts dimensions to traditional Hastas (1 Hasta = 18 inches = 1.5 ft) and computes classical modular remainders on Area A: Aya (8A mod 12), Vyaya (9A mod 10), Riksh (8A mod 27), Yoni (3A mod 8), Vara (9A mod 7), and Tithi (9A mod 30).",
    methodologyHi:
      "लंबाई-चौड़ाई को पारंपरिक हस्त (1 हस्त = 18 इंच = 1.5 फीट) में बदलकर क्षेत्रफल A पर आय, व्यय, ऋक्ष/नक्षत्र, योनि, वार और तिथि शेषफल निकालता है।",
    limitationEn:
      "Classical Ayadi Shadvarga governs new-construction plinth proportions and independent plot boundaries; never break walls in existing apartments solely for modular remainders, and note that regional Agamas vary on Angula rounding.",
    limitationHi:
      "आयादि षड्वर्ग मुख्यतः नए निर्माण की नींव और स्वतंत्र प्लॉट अनुपात के लिए है; बने हुए फ्लैट या कमरों में केवल शेषफल के लिए कभी तोड़फोड़ न करें।",
  },
  "home-scorer": {
    id: "home-scorer",
    methodologyEn:
      "Aggregates 8 functional zones (+12.5 ideal, +6 neutral, 0 severe clash) across 8 primary compass directions into a 100-point heuristic index and 5-element bar balance.",
    methodologyHi:
      "8 प्रमुख घरेलू स्थानों (+12.5 आदर्श, +6 मध्यम, 0 गंभीर दोष) के आधार पर 100-अंकीय त्वरित वास्तु स्कोर और 5-तत्व संतुलन चार्ट तैयार करता है।",
    limitationEn:
      "Coarse 8-direction self-selection cannot distinguish critical 16-zone micro-sectors (such as SSW disposal vs. SW stability, or ESE churning vs. SE fire) and does not weight room square footage.",
    limitationHi:
      "8-दिशा का त्वरित चयन 16-ज़ोन के सूक्ष्म अंतर (जैसे SSW विसर्जन बनाम SW स्थिरता, या ESE बनाम SE अग्नि) और कमरों के क्षेत्रफल अनुपात को नहीं मापता।",
  },
  numerology: {
    id: "numerology",
    methodologyEn:
      "Computes Vedic Moolank (birth-day root 1–9) and Bhagyank (full Gregorian birth-date digital root 1–9) mapped to classical Navagraha rulers (1 Sun through 9 Mars).",
    methodologyHi:
      "जन्म दिवस से मूलांक (1–9) और पूर्ण जन्मतिथि से भाग्यांक (1–9) की गणना कर नवग्रह स्वामियों (1 सूर्य से 9 मंगल) व अनुकूल दिशाओं से जोड़ता है।",
    limitationEn:
      "Single-digit roots do not include full Vedic Kundli charts (Lagna, Nakshatra Pada, Mahadasha), compound-number subtleties, or multi-member family occupancy; intended as calm cultural guidance, never deterministic prediction.",
    limitationHi:
      "एकल-अंक गणना में पूर्ण जन्म-कुंडली (लग्न, नक्षत्र चरण, महादशा) और संयुक्त परिवार के सभी सदस्यों का प्रभाव शामिल नहीं होता; यह केवल शांत सांस्कृतिक मार्गदर्शन है।",
  },
};

export interface ChecklistDisplayItem {
  id: string;
  title: string;
  detail: string;
}

export function getPdpOrderChecklist(
  product: RemedyProduct,
  locale: Locale,
): ChecklistDisplayItem[] {
  if (locale === "hi") {
    return [
      {
        id: "true-north-zone",
        title: "1. केंद्र (ब्रह्मस्थान) से दिशा सत्यापन",
        detail: `मुख्य द्वार पर खड़े होकर नहीं, बल्कि घर/ऑफिस के केंद्र से कम्पास द्वारा लक्ष्य क्षेत्र (${product.zoneBadgeHi}) की पुष्टि करें।`,
      },
      {
        id: "metallurgy-surface-fit",
        title: "2. धातु शुद्धता, माप एवं स्थापना स्थान",
        detail: `${product.puritySpec} · ${product.weightLabel} (${product.dimensions}) — बिना किसी तोड़फोड़ के सूखी शेल्फ, पूजा स्थान या 4 मिमी टाइल जॉइंट के लिए उपयुक्त।`,
      },
      {
        id: "box-dispatch-policy",
        title: "3. बॉक्स सामग्री, डिस्पैच एवं रिटर्न नीति",
        detail:
          "5-चरणीय हिंदी/अंग्रेज़ी स्थापना गाइड सहित जोधपुर से 24–48 घंटे में डिस्पैच; ₹4,000+ पर मुफ्त शिपिंग, 2+ उपायों पर 10% बंडल छूट और 30-दिन अप्रयुक्त रिटर्न सहायता।",
      },
      {
        id: "complex-plan-escalation",
        title: "4. तिरछे प्लॉट या बहु-दोष नक्शे हेतु सलाह",
        detail:
          "यदि आपका प्लॉट L-आकार का है, 10° से अधिक घुमा हुआ है, या कई गंभीर दोष हैं, तो स्थायी ग्राउट सीलिंग से पहले ₹2,100 नक्शा समीक्षा चुनें।",
      },
    ];
  }

  return [
    {
      id: "true-north-zone",
      title: "1. True-North Zone Verification From Center",
      detail: `Confirm ${product.zoneBadgeEn} standing at your property's geometric center (Brahmasthan) with a compass—not facing outward from the front door.`,
    },
    {
      id: "metallurgy-surface-fit",
      title: "2. Metallurgy, Footprint & Zero-Demolition Fit",
      detail: `${product.puritySpec} · ${product.weightLabel} (${product.dimensions}) — verify shelf clearance or dry 4 mm tile-grout line before installation.`,
    },
    {
      id: "box-dispatch-policy",
      title: "3. What's Included, Dispatch SLA & Returns",
      detail:
        "Ships in 24–48 hrs from Jodhpur with a bilingual 5-step installation & 21-day consistency card; automatic 10% bundle on 2+ items, free shipping ₹4,000+, and 30-day unused return support.",
    },
    {
      id: "complex-plan-escalation",
      title: "4. When to Verify Your Floor Plan First",
      detail:
        "If your layout is irregular, rotated >10° off cardinal North, or combines multiple severe zone clashes, pair with a ₹2,100 Plan Review before sealing floor strips.",
    },
  ];
}

export interface BilingualChecklistItem {
  id: string;
  titleEn: string;
  titleHi: string;
  detailEn: string;
  detailHi: string;
}

export const BOOKING_PREP_CHECKLIST: BilingualChecklistItem[] = [
  {
    id: "scaled-floor-plan",
    titleEn: "1. To-Scale Floor Plan or Dimensioned Sketch",
    titleHi: "1. माप सहित नक्शा (Floor Plan) या स्पष्ट स्केच",
    detailEn:
      "Architectural PDF/JPG or neat hand sketch showing room boundaries, entrance door, kitchen stove, WC seats, staircase, and water tanks (plus machinery bays for factories).",
    detailHi:
      "कमरे, मुख्य द्वार, रसोई चूल्हा, शौचालय, सीढ़ी और पानी की टंकी (फैक्ट्री हेतु मशीनरी/बॉयलर) दर्शाने वाला PDF/फोटो या साफ हाथ का नक्शा।",
  },
  {
    id: "compass-degree-reading",
    titleEn: "2. Center-Point Compass Degree Reading (0°–360°)",
    titleHi: "2. भवन केंद्र से सटीक कम्पास डिग्री (0°–360°)",
    detailEn:
      "Stand near the center of your home/site away from heavy steel appliances and note the exact magnetic heading facing your main entrance or front road.",
    detailHi:
      "घर या प्लॉट के मध्य भाग में खड़े होकर मुख्य द्वार या सामने की सड़क की सटीक कम्पास डिग्री नोट करें।",
  },
  {
    id: "birth-and-unit-details",
    titleEn: "3. Primary Occupant Birth Date & House/Unit Number",
    titleHi: "3. मुख्य निवासी की जन्मतिथि व मकान/फ्लैट नंबर",
    detailEn:
      "Full Date of Birth (plus birth time/city if available) and flat/plot/office number so Astro-Vastu and Moolank/Bhagyank sync are included.",
    detailHi:
      "एस्ट्रो-वास्तु एवं मूलांक/भाग्यांक समन्वय हेतु जन्मतिथि (समय व स्थान उपलब्ध हो तो) तथा मकान/ऑफिस नंबर तैयार रखें।",
  },
  {
    id: "scope-and-turnaround",
    titleEn: "4. Top 2–3 Practical Priorities & 48-Hr Non-Demolition Scope",
    titleHi: "4. शीर्ष 2–3 प्राथमिकताएं एवं 48-घंटे बिना तोड़फोड़ रिपोर्ट दायरा",
    detailEn:
      "List concrete concerns (sleep, receivables, plant downtime, pre-purchase check). Written zero-demolition report arrives within 48 hrs (48–72 hrs for Industrial CAD).",
    detailHi:
      "अपनी मुख्य प्राथमिकताएं लिखें; 48 घंटे में (औद्योगिक CAD हेतु 48–72 घंटे) लिखित बिना तोड़फोड़ रिपोर्ट प्रदान की जाती है।",
  },
];

export interface CompletenessAuditReport {
  id: string;
  uiComplete: boolean;
  missingUiFields: string[];
  launchGaps: string[];
}

export function evaluatePdpCompleteness(product: RemedyProduct): CompletenessAuditReport {
  const missing: string[] = [];
  if (!product.nameEn.trim() || !product.nameHi.trim()) missing.push("bilingualName");
  if (!(product.priceInr > 0 && product.mrpInr >= product.priceInr)) missing.push("validInrPricing");
  if (!product.puritySpec.trim() || !product.weightLabel.trim() || !product.dimensions.trim()) {
    missing.push("physicalSpecs");
  }
  if (!product.zoneBadgeEn.trim() || !product.zoneBadgeHi.trim()) missing.push("zonePlacementBadge");
  if (!product.dispatchNoteEn.trim() || !product.dispatchNoteHi.trim()) missing.push("dispatchSla");
  if (product.installStepsEn.length !== 5 || product.installStepsHi.length !== 5) {
    missing.push("fiveStepInstallProtocol");
  }
  if (product.symptomsEn.length < 4 || product.symptomsHi.length < 4) missing.push("symptomChecklist");
  if (product.comparisonRows.length < 4) missing.push("comparisonTable");
  if (product.faqs.length < 3) missing.push("bilingualFaqs");
  if (!product.pairWithProductId) missing.push("pairedBundleProduct");

  return {
    id: product.id,
    uiComplete: missing.length === 0,
    missingUiFields: missing,
    launchGaps: [
      "Replace geometric SVG placeholder with real studio brass/yantra photography",
      "Connect live Razorpay Order API + server-side inventory/GST invoice generation",
      "Confirm HSN tax code and courier volumetric shipping slab with Manish Gupta",
    ],
  };
}

export function evaluateBookingTierCompleteness(
  service: ConsultationService,
): CompletenessAuditReport {
  const missing: string[] = [];
  if (!service.titleEn.trim() || !service.titleHi.trim()) missing.push("bilingualTitle");
  if (!service.subtitleEn.trim() || !service.subtitleHi.trim()) missing.push("bilingualSubtitle");
  if (!(service.priceInr > 0)) missing.push("validSessionFee");
  if (!service.durationEn.trim() || !service.turnaroundEn.trim()) missing.push("durationAndSla");
  if (service.deliverablesEn.length < 3 || service.deliverablesHi.length < 3) {
    missing.push("bilingualDeliverables");
  }

  return {
    id: service.id,
    uiComplete: missing.length === 0,
    missingUiFields: missing,
    launchGaps: [
      "Wire floor-plan <input type='file'> to presigned S3/R2 object storage (currently captures filename only)",
      "Attach live slot calendar (Cal.com or studio slot API) + Razorpay fee capture before confirmation",
      "Persist booking intake records to database with practitioner admin notification",
    ],
  };
}
