export interface QuizQuestion {
  id: string;
  questionEn: string;
  questionHi: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
}

export interface VastuGuide {
  slug: string;
  category: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  readTimeMin: number;
  updatedAt: string;
  sections: Array<{
    headingEn: string;
    bodyEn: string;
  }>;
  quiz: QuizQuestion[];
}

export const VASTU_GUIDES: VastuGuide[] = [
  {
    slug: "45-devta-energy-field-basics",
    category: "Core Architecture",
    titleEn: "Understanding the 45-Devta Vastu Purusha Mandala",
    titleHi: "45-देवता वास्तु पुरुष मंडल को समझें",
    summaryEn:
      "How traditional 45-Devta directional energy fields map to residential rooms, commercial cash desks, and industrial machinery without superstition.",
    summaryHi:
      "जानिए कैसे पारंपरिक 45-देवता ऊर्जा क्षेत्र बिना अंधविश्वास के घर, ऑफिस और फैक्ट्री लेआउट में लागू होते हैं।",
    readTimeMin: 6,
    updatedAt: "2026-12-01",
    sections: [
      {
        headingEn: "What is the 45-Devta Mandala?",
        bodyEn:
          "The Vastu Purusha Mandala divides any enclosed site—whether an apartment, showroom, or factory shed—into 45 distinct directional energy zones: Brahma at the center, surrounded by 4 inner ring Devtas, 8 intermediate Devtas, and 32 outer perimeter Devtas.",
      },
      {
        headingEn: "Non-Demolition Remedies Over Structural Changes",
        bodyEn:
          "When a toilet falls in Ishanya (NE) or an electrical transformer sits out of Agneya (SE), modern Vastu balances elemental polarity using calibrated Virgin Brass, Electrolytic Copper, or Aluminium barrier strips paired with functional zone adjustments.",
      },
    ],
    quiz: [
      {
        id: "q-devta-count",
        questionEn: "How many distinct energy fields surround and compose the traditional Vastu Purusha Mandala?",
        questionHi: "पारंपरिक वास्तु पुरुष मंडल में कुल कितने ऊर्जा क्षेत्र होते हैं?",
        options: ["16 Devtas", "32 Devtas", "45 Devtas", "64 Devtas"],
        correctIndex: 2,
        explanationEn: "The classical Mandala comprises 1 central Brahma field, 12 inner fields, and 32 outer perimeter fields totaling 45 Devtas.",
      },
      {
        id: "q-ne-toilet",
        questionEn: "Which non-demolition barrier remedies a Water/Space clash when a toilet sits in the North-East?",
        questionHi: "ईशान कोण में शौचालय के तत्व टकराव को संतुलित करने के लिए बिना तोड़फोड़ क्या प्रयोग किया जाता है?",
        options: ["Red paint on ceiling", "Brass & Aluminium Vastu barrier strips", "Removing North windows", "Dark charcoal flooring"],
        correctIndex: 1,
        explanationEn: "Brass and Aluminium barrier strips seal zone leakage around the WC without breaking masonry.",
      },
    ],
  },
  {
    slug: "panch-tatva-color-science",
    category: "Spatial Physics",
    titleEn: "Panch Tatva Five-Element Color & Material Guide",
    titleHi: "पंच तत्व रंग और सामग्री विज्ञान",
    summaryEn:
      "Map Water (N–NE), Air (E–ESE), Fire (SE–S), Earth (SSW–SW), and Space (W–NW) colors accurately across your walls and interior surfaces.",
    summaryHi:
      "जल (N–NE), वायु (E–ESE), अग्नि (SE–S), पृथ्वी (SSW–SW) और आकाश (W–NW) के अनुसार सटीक रंग चयन।",
    readTimeMin: 5,
    updatedAt: "2026-12-01",
    sections: [
      {
        headingEn: "Why Anti-Element Colors Disrupt Zones",
        bodyEn:
          "Painting a Water-governed North entrance deep fiery red or placing blue tones in the South-East Agneya zone creates an immediate elemental conflict. Selecting muted, natural finishes aligned with each sector keeps spaces calm and purposeful.",
      },
      {
        headingEn: "Practical Material Pairing",
        bodyEn:
          "Use Warm Sandstone and Ochre hues in the South-West Earth zone, Pure Alabaster and metallic accents in West/NW Space zones, and soft sage or bamboo textures in the East Air belt.",
      },
    ],
    quiz: [
      {
        id: "q-fire-zone",
        questionEn: "Which Vastu sector is governed by the Fire (Agni) Tatva?",
        questionHi: "अग्नि तत्व किस वास्तु क्षेत्र का प्रतिनिधित्व करता है?",
        options: ["N–NE", "E–ESE", "SE–S", "W–NW"],
        correctIndex: 2,
        explanationEn: "South-East through South (SE–SSE–S) is governed by Fire (Agni), favoring terracotta and warm coral accents.",
      },
      {
        id: "q-earth-colors",
        questionEn: "Which paint palette balances the South-West (Earth) sector?",
        questionHi: "दक्षिण-पश्चिम (पृथ्वी तत्व) क्षेत्र के लिए कौन-से रंग अनुकूल हैं?",
        options: ["Warm Sandstone & Ochre Yellow", "Cobalt Blue & Black", "Bright Neon Green", "Silver & Charcoal"],
        correctIndex: 0,
        explanationEn: "Earth responds best to Warm Sandstone, Ochre Yellow, and earthy beige tones.",
      },
    ],
  },
  {
    slug: "industrial-commercial-vastu-flow",
    category: "Commercial & Industrial",
    titleEn: "Industrial, Factory & Commercial Vastu Layout Principles",
    titleHi: "औद्योगिक, फैक्ट्री और व्यावसायिक वास्तु सिद्धांत",
    summaryEn:
      "Align heavy machinery, electrical transformers, raw material storage, and finished-goods dispatch for smoother plant and office operations.",
    summaryHi:
      "फैक्ट्री की भारी मशीनरी, ट्रांसफॉर्मर, कच्चे माल और तैयार माल प्रेषण का सही वास्तु क्रम।",
    readTimeMin: 7,
    updatedAt: "2026-12-01",
    sections: [
      {
        headingEn: "Heavy Load & Power Zoning in Factories",
        bodyEn:
          "Heavy manufacturing equipment, presses, and raw material reserves anchor best in the South-West Earth belt, while boilers, generators, and HT electrical transformers belong in the South-East Fire quadrant.",
      },
      {
        headingEn: "Inventory Movement & North-West Dispatch",
        bodyEn:
          "Finished goods stacked in the North-West (Vayavya) move outward reliably toward buyers, preventing slow-moving inventory bottlenecks in active commercial warehouses.",
      },
    ],
    quiz: [
      {
        id: "q-factory-dispatch",
        questionEn: "Which zone in an industrial warehouse supports rapid movement of finished goods for dispatch?",
        questionHi: "फैक्ट्री गोदाम में तैयार माल की तेज़ निकासी (डिस्पैच) के लिए कौन-सी दिशा उपयुक्त है?",
        options: ["South-West corner", "North-West (Vayavya)", "North-East Mandir", "Center Brahma Sthana"],
        correctIndex: 1,
        explanationEn: "North-West (Air/Space movement) keeps finished inventory flowing toward sales and dispatch.",
      },
    ],
  },
  {
    slug: "ayadi-shadvarga-hasta-formulas",
    category: "Sacred Geometry",
    titleEn: "Ayadi Shadvarga: Proportion & Resonance in Hasta Units",
    titleHi: "आयादि षड्वर्ग: हस्त माप और अनुपात गणना",
    summaryEn:
      "Learn how traditional Indian architecture converts room lengths into Hastas (18 inches) to test Aya, Vyaya, Riksh, Yoni, Vara, and Tithi.",
    summaryHi:
      "जानिए कैसे पारंपरिक वास्तु लंबाई-चौड़ाई को हस्त (18 इंच) में बदलकर आय, व्यय, नक्षत्र और योनि की गणना करता है।",
    readTimeMin: 6,
    updatedAt: "2026-12-01",
    sections: [
      {
        headingEn: "Why Aya Must Exceed Vyaya",
        bodyEn:
          "By converting area A into square Hastas, Aya = (A × 8) mod 12 measures incoming vitality while Vyaya = (A × 9) mod 10 measures outflow. Dimensions where Aya > Vyaya and Yoni = (A × 3) mod 8 yields an odd remainder (1, 3, 5, or 7) are traditionally auspicious.",
      },
    ],
    quiz: [
      {
        id: "q-yoni-auspicious",
        questionEn: "In Ayadi Shadvarga, which Yoni remainders from (A × 3) mod 8 are auspicious?",
        questionHi: "आयादि षड्वर्ग में (A × 3) mod 8 से प्राप्त कौन-से योनि शेष शुभ माने जाते हैं?",
        options: ["Even remainders (2, 4, 6, 0)", "Odd remainders (1 Dhwaja, 3 Simha, 5 Vrishabha, 7 Gaja)", "Only 0", "Only 4 and 8"],
        correctIndex: 1,
        explanationEn: "Odd Yoni remainders — 1 (Dhwaja), 3 (Simha), 5 (Vrishabha), and 7 (Gaja) — signify stable auspicious orientation.",
      },
    ],
  },
  {
    slug: "bhagavad-gita-ch9-v22-spatial-harmony",
    category: "Scriptural Anchor",
    titleEn: "Bhagavad Gita Ch. 9 V. 22 & Mindful Spaces",
    titleHi: "श्रीमद्भगवद्गीता अध्याय 9 श्लोक 22 और वास्तु समन्वय",
    summaryEn:
      "Exploring Yogakshema (preserving what you have and providing what you need) alongside daily spatial rhythm and dharmic clarity.",
    summaryHi:
      "योगक्षेम के सिद्धांत का दैनिक जीवन और निवास स्थान के अनुशासन से संबंध।",
    readTimeMin: 4,
    updatedAt: "2026-12-01",
    sections: [
      {
        headingEn: "Yogakshema in Everyday Architecture",
        bodyEn:
          "Chapter 9 Verse 22 — Ananyaschintayanto mam ye janah paryupasate — reminds householders that devotion, steady effort, and harmonious living spaces reinforce mental stillness rather than fear-driven superstition.",
      },
    ],
    quiz: [
      {
        id: "q-gita-concept",
        questionEn: "Which key assurance does Bhagavad Gita Chapter 9 Verse 22 convey alongside disciplined daily practice?",
        questionHi: "भगवद्गीता अध्याय 9 श्लोक 22 में किस प्रमुख सिद्धांत का उल्लेख है?",
        options: ["Yogakshema (attainment and preservation)", "Demolishing walls monthly", "Avoiding East sunlight", "Ignoring personal effort"],
        correctIndex: 0,
        explanationEn: "Verse 22 speaks of Yogakshema — sustaining what is earned and supporting steady righteous living.",
      },
    ],
  },
  {
    slug: "vedic-numerology-moolank-house-harmony",
    category: "Vedic Numerology",
    titleEn: "Vedic Numerology: How Moolank, Bhagyank & House Numbers Interact",
    titleHi: "वैदिक अंक ज्योतिष: मूलांक, भाग्यांक और मकान नंबर का समन्वय",
    summaryEn:
      "Understand how birth-day root (Moolank), full-date destiny root (Bhagyank), and flat or office unit numbers harmonize with directional Vastu zones.",
    summaryHi:
      "जानिए कैसे जन्म-दिवस मूलांक, पूर्ण जन्मतिथि भाग्यांक और फ्लैट/ऑफिस नंबर वास्तु दिशाओं के साथ संतुलित किए जाते हैं।",
    readTimeMin: 6,
    updatedAt: "2026-12-15",
    sections: [
      {
        headingEn: "Moolank (Driver) vs. Bhagyank (Conductor)",
        bodyEn:
          "In Vedic Ank Jyotish, Moolank is derived from the birth day alone (1–31 reduced to 1–9) and reflects personal temperament and daily decision rhythm. Bhagyank sums every digit of DD + MM + YYYY down to 1–9, indicating long-term life trajectory and supportive spatial environments.",
      },
      {
        headingEn: "Balancing Property Numbers Without Fear or Superstition",
        bodyEn:
          "When a flat or factory plot number carries a planetary vibration that contrasts with the primary earner's Moolank (for instance, an 8 Saturn unit for a 1 Sun native), ethical Astro-Vastu never prescribes panic or distress sales. Instead, threshold cleanliness, balanced nameplate typography, and activating the occupant's favorable compass sector restore calm equilibrium.",
      },
    ],
    quiz: [
      {
        id: "q-numerology-moolank",
        questionEn: "How is a person's Moolank (Psychic/Root Number) calculated in Vedic Numerology?",
        questionHi: "वैदिक अंक ज्योतिष में किसी व्यक्ति का मूलांक कैसे निकाला जाता है?",
        options: [
          "Reducing only the birth day (DD) digits to 1–9",
          "Multiplying birth month by birth year",
          "Counting vowels in the city name",
          "Measuring plot width in metres",
        ],
        correctIndex: 0,
        explanationEn: "Moolank reduces the digits of the birth day (DD) alone to a single digit from 1 to 9 (e.g., 28 -> 2 + 8 = 10 -> 1).",
      },
      {
        id: "q-numerology-ethics",
        questionEn: "What is the non-demolition approach when a flat number contrasts with an occupant's Moolank?",
        questionHi: "जब फ्लैट नंबर निवासी के मूलांक से भिन्न ग्रह का हो तो व्यावहारिक उपाय क्या है?",
        options: [
          "Immediately abandon or demolish the house",
          "Harmonize entrance palette, nameplate clarity, and the occupant's favorable Vastu zone",
          "Paint every ceiling pitch black",
          "Block all East windows permanently",
        ],
        correctIndex: 1,
        explanationEn: "Balanced nameplate finishes, threshold cleanliness, and supporting the native's favorable compass zone harmonize planetary contrast peacefully.",
      },
    ],
  },
];

export interface FestivalEvent {
  nameEn: string;
  nameHi: string;
  dateIso: string; // YYYY-MM-DD
  vastuTipEn: string;
  vastuTipHi: string;
  recommendedZone: string;
}

export const HINDU_FESTIVALS: FestivalEvent[] = [
  {
    nameEn: "Makar Sankranti",
    nameHi: "मकर संक्रांति",
    dateIso: "2027-01-14",
    vastuTipEn: "Open East & North-East windows at sunrise to welcome Uttarayana solar flow.",
    vastuTipHi: "उत्तरायण सूर्य ऊर्जा के स्वागत हेतु सूर्योदय पर पूर्व और ईशान खिड़कियां खोलें।",
    recommendedZone: "East / NE",
  },
  {
    nameEn: "Vasant Panchami",
    nameHi: "वसंत पंचमी",
    dateIso: "2027-02-11",
    vastuTipEn: "Declutter study desks in North-East & West; add warm saffron or brass accents.",
    vastuTipHi: "ईशान और पश्चिम के अध्ययन क्षेत्र को व्यवस्थित कर केसरिया या पीतल का स्पर्श दें।",
    recommendedZone: "North-East",
  },
  {
    nameEn: "Maha Shivaratri",
    nameHi: "महाशिवरात्रि",
    dateIso: "2027-03-06",
    vastuTipEn: "Refresh Mandir copper vessels and meditate facing North or East for mental clarity.",
    vastuTipHi: "मंदिर के तांबे के पात्र स्वच्छ करें और उत्तर/पूर्व मुख करके ध्यान लगाएं।",
    recommendedZone: "North-East",
  },
  {
    nameEn: "Chaitra Navratri & Gudi Padwa",
    nameHi: "चैत्र नवरात्रि",
    dateIso: "2027-04-07",
    vastuTipEn: "Clean main entrance threshold and install a Copper Swastik/strip for fresh cycle energy.",
    vastuTipHi: "मुख्य द्वार की दहलीज को शुद्ध करें और नए संवत्सर की ऊर्जा हेतु तांबे का स्वास्तिक लगाएं।",
    recommendedZone: "Main Entrance",
  },
  {
    nameEn: "Akshaya Tritiya",
    nameHi: "अक्षय तृतीया",
    dateIso: "2027-05-09",
    vastuTipEn: "Activate North Kuber zone with pure brass Kuber Ji or Shree Yantra for lasting gains.",
    vastuTipHi: "अक्षय समृद्धि हेतु उत्तर दिशा में शुद्ध पीतल कुबेर जी या श्री यंत्र स्थापित करें।",
    recommendedZone: "North",
  },
  {
    nameEn: "Dhanteras & Diwali",
    nameHi: "धनतेरस व दीपावली",
    dateIso: "2026-11-08",
    vastuTipEn: "Light ghee lamps at main threshold and South-East Agneya corner for auspicious flow.",
    vastuTipHi: "मुख्य द्वार और आग्नेय कोण में घी के दीपक प्रज्वलित कर शुभ ऊर्जा बढ़ाएं।",
    recommendedZone: "North & SE",
  },
];
