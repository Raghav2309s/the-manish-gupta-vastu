export const VASTU_16_ZONES = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSW",
  "SW",
  "WSW",
  "W",
  "WNW",
  "NW",
  "NNW",
] as const;

export type VastuZone = (typeof VASTU_16_ZONES)[number];

export const VASTU_8_DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;
export type Vastu8Direction = (typeof VASTU_8_DIRECTIONS)[number];

export type PanchTatva = "Water" | "Air" | "Fire" | "Earth" | "Space";
export type RoomType = "Bedroom" | "Kitchen" | "Toilet" | "Mandir" | "Office";
export type DimensionUnit = "feet" | "inches" | "hastas";

export interface TatvaMeta {
  element: PanchTatva;
  elementHi: string;
  zonesLabel: string;
  balancedColors: string[];
  balancedColorsHi: string[];
  avoidColors: string[];
  colorSwatchHex: string;
}

export const PANCH_TATVA_META: Record<PanchTatva, TatvaMeta> = {
  Water: {
    element: "Water",
    elementHi: "जल (Water)",
    zonesLabel: "NNW · N · NNE · NE",
    balancedColors: ["Cream", "Light Blue", "Soft Ivory", "Seafoam White"],
    balancedColorsHi: ["क्रीम", "हल्का नीला", "आइवरी", "समुद्री सफेद"],
    avoidColors: ["Bright Red", "Terracotta", "Deep Yellow"],
    colorSwatchHex: "#2B5B6C",
  },
  Air: {
    element: "Air",
    elementHi: "वायु (Air)",
    zonesLabel: "ENE · E · ESE",
    balancedColors: ["Pastel Green", "Mint Sage", "Warm Off-White", "Light Bamboo"],
    balancedColorsHi: ["पेस्टल हरा", "मिंट सेज", "हल्का सफेद", "हल्का बांस रंग"],
    avoidColors: ["Metallic Grey", "Charcoal", "Stark Silver"],
    colorSwatchHex: "#2C6B4F",
  },
  Fire: {
    element: "Fire",
    elementHi: "अग्नि (Fire)",
    zonesLabel: "SE · SSE · S",
    balancedColors: ["Terracotta", "Pastel Green", "Warm Coral", "Muted Peach"],
    balancedColorsHi: ["टेराकोटा", "पेस्टल हरा", "कोरल", "हल्का पीच"],
    avoidColors: ["Cobalt Blue", "Midnight Black", "Dark Teal"],
    colorSwatchHex: "#C26D2D",
  },
  Earth: {
    element: "Earth",
    elementHi: "पृथ्वी (Earth)",
    zonesLabel: "SSW · SW",
    balancedColors: ["Warm Sandstone", "Ochre Yellow", "Beige", "Soft Mustard"],
    balancedColorsHi: ["सैंडस्टोन", "गेरुआ पीला", "बेज", "हल्का सरसों रंग"],
    avoidColors: ["Deep Green", "Dark Blue", "Black"],
    colorSwatchHex: "#D4A84B",
  },
  Space: {
    element: "Space",
    elementHi: "आकाश (Space)",
    zonesLabel: "WSW · W · WNW · NW",
    balancedColors: ["Pure Alabaster", "Pearl Grey", "Champagne Brass", "Silver White"],
    balancedColorsHi: ["शुद्ध सफेद", "मोती ग्रे", "शैम्पेन पीतल", "सिल्वर सफेद"],
    avoidColors: ["Fiery Red", "Bright Green"],
    colorSwatchHex: "#5C636E",
  },
};

export const ZONE_ELEMENT_MAP: Record<VastuZone, PanchTatva> = {
  NNW: "Water",
  N: "Water",
  NNE: "Water",
  NE: "Water",
  ENE: "Air",
  E: "Air",
  ESE: "Air",
  SE: "Fire",
  SSE: "Fire",
  S: "Fire",
  SSW: "Earth",
  SW: "Earth",
  WSW: "Space",
  W: "Space",
  WNW: "Space",
  NW: "Space",
};

export interface ZoneColorEvaluation {
  room: RoomType;
  zone: VastuZone;
  element: PanchTatva;
  elementHi: string;
  balancedColors: string[];
  balancedColorsHi: string[];
  avoidColors: string[];
  status: "ideal" | "neutral" | "conflict";
  conflictTitle: string;
  conflictTitleHi: string;
  remedy: string;
  remedyHi: string;
  recommendedProductIds: string[];
}

interface RoomRule {
  ideal: VastuZone[];
  conflict: VastuZone[];
  conflictLabel: string;
  conflictLabelHi: string;
  remedy: string;
  remedyHi: string;
  products: string[];
}

const ROOM_RULES: Record<RoomType, RoomRule> = {
  Bedroom: {
    ideal: ["SW", "S", "W", "NW"],
    conflict: ["NE", "SE", "SSW"],
    conflictLabel: "Restlessness or element over-stimulation in sleep zone",
    conflictLabelHi: "शयन कक्ष में तत्व असंतुलन और अशांति",
    remedy: "Ground the bed perimeter with Earth tones and place a Brass Kamdhenu / grounding anchor in SW.",
    remedyHi: "पृथ्वी तत्व के रंगों का उपयोग करें और दक्षिण-पश्चिम में पीतल की कामधेनु स्थापित करें।",
    products: ["kamdhenu-cow-1kg", "brass-shree-yantra"],
  },
  Kitchen: {
    ideal: ["SE", "SSE", "NW", "E"],
    conflict: ["NE", "NNE", "N", "SW"],
    conflictLabel: "Fire–Water or Fire–Earth clash disrupting nourishment & cashflow",
    conflictLabelHi: "अग्नि-जल या अग्नि-पृथ्वी तत्व का टकराव",
    remedy: "Place a green Baroda stone slab beneath the stove and insert a Copper/Brass balancing strip without breaking tiles.",
    remedyHi: "चूल्हे के नीचे हरा पत्थर रखें और बिना तोड़फोड़ तांबे या पीतल की पट्टी लगाएं।",
    products: ["copper-vastu-strip", "brass-vastu-strip"],
  },
  Toilet: {
    ideal: ["SSW", "WNW", "ESE"],
    conflict: ["NE", "NNE", "N", "SW", "SE"],
    conflictLabel: "Severe drainage clash in Sacred Water, Stability, or Fire zone",
    conflictLabelHi: "पवित्र जल, स्थायित्व या अग्नि क्षेत्र में गंभीर दोष",
    remedy: "Seal perimeter energy with a non-demolition Brass or Aluminium Vastu strip around the toilet seat zone.",
    remedyHi: "बिना तोड़फोड़ पीतल या एल्युमिनियम वास्तु पट्टी से नकारात्मक ऊर्जा को संतुलित करें।",
    products: ["brass-vastu-strip", "aluminium-vastu-strip"],
  },
  Mandir: {
    ideal: ["NE", "NNE", "E", "N"],
    conflict: ["S", "SSW", "SW", "SE"],
    conflictLabel: "Sacred stillness placed in Fire or Disposal/Earth heavy zone",
    conflictLabelHi: "पूजा स्थल का अग्नि या भारी पृथ्वी क्षेत्र में होना",
    remedy: "Use Pure Alabaster / Cream backdrop, elevate altar facing East/North, and energize with Brass Shree Yantra.",
    remedyHi: "सफेद या क्रीम पृष्ठभूमि रखें, पूर्व/उत्तर मुख करें और पीतल का श्री यंत्र स्थापित करें।",
    products: ["brass-shree-yantra", "kuber-ji-brass-8in"],
  },
  Office: {
    ideal: ["N", "NE", "E", "W", "SW"],
    conflict: ["SSW", "WNW", "ESE"],
    conflictLabel: "Decision focus placed in disposal or anxiety micro-zone",
    conflictLabelHi: "निर्णय और कार्यक्षमता में अस्थिरता वाला क्षेत्र",
    remedy: "Balance desk direction facing North/East and activate gains with Kuber Ji 8\" Brass or Brass Owl idol.",
    remedyHi: "उत्तर/पूर्व की ओर मुख करके बैठें और कुबेर जी या पीतल का उल्लू स्थापित करें।",
    products: ["kuber-ji-brass-8in", "brass-owl-idol"],
  },
};

export function evaluateZoneColor(room: RoomType, zone: VastuZone): ZoneColorEvaluation {
  const element = ZONE_ELEMENT_MAP[zone];
  const tatva = PANCH_TATVA_META[element];
  const rule = ROOM_RULES[room];
  const status: ZoneColorEvaluation["status"] = rule.ideal.includes(zone)
    ? "ideal"
    : rule.conflict.includes(zone)
      ? "conflict"
      : "neutral";

  if (room === "Toilet" && (zone === "NE" || zone === "NNE" || zone === "N")) {
    return {
      room,
      zone,
      element,
      elementHi: tatva.elementHi,
      balancedColors: tatva.balancedColors,
      balancedColorsHi: tatva.balancedColorsHi,
      avoidColors: tatva.avoidColors,
      status: "conflict",
      conflictTitle: `Toilet in ${zone}: Water/Space anti-element clash`,
      conflictTitleHi: `${zone} में शौचालय: जल/आकाश तत्व टकराव`,
      remedy: "Apply a Brass & Aluminium Vastu barrier strip around the WC footprint (zero demolition).",
      remedyHi: "बिना तोड़फोड़ WC के चारों ओर पीतल और एल्युमिनियम वास्तु पट्टी लगाएं।",
      recommendedProductIds: ["brass-vastu-strip", "aluminium-vastu-strip"],
    };
  }

  return {
    room,
    zone,
    element,
    elementHi: tatva.elementHi,
    balancedColors: tatva.balancedColors,
    balancedColorsHi: tatva.balancedColorsHi,
    avoidColors: tatva.avoidColors,
    status,
    conflictTitle:
      status === "ideal"
        ? `${room} in ${zone} aligns cleanly with ${element} Tatva`
        : status === "conflict"
          ? `${room} in ${zone}: ${rule.conflictLabel}`
          : `${room} in ${zone}: Moderate compatibility`,
    conflictTitleHi:
      status === "ideal"
        ? `${zone} में ${room} ${tatva.elementHi} के पूर्ण अनुकूल है`
        : status === "conflict"
          ? `${zone} में ${room}: ${rule.conflictLabelHi}`
          : `${zone} में ${room}: मध्यम अनुकूलता`,
    remedy:
      status === "ideal"
        ? `Keep walls in ${tatva.balancedColors.slice(0, 2).join(" or ")} and avoid ${tatva.avoidColors[0]}.`
        : rule.remedy,
    remedyHi:
      status === "ideal"
        ? `दीवारों पर ${tatva.balancedColorsHi.slice(0, 2).join(" या ")} रंग रखें और ${tatva.avoidColors[0]} से बचें।`
        : rule.remedyHi,
    recommendedProductIds: rule.products,
  };
}

export interface AyadiResult {
  lengthHastas: number;
  widthHastas: number;
  areaSqHastas: number;
  aya: number;
  vyaya: number;
  riksh: number;
  yoni: number;
  yoniName: string;
  yoniAuspicious: boolean;
  vara: number;
  varaName: string;
  tithi: number;
  nakshatraName: string;
  ayaExceedsVyaya: boolean;
  overallStatus: "auspicious" | "mixed" | "needs_correction";
}

const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
  "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
  "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
] as const;

const YONI_NAMES = [
  "Kaka (Crow · 8)",
  "Dhwaja (Flag · 1)",
  "Dhooma (Smoke · 2)",
  "Simha (Lion · 3)",
  "Shwana (Dog · 4)",
  "Vrishabha (Bull · 5)",
  "Khara (Donkey · 6)",
  "Gaja (Elephant · 7)",
] as const;

const VARAS = [
  "Saturday (Shani)",
  "Sunday (Surya)",
  "Monday (Chandra)",
  "Tuesday (Mangal)",
  "Wednesday (Budh)",
  "Thursday (Guru)",
  "Friday (Shukra)",
] as const;

function toHastas(value: number, unit: DimensionUnit): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  if (unit === "hastas") return value;
  if (unit === "inches") return value / 18;
  return value / 1.5; // 1 Hasta = 18 inches = 1.5 feet
}

export function calculateAyadiShadvarga(
  length: number,
  width: number,
  unit: DimensionUnit = "feet",
): AyadiResult {
  const lengthHastas = Math.round(toHastas(length, unit) * 100) / 100;
  const widthHastas = Math.round(toHastas(width, unit) * 100) / 100;
  const rawArea = toHastas(length, unit) * toHastas(width, unit);
  const areaSqHastas = Math.round(rawArea * 100) / 100;

  const aya = Math.round(rawArea * 8) % 12;
  const vyaya = Math.round(rawArea * 9) % 10;
  const riksh = Math.round(rawArea * 8) % 27;
  const yoni = Math.round(rawArea * 3) % 8;
  const vara = Math.round(rawArea * 9) % 7;
  const tithi = Math.round(rawArea * 9) % 30;

  const yoniAuspicious = yoni === 1 || yoni === 3 || yoni === 5 || yoni === 7;
  const ayaExceedsVyaya = aya > vyaya;
  const nakshatraName = NAKSHATRAS[(riksh === 0 ? 27 : riksh) - 1];
  const yoniName = YONI_NAMES[yoni];
  const varaName = VARAS[vara];

  const overallStatus =
    ayaExceedsVyaya && yoniAuspicious
      ? "auspicious"
      : ayaExceedsVyaya || yoniAuspicious
        ? "mixed"
        : "needs_correction";

  return {
    lengthHastas,
    widthHastas,
    areaSqHastas,
    aya,
    vyaya,
    riksh,
    yoni,
    yoniName,
    yoniAuspicious,
    vara,
    varaName,
    tithi,
    nakshatraName,
    ayaExceedsVyaya,
    overallStatus,
  };
}

export type HomeFeatureKey =
  | "mainEntrance"
  | "kitchen"
  | "masterBedroom"
  | "mandir"
  | "toilets"
  | "undergroundTank"
  | "overheadTank"
  | "staircase";

export type HomeChecklistAnswers = Record<HomeFeatureKey, Vastu8Direction>;

export interface HomeQuestionItem {
  key: HomeFeatureKey;
  labelEn: string;
  labelHi: string;
  element: PanchTatva;
  ideal: Vastu8Direction[];
  severe: Vastu8Direction[];
  remedyHint: string;
}

export const HOME_CHECKLIST_QUESTIONS: HomeQuestionItem[] = [
  {
    key: "mainEntrance",
    labelEn: "Main Entrance",
    labelHi: "मुख्य द्वार",
    element: "Water",
    ideal: ["N", "NE", "E"],
    severe: ["SW", "S"],
    remedyHint: "Install Copper/Brass threshold pyramid strip & Swastik doorway plate.",
  },
  {
    key: "kitchen",
    labelEn: "Kitchen / Stove",
    labelHi: "रसोई घर / चूल्हा",
    element: "Fire",
    ideal: ["SE", "NW"],
    severe: ["NE", "SW"],
    remedyHint: "Place green granite / Baroda stone beneath burner with Brass border strip.",
  },
  {
    key: "masterBedroom",
    labelEn: "Master Bedroom",
    labelHi: "मास्टर बेडरूम",
    element: "Earth",
    ideal: ["SW", "S", "W"],
    severe: ["NE", "SE"],
    remedyHint: "Sleep with head South/East and ground with Earth-toned decor.",
  },
  {
    key: "mandir",
    labelEn: "Mandir / Puja Room",
    labelHi: "पूजा कक्ष / मंदिर",
    element: "Space",
    ideal: ["NE", "N", "E"],
    severe: ["SW", "S", "SE"],
    remedyHint: "Orient idols East/North-facing and place energized Brass Shree Yantra.",
  },
  {
    key: "toilets",
    labelEn: "Primary Toilet / WC",
    labelHi: "मुख्य शौचालय",
    element: "Space",
    ideal: ["NW", "W"],
    severe: ["NE", "SW", "SE"],
    remedyHint: "Seal negative zone leakage using Brass or Aluminium Vastu barrier strips.",
  },
  {
    key: "undergroundTank",
    labelEn: "Underground Water Tank",
    labelHi: "भूमिगत जल टैंक",
    element: "Water",
    ideal: ["N", "NE", "E"],
    severe: ["SW", "SE", "S"],
    remedyHint: "Balance sub-surface Water polarity with Silver/Brass wire or Vastu copper helix.",
  },
  {
    key: "overheadTank",
    labelEn: "Overhead Water Tank",
    labelHi: "छत की पानी की टंकी",
    element: "Earth",
    ideal: ["SW", "W", "S"],
    severe: ["NE", "N", "E"],
    remedyHint: "Paint overhead tank ochre/sandstone and place grounding Brass pyramid under support.",
  },
  {
    key: "staircase",
    labelEn: "Internal Staircase",
    labelHi: "मुख्य सीढ़ियां",
    element: "Air",
    ideal: ["SW", "S", "W"],
    severe: ["NE", "N"],
    remedyHint: "Avoid clutter under stairs; anchor ascending step edges with subtle brass strips.",
  },
];

export interface HomeBarChartResult {
  totalScore: number;
  grade: "Balanced Sanctuary" | "Moderate Alignment" | "Priority Correction Needed";
  gradeHi: string;
  questionScores: Array<{
    key: HomeFeatureKey;
    labelEn: string;
    labelHi: string;
    selected: Vastu8Direction;
    points: 12.5 | 6 | 0;
    status: "ideal" | "neutral" | "severe";
    remedyHint: string;
  }>;
  elementPercentages: Record<PanchTatva, number>;
  severeCount: number;
}

export function scoreHomeVastuChecklist(answers: HomeChecklistAnswers): HomeBarChartResult {
  const elementTotals: Record<PanchTatva, { earned: number; max: number }> = {
    Water: { earned: 0, max: 0 },
    Air: { earned: 0, max: 0 },
    Fire: { earned: 0, max: 0 },
    Earth: { earned: 0, max: 0 },
    Space: { earned: 0, max: 0 },
  };

  let totalScore = 0;
  let severeCount = 0;

  const questionScores = HOME_CHECKLIST_QUESTIONS.map((q) => {
    const selected = answers[q.key];
    let points: 12.5 | 6 | 0 = 6;
    let status: "ideal" | "neutral" | "severe" = "neutral";

    if (q.ideal.includes(selected)) {
      points = 12.5;
      status = "ideal";
    } else if (q.severe.includes(selected)) {
      points = 0;
      status = "severe";
      severeCount += 1;
    }

    totalScore += points;
    elementTotals[q.element].earned += points;
    elementTotals[q.element].max += 12.5;

    return {
      key: q.key,
      labelEn: q.labelEn,
      labelHi: q.labelHi,
      selected,
      points,
      status,
      remedyHint: q.remedyHint,
    };
  });

  const elementPercentages = (Object.keys(elementTotals) as PanchTatva[]).reduce(
    (acc, el) => {
      const bucket = elementTotals[el];
      acc[el] = bucket.max > 0 ? Math.round((bucket.earned / bucket.max) * 100) : 50;
      return acc;
    },
    {} as Record<PanchTatva, number>,
  );

  const grade =
    totalScore >= 75
      ? "Balanced Sanctuary"
      : totalScore >= 45
        ? "Moderate Alignment"
        : "Priority Correction Needed";

  const gradeHi =
    totalScore >= 75
      ? "संतुलित वास्तु"
      : totalScore >= 45
        ? "मध्यम वास्तु संतुलन"
        : "तत्काल बिना तोड़फोड़ सुधार आवश्यक";

  return {
    totalScore,
    grade,
    gradeHi,
    questionScores,
    elementPercentages,
    severeCount,
  };
}

export interface NumerologyProfile {
  number: number;
  planetEn: string;
  planetHi: string;
  /** Universal 32-Pada Vastu-safe main entrance facing directions (never SW). */
  favorableDirections: string[];
  /** Personal work-desk, master cabin, or directional anchor zone. */
  personalZoneFocusEn: string;
  personalZoneFocusHi: string;
  luckyColors: string[];
  remedyItem: string;
  recommendedProductIds: string[];
}

export const NUMEROLOGY_PROFILES: Record<number, NumerologyProfile> = {
  1: {
    number: 1,
    planetEn: "Sun (Surya)",
    planetHi: "सूर्य (Sun)",
    favorableDirections: ["East", "North-East"],
    personalZoneFocusEn: "East (Aryama · E3–E4) leadership cabin & morning solar axis",
    personalZoneFocusHi: "पूर्व (अर्यमा · E3–E4) नेतृत्व केबिन एवं प्रातः सौर अक्ष",
    luckyColors: ["Warm Gold", "Saffron Copper", "Cream"],
    remedyItem: "1 Mukhi / Copper Sun Yantra",
    recommendedProductIds: ["brass-shree-yantra", "copper-vastu-strip"],
  },
  2: {
    number: 2,
    planetEn: "Moon (Chandra)",
    planetHi: "चंद्र (Moon)",
    favorableDirections: ["North", "North-East"],
    personalZoneFocusEn: "North Water balance & organized North-West support desk",
    personalZoneFocusHi: "उत्तर जल संतुलन एवं व्यवस्थित वायव्य सहयोग डेस्क",
    luckyColors: ["Pure Alabaster", "Pearl Cream", "Silver"],
    remedyItem: "2 Mukhi Rudraksha / Silver Moon Anchor",
    recommendedProductIds: ["kamdhenu-cow-1kg", "aluminium-vastu-strip"],
  },
  3: {
    number: 3,
    planetEn: "Jupiter (Guru)",
    planetHi: "बृहस्पति / गुरु (Jupiter)",
    favorableDirections: ["North-East", "East"],
    personalZoneFocusEn: "North-East (Ishanya) study, advisory desk & altar clarity",
    personalZoneFocusHi: "ईशान कोण अध्ययन, परामर्श डेस्क एवं पूजा स्पष्टता",
    luckyColors: ["Muted Brass Gold", "Haldi Yellow", "Warm Cream"],
    remedyItem: "5 Mukhi Rudraksha & Brass Shree Yantra",
    recommendedProductIds: ["brass-shree-yantra", "kamdhenu-cow-1kg"],
  },
  4: {
    number: 4,
    planetEn: "Rahu",
    planetHi: "राहु (Rahu)",
    favorableDirections: ["West", "North"],
    personalZoneFocusEn: "West (W3–W4) entrance; keep SW solid for master cabin (never SW door)",
    personalZoneFocusHi: "पश्चिम (W3–W4) प्रवेश; नैऋत्य को ठोस केबिन हेतु रखें (SW मुख्य द्वार नहीं)",
    luckyColors: ["Earthy Grey", "Smoky Sandstone", "Off-White"],
    remedyItem: "8 Mukhi Rudraksha / Brass Owl Protection",
    recommendedProductIds: ["brass-owl-idol", "brass-vastu-strip"],
  },
  5: {
    number: 5,
    planetEn: "Mercury (Budha)",
    planetHi: "बुध (Mercury)",
    favorableDirections: ["North", "East"],
    personalZoneFocusEn: "North (Bhallat · Soma) commerce, accounts & communication desk",
    personalZoneFocusHi: "उत्तर (भल्लाट · सोम) व्यापार, लेखा एवं संवाद डेस्क",
    luckyColors: ["Deep Temple Emerald", "Pastel Green", "Ivory"],
    remedyItem: "4 Mukhi Rudraksha & Kuber Ji 8\" Brass",
    recommendedProductIds: ["kuber-ji-brass-8in", "brass-shree-yantra"],
  },
  6: {
    number: 6,
    planetEn: "Venus (Shukra)",
    planetHi: "शुक्र (Venus)",
    favorableDirections: ["North", "East"],
    personalZoneFocusEn: "South-East warm creative studio paired with North/East entrance",
    personalZoneFocusHi: "आग्नेय सृजनात्मक कार्यक्षेत्र तथा उत्तर/पूर्व मुख्य प्रवेश",
    luckyColors: ["Pure White", "Warm Rose Ivory", "Light Silver"],
    remedyItem: "6 Mukhi Rudraksha & Shree Yantra",
    recommendedProductIds: ["brass-shree-yantra", "kuber-ji-brass-8in"],
  },
  7: {
    number: 7,
    planetEn: "Ketu",
    planetHi: "केतु (Ketu)",
    favorableDirections: ["North-East", "North"],
    personalZoneFocusEn: "North-East contemplative research corner & calm West storage",
    personalZoneFocusHi: "ईशान शोध/चिंतन क्षेत्र एवं शांत पश्चिम भंडारण",
    luckyColors: ["Muted Sandstone", "Soft Sage", "Ivory"],
    remedyItem: "9 Mukhi Rudraksha & Brass Owl Idol",
    recommendedProductIds: ["brass-owl-idol", "kamdhenu-cow-1kg"],
  },
  8: {
    number: 8,
    planetEn: "Saturn (Shani)",
    planetHi: "शनि (Saturn)",
    favorableDirections: ["West", "North"],
    personalZoneFocusEn: "West (Sugreev · Pushpdant) gains & SW heavy machinery/anchor mass",
    personalZoneFocusHi: "पश्चिम (सुग्रीव · पुष्पदंत) लाभ पद एवं नैऋत्य भारी स्थिरता क्षेत्र",
    luckyColors: ["Deep Emerald", "Slate Blue", "Muted Charcoal"],
    remedyItem: "7 Mukhi Rudraksha & Iron/Brass Alignment",
    recommendedProductIds: ["kuber-ji-brass-8in", "brass-vastu-strip"],
  },
  9: {
    number: 9,
    planetEn: "Mars (Mangala)",
    planetHi: "मंगल (Mars)",
    favorableDirections: ["South", "East"],
    personalZoneFocusEn: "South (S3–S4 Vitatha · Grihakshat) execution cabin & SE fire balance",
    personalZoneFocusHi: "दक्षिण (S3–S4 वितथ · गृहक्षत) कार्य-केबिन एवं आग्नेय अग्नि संतुलन",
    luckyColors: ["Terracotta Copper", "Warm Coral", "Sandstone"],
    remedyItem: "3 Mukhi Rudraksha & Copper Remedy Strip",
    recommendedProductIds: ["copper-vastu-strip", "brass-shree-yantra"],
  },
};

export function reduceToSingleDigit(value: number): number {
  if (!Number.isFinite(value)) {
    throw new RangeError("Expected a finite number for numerology reduction");
  }
  let current = Math.abs(Math.trunc(value));
  if (current === 0) return 9;
  while (current > 9) {
    current = String(current)
      .split("")
      .reduce((sum, ch) => sum + Number(ch), 0);
  }
  return current;
}

export interface NumerologyResult {
  moolank: number;
  bhagyank: number;
  moolankProfile: NumerologyProfile;
  bhagyankProfile: NumerologyProfile;
}

export function calculateNumerology(day: number, month: number, year: number): NumerologyResult {
  if (!Number.isFinite(day) || !Number.isFinite(month) || !Number.isFinite(year)) {
    throw new RangeError("Expected finite day, month, and year numbers");
  }
  const moolank = reduceToSingleDigit(day);
  const allDigits = `${Math.abs(Math.trunc(day))}${Math.abs(Math.trunc(month))}${Math.abs(Math.trunc(year))}`;
  const digitSum = allDigits.split("").reduce((acc, d) => acc + Number(d), 0);
  const bhagyank = reduceToSingleDigit(digitSum);

  return {
    moolank,
    bhagyank,
    moolankProfile: NUMEROLOGY_PROFILES[moolank],
    bhagyankProfile: NUMEROLOGY_PROFILES[bhagyank],
  };
}

const CHALDEAN_LETTER_VALUES: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const FRIENDLY_NUMBERS: Record<number, number[]> = {
  1: [1, 2, 3, 5, 9],
  2: [1, 2, 3, 5],
  3: [1, 2, 3, 9],
  4: [4, 5, 6, 7, 8],
  5: [1, 4, 5, 6],
  6: [4, 5, 6, 8],
  7: [2, 4, 6, 7],
  8: [4, 5, 6, 8],
  9: [1, 2, 3, 9],
};

const FRICTION_NUMBERS: Record<number, number[]> = {
  1: [8],
  2: [4, 8, 9],
  3: [5, 6],
  4: [1, 2, 9],
  5: [2],
  6: [1, 2, 3],
  7: [1, 8, 9],
  8: [1, 2, 9],
  9: [2, 4, 5, 8],
};

export interface PropertyNumberHarmony {
  cleanInput: string;
  compoundTotal: number;
  rootNumber: number;
  profile: NumerologyProfile;
  compatibility: "harmonious" | "balanced" | "needs_tuning";
  summaryEn: string;
  summaryHi: string;
  tuningTipEn: string;
  tuningTipHi: string;
}

/**
 * Evaluates a house, flat, plot, or office unit identifier (e.g. "B-42" or "108")
 * against the occupant's Moolank & Bhagyank using classical alphanumeric root reduction.
 */
export function evaluatePropertyNumberHarmony(
  rawUnitLabel: string,
  moolank: number,
  bhagyank: number,
): PropertyNumberHarmony | null {
  if (!Number.isFinite(moolank) || !Number.isFinite(bhagyank)) {
    throw new RangeError("Expected finite moolank and bhagyank numbers");
  }
  const cleanInput = rawUnitLabel.trim().toUpperCase();
  const tokens = cleanInput.replace(/[^A-Z0-9]/g, "");
  if (!tokens) return null;

  let compoundTotal = 0;
  for (const ch of tokens) {
    if (ch >= "0" && ch <= "9") {
      compoundTotal += Number(ch);
    } else if (CHALDEAN_LETTER_VALUES[ch]) {
      compoundTotal += CHALDEAN_LETTER_VALUES[ch];
    }
  }
  if (compoundTotal <= 0) return null;

  const rootNumber = reduceToSingleDigit(compoundTotal);
  const profile = NUMEROLOGY_PROFILES[rootNumber];
  const normMoolank = reduceToSingleDigit(moolank);
  const normBhagyank = reduceToSingleDigit(bhagyank);

  const friendlyToMoolank = FRIENDLY_NUMBERS[normMoolank]?.includes(rootNumber) ?? false;
  const friendlyToBhagyank = FRIENDLY_NUMBERS[normBhagyank]?.includes(rootNumber) ?? false;
  const frictionWithMoolank = FRICTION_NUMBERS[normMoolank]?.includes(rootNumber) ?? false;
  const frictionWithBhagyank = FRICTION_NUMBERS[normBhagyank]?.includes(rootNumber) ?? false;

  let compatibility: PropertyNumberHarmony["compatibility"] = "balanced";
  if ((friendlyToMoolank && !frictionWithBhagyank) || (friendlyToBhagyank && !frictionWithMoolank)) {
    compatibility = "harmonious";
  } else if (frictionWithMoolank || frictionWithBhagyank) {
    compatibility = "needs_tuning";
  }

  const moolankProfile = NUMEROLOGY_PROFILES[normMoolank];

  const summaryEn =
    compatibility === "harmonious"
      ? `Unit ${cleanInput} reduces to ${rootNumber} (${profile.planetEn}), resonating constructively with your Moolank ${normMoolank} / Bhagyank ${normBhagyank}.`
      : compatibility === "needs_tuning"
        ? `Unit ${cleanInput} reduces to ${rootNumber} (${profile.planetEn}), creating mild planetary contrast with Moolank ${normMoolank} (${moolankProfile.planetEn}).`
        : `Unit ${cleanInput} reduces to ${rootNumber} (${profile.planetEn}), offering neutral steady compatibility with Moolank ${normMoolank} / Bhagyank ${normBhagyank}.`;

  const summaryHi =
    compatibility === "harmonious"
      ? `इकाई ${cleanInput} का मूलांक ${rootNumber} (${profile.planetHi}) आपके मूलांक ${normMoolank} / भाग्यांक ${normBhagyank} के साथ शुभ सामंजस्य रखता है।`
      : compatibility === "needs_tuning"
        ? `इकाई ${cleanInput} का अंक ${rootNumber} (${profile.planetHi}) मूलांक ${normMoolank} (${moolankProfile.planetHi}) से हल्का ग्रह विरोधाभास रखता है।`
        : `इकाई ${cleanInput} का अंक ${rootNumber} (${profile.planetHi}) मूलांक ${normMoolank} / भाग्यांक ${normBhagyank} के साथ संतुलित/तटस्थ है।`;

  const tuningTipEn =
    compatibility === "needs_tuning"
      ? `No address change is needed: keep the entrance clutter-free, accent with ${moolankProfile.luckyColors[0]}, and align ${moolankProfile.favorableDirections[0]} zone.`
      : `Maintain a clean entrance nameplate and reinforce ${profile.favorableDirections.join(" / ")} light and clarity.`;

  const tuningTipHi =
    compatibility === "needs_tuning"
      ? `पता बदलने की आवश्यकता नहीं: मुख्य द्वार स्वच्छ रखें, ${moolankProfile.luckyColors[0]} रंग का सूक्ष्म प्रयोग करें और ${moolankProfile.favorableDirections[0]} ज़ोन संतुलित रखें।`
      : `मुख्य द्वार की नेमप्लेट स्वच्छ रखें और ${profile.favorableDirections.join(" / ")} दिशा में प्राकृतिक प्रकाश बनाए रखें।`;

  return {
    cleanInput,
    compoundTotal,
    rootNumber,
    profile,
    compatibility,
    summaryEn,
    summaryHi,
    tuningTipEn,
    tuningTipHi,
  };
}

export type UniversalFacingVerdict = "auspicious" | "pada_selective" | "caution";

export interface UniversalFacingRule {
  facing: Vastu8Direction;
  labelEn: string;
  labelHi: string;
  universalVerdict: UniversalFacingVerdict;
  auspiciousPadas: string[];
  cautionPadas: string[];
   favoredNumbers: number[];
  universalSummaryEn: string;
  universalSummaryHi: string;
  remedyEn: string;
  remedyHi: string;
  recommendedProductIds: string[];
}

export const UNIVERSAL_FACING_RULES: Record<Vastu8Direction, UniversalFacingRule> = {
  N: {
    facing: "N",
    labelEn: "North (Uttar)",
    labelHi: "उत्तर (Uttar)",
    universalVerdict: "auspicious",
    auspiciousPadas: ["N4 (Bhallat)", "N5 (Soma)"],
    cautionPadas: ["N1 (Roga)", "N2 (Naga)", "N6 (Bhujag)"],
    favoredNumbers: [2, 4, 5, 6, 7, 8],
    universalSummaryEn:
      "Universally auspicious magnetic Water axis supporting steady career inflows and liquidity when placed in N3–N5 central-north padas.",
    universalSummaryHi:
      "सार्वभौमिक रूप से शुभ जल/कुबेर अक्ष — मध्य-उत्तर के N3–N5 (भल्लाट/सोम) पदों में मुख्य द्वार व्यापार व अवसरों को बल देता है।",
    remedyEn:
      "Keep North entrance free of red paint/shoe clutter; anchor North shelf with Kuber Ji 8″ Brass.",
    remedyHi:
      "उत्तर प्रवेश को लाल रंग व जूते-चप्पल से मुक्त रखें; उत्तर शेल्फ पर पीतल कुबेर जी स्थापित करें।",
    recommendedProductIds: ["kuber-ji-brass-8in", "aluminium-vastu-strip"],
  },
  NE: {
    facing: "NE",
    labelEn: "North-East (Ishanya)",
    labelHi: "ईशान (North-East)",
    universalVerdict: "auspicious",
    auspiciousPadas: ["N8 (Diti)", "E3 (Jayant)"],
    cautionPadas: ["E1 (Sikhi — extreme corner fire point)"],
    favoredNumbers: [1, 2, 3, 7],
    universalSummaryEn:
      "High-clarity morning solar sector; calm and auspicious in N8/E2–E3 provided the exact diagonal corner point (E1 Sikhi) is not punctured by heavy gates.",
    universalSummaryHi:
      "उच्च मानसिक स्पष्टता का प्रातः सौर क्षेत्र; कोने के अग्नि बिंदु (E1 शिखी) को छोड़कर N8/E3 के पास प्रवेश शुभ व शांत रहता है।",
    remedyEn:
      "Keep threshold light and uncluttered; place Meru Brass Shree Yantra in the dry NE altar.",
    remedyHi:
      "प्रवेश को हल्का व स्वच्छ रखें तथा ईशान पूजा स्थान में मेरू पीतल श्री यंत्र स्थापित करें।",
    recommendedProductIds: ["brass-shree-yantra", "aluminium-vastu-strip"],
  },
  E: {
    facing: "E",
    labelEn: "East (Purva)",
    labelHi: "पूर्व (Purva)",
    universalVerdict: "auspicious",
    auspiciousPadas: ["E3 (Jayant)", "E4 (Mahendra)"],
    cautionPadas: ["E7 (Bhrisha)", "E8 (Aakash)"],
    favoredNumbers: [1, 3, 5, 6, 9],
    universalSummaryEn:
      "Universally auspicious Prana & Aditya sunrise axis; E3 (Jayant) and E4 (Mahendra) support civic authority, vitality, and social goodwill.",
    universalSummaryHi:
      "सार्वभौमिक रूप से शुभ सूर्योदय अक्ष; E3 (जयंत) और E4 (महेंद्र) पद स्वास्थ्य, प्रतिष्ठा व सामाजिक जुड़ाव को पोषित करते हैं।",
    remedyEn:
      "Ensure bright morning airflow; if door shifts toward E7–E8, balance threshold with a Copper Vastu Strip.",
    remedyHi:
      "प्रातः प्रकाश का प्रवाह खुला रखें; यदि द्वार E7–E8 की ओर खिसका हो तो तांबे की वास्तु पट्टी लगाएं।",
    recommendedProductIds: ["copper-vastu-strip", "kamdhenu-cow-1kg"],
  },
  SE: {
    facing: "SE",
    labelEn: "South-East (Agneya)",
    labelHi: "आग्नेय (South-East)",
    universalVerdict: "caution",
    auspiciousPadas: [],
    cautionPadas: ["E8 (Aakash)", "S1 (Anil)"],
    favoredNumbers: [],
    universalSummaryEn:
      "Universal caution diagonal Fire corner (E8/S1): direct corner doors trigger friction or rushed expenses unless shifted into S2–S4 or sealed.",
    universalSummaryHi:
      "सार्वभौमिक सावधानी वाला आग्नेय कोना (E8/S1): सीधा कोणीय द्वार अनावश्यक खर्च व तनाव बढ़ाता है, इसे बिना तोड़फोड़ तांबा पट्टी से संतुलित करें।",
    remedyEn:
      "Seal threshold flush with a 99.9% Electrolytic Copper Vastu Strip and avoid blue/black mats at the door.",
    remedyHi:
      "दहलीज पर शुद्ध तांबे की वास्तु पट्टी समतल लगाएं और दरवाजे पर नीले/काले पायदान से बचें।",
    recommendedProductIds: ["copper-vastu-strip", "kamdhenu-cow-1kg"],
  },
  S: {
    facing: "S",
    labelEn: "South (Dakshin)",
    labelHi: "दक्षिण (Dakshin)",
    universalVerdict: "pada_selective",
    auspiciousPadas: ["S2 (Pusha)", "S3 (Vitatha)", "S4 (Grihakshat)"],
    cautionPadas: ["S5 (Yama)", "S6 (Gandharva)", "S7 (Bhringraj)", "S8 (Mrigah)"],
    favoredNumbers: [9],
    universalSummaryEn:
      "Pada-selective: South is NOT universally bad—S3 (Vitatha) & S4 (Grihakshat) thrive for retail and manufacturing, whereas S5–S8 require strict sealing.",
    universalSummaryHi:
      "पद-आधारित परिणाम: पूरी दक्षिण दिशा अशुभ नहीं होती — S3 (वितथ) व S4 (गृहक्षत) व्यापार/उद्योग में श्रेष्ठ हैं, जबकि S5–S8 में दहलीज सीलिंग आवश्यक है।",
    remedyEn:
      "Verify exact compass degree from Brahmasthan; seal S5–S8 doors with a Copper or Brass threshold strip.",
    remedyHi:
      "ब्रह्मस्थान से सटीक डिग्री जांचें; यदि द्वार S5–S8 में हो तो तांबा/पीतल दहलीज पट्टी से संतुलित करें।",
    recommendedProductIds: ["copper-vastu-strip", "brass-vastu-strip"],
  },
  SW: {
    facing: "SW",
    labelEn: "South-West (Nairutya)",
    labelHi: "नैऋत्य (South-West)",
    universalVerdict: "caution",
    auspiciousPadas: [],
    cautionPadas: ["S7 (Bhringraj)", "S8 (Mrigah)", "W1 (Pitra)", "W2 (Dauwarik)"],
    favoredNumbers: [],
    universalSummaryEn:
      "Universal 32-Pada caution for ALL birth numbers: South-West stores Earth stability and leaks financial/family grounding when opened as a main entrance.",
    universalSummaryHi:
      "सभी मूलांकों के लिए सार्वभौमिक सावधानी: नैऋत्य (S7–W2) पृथ्वी स्थिरता का संचय क्षेत्र है; यहां मुख्य द्वार किसी भी जन्म-अंक के लिए अनुशंसित नहीं है।",
    remedyEn:
      "Zero demolition: embed a heavy-gauge Brass Vastu Strip + 45-Devta Panchdhatu Rods at the SW threshold and activate NE clarity.",
    remedyHi:
      "बिना तोड़फोड़: नैऋत्य दहलीज में ठोस पीतल वास्तु पट्टी व पंचधातु रॉड लगाएं तथा ईशान कोण को स्वच्छ व सक्रिय रखें।",
    recommendedProductIds: ["brass-vastu-strip", "panchdhatu-vastu-rods"],
  },
  W: {
    facing: "W",
    labelEn: "West (Paschim)",
    labelHi: "पश्चिम (Paschim)",
    universalVerdict: "pada_selective",
    auspiciousPadas: ["W3 (Sugreev)", "W4 (Pushpdant)"],
    cautionPadas: ["W1 (Pitra)", "W6 (Asur)", "W7 (Shosha)", "W8 (Papyakshma)"],
    favoredNumbers: [4, 8],
    universalSummaryEn:
      "Pada-selective Gains axis: W3 (Sugreev) and W4 (Pushpdant) deliver durable commercial profits and study focus, especially for Saturn/Rahu/Mercury profiles.",
    universalSummaryHi:
      "पद-आधारित लाभ अक्ष: W3 (सुग्रीव) और W4 (पुष्पदंत) स्थायी व्यापारिक लाभ व एकाग्रता देते हैं, जबकि W6–W8 में पीतल पट्टी संतुलन आवश्यक है।",
    remedyEn:
      "Confirm W3–W4 degree alignment; if shifted toward W1 or W6–W8, seal threshold with a Brass Vastu Strip.",
    remedyHi:
      "W3–W4 डिग्री की पुष्टि करें; यदि द्वार W1 या W6–W8 में हो तो पीतल वास्तु पट्टी से दहलीज संतुलित करें।",
    recommendedProductIds: ["brass-vastu-strip", "brass-owl-idol"],
  },
  NW: {
    facing: "NW",
    labelEn: "North-West (Vayavya)",
    labelHi: "वायव्य (North-West)",
    universalVerdict: "caution",
    auspiciousPadas: [],
    cautionPadas: ["W8 (Papyakshma)", "N1 (Roga)", "N2 (Naga)"],
    favoredNumbers: [],
    universalSummaryEn:
      "Diagonal Air/Space corner (W8/N1): suitable for finished-goods dispatch bays in factories, but residential main doors here require grounding to prevent restlessness.",
    universalSummaryHi:
      "वायव्य कोणीय क्षेत्र (W8/N1): फैक्ट्री माल-प्रेषण (डिस्पैच) हेतु उपयोगी, किंतु आवासीय मुख्य द्वार होने पर अस्थिरता रोकने हेतु धातु संतुलन आवश्यक है।",
    remedyEn:
      "Stabilize threshold with Brass/Aluminium strip and place Brass Owl Idol on an organized NW console.",
    remedyHi:
      "दहलीज पर पीतल/एल्युमिनियम पट्टी लगाएं और व्यवस्थित वायव्य शेल्फ पर पीतल उल्लू स्थापित करें।",
    recommendedProductIds: ["brass-owl-idol", "aluminium-vastu-strip"],
  },
};

export type PersonalFacingResonance =
  | "universal_only"
  | "universal_override"
  | "harmonious"
  | "neutral"
  | "needs_tuning";

export interface FacingAlignmentEvaluation {
  facing: Vastu8Direction;
  labelEn: string;
  labelHi: string;
  universalVerdict: UniversalFacingVerdict;
  auspiciousPadas: string[];
  cautionPadas: string[];
  personalResonance: PersonalFacingResonance;
  headlineEn: string;
  headlineHi: string;
  guidanceEn: string;
  guidanceHi: string;
  remedyEn: string;
  remedyHi: string;
  recommendedProductIds: string[];
}

/**
 * Evaluates a property/entrance facing under Universal 32-Pada Vastu geometry first,
 * then overlays optional Moolank & Bhagyank birth-number resonance.
 * Universal caution zones (SW, SE, NW corners) NEVER flip to auspicious via personal numbers.
 */
export function evaluateFacingAlignment(
  facing: Vastu8Direction,
  moolank?: number,
  bhagyank?: number,
): FacingAlignmentEvaluation {
  if (
    (moolank !== undefined && !Number.isFinite(moolank)) ||
    (bhagyank !== undefined && !Number.isFinite(bhagyank))
  ) {
    throw new RangeError("Expected finite moolank and bhagyank numbers when provided");
  }
  const rule = UNIVERSAL_FACING_RULES[facing];

  if (moolank === undefined) {
    return {
      facing,
      labelEn: rule.labelEn,
      labelHi: rule.labelHi,
      universalVerdict: rule.universalVerdict,
      auspiciousPadas: rule.auspiciousPadas,
      cautionPadas: rule.cautionPadas,
      personalResonance: "universal_only",
      headlineEn:
        rule.universalVerdict === "auspicious"
          ? `${rule.labelEn}: Universally Auspicious Entrance Sector`
          : rule.universalVerdict === "pada_selective"
            ? `${rule.labelEn}: Auspicious Only in Specific 32-Pada Windows`
            : `${rule.labelEn}: Universal Caution Corner — Seal Without Demolition`,
      headlineHi:
        rule.universalVerdict === "auspicious"
          ? `${rule.labelHi}: सार्वभौमिक रूप से शुभ प्रवेश क्षेत्र`
          : rule.universalVerdict === "pada_selective"
            ? `${rule.labelHi}: चयनित 32-पद डिग्री में ही शुभ`
            : `${rule.labelHi}: सार्वभौमिक सावधानी क्षेत्र — बिना तोड़फोड़ संतुलन आवश्यक`,
      guidanceEn: rule.universalSummaryEn,
      guidanceHi: rule.universalSummaryHi,
      remedyEn: rule.remedyEn,
      remedyHi: rule.remedyHi,
      recommendedProductIds: rule.recommendedProductIds,
    };
  }

  const normM = reduceToSingleDigit(moolank);
  const normB = bhagyank !== undefined ? reduceToSingleDigit(bhagyank) : normM;
  const mProfile = NUMEROLOGY_PROFILES[normM];

  if (rule.universalVerdict === "caution") {
    return {
      facing,
      labelEn: rule.labelEn,
      labelHi: rule.labelHi,
      universalVerdict: "caution",
      auspiciousPadas: rule.auspiciousPadas,
      cautionPadas: rule.cautionPadas,
      personalResonance: "universal_override",
      headlineEn: `${rule.labelEn}: Universal 32-Pada Caution Overrides Personal Number ${normM}`,
      headlineHi: `${rule.labelHi}: सार्वभौमिक 32-पद नियम मूलांक ${normM} पर प्राथमिकता रखता है`,
      guidanceEn: `${rule.universalSummaryEn} Even for Moolank ${normM} (${mProfile.planetEn}), prefer ${mProfile.favorableDirections.join(" or ")} for main entrances and reserve ${facing} for non-door functional zoning.`,
      guidanceHi: `${rule.universalSummaryHi} मूलांक ${normM} (${mProfile.planetHi}) के लिए भी मुख्य द्वार हेतु ${mProfile.favorableDirections.join(" या ")} चुनें; ${facing} द्वार होने पर बिना तोड़फोड़ दहलीज सील करें।`,
      remedyEn: rule.remedyEn,
      remedyHi: rule.remedyHi,
      recommendedProductIds: rule.recommendedProductIds,
    };
  }

  const matchesMoolank = rule.favoredNumbers.includes(normM);
  const matchesBhagyank = rule.favoredNumbers.includes(normB);
  const personalResonance: PersonalFacingResonance =
    matchesMoolank || matchesBhagyank
      ? "harmonious"
      : rule.universalVerdict === "auspicious"
        ? "neutral"
        : "needs_tuning";

  return {
    facing,
    labelEn: rule.labelEn,
    labelHi: rule.labelHi,
    universalVerdict: rule.universalVerdict,
    auspiciousPadas: rule.auspiciousPadas,
    cautionPadas: rule.cautionPadas,
    personalResonance,
    headlineEn:
      personalResonance === "harmonious"
        ? `${rule.labelEn}: Strong Universal & Personal (Moolank ${normM} / Bhagyank ${normB}) Alignment`
        : personalResonance === "neutral"
          ? `${rule.labelEn}: Universally Supportive & Steady for Moolank ${normM}`
          : `${rule.labelEn}: Pada-Selective Sector — Verify Degree & Tune for Moolank ${normM}`,
    headlineHi:
      personalResonance === "harmonious"
        ? `${rule.labelHi}: सार्वभौमिक वास्तु एवं मूलांक ${normM} / भाग्यांक ${normB} का श्रेष्ठ सामंजस्य`
        : personalResonance === "neutral"
          ? `${rule.labelHi}: सार्वभौमिक रूप से शुभ एवं मूलांक ${normM} के लिए संतुलित`
          : `${rule.labelHi}: पद-आधारित क्षेत्र — डिग्री सत्यापित करें व मूलांक ${normM} हेतु संतुलन रखें`,
    guidanceEn: `${rule.universalSummaryEn} Target ${rule.auspiciousPadas.join(", ")} from your property's Brahmasthan.`,
    guidanceHi: `${rule.universalSummaryHi} ब्रह्मस्थान से ${rule.auspiciousPadas.join(", ")} डिग्री की पुष्टि करें।`,
    remedyEn: rule.remedyEn,
    remedyHi: rule.remedyHi,
    recommendedProductIds: rule.recommendedProductIds,
  };
}

export interface UniversalNumerologyCycle {
  referenceYear: number;
  universalYear: number;
  universalYearProfile: NumerologyProfile;
  universalDay: number;
  universalDayProfile: NumerologyProfile;
  personalYear: number | null;
  personalYearProfile: NumerologyProfile | null;
  alignmentNoteEn: string;
  alignmentNoteHi: string;
}

/**
 * Computes Universal Year & Universal Day numbers from a reference date,
 * plus optional Personal Year resonance when birth day & month are provided.
 */
const IST_UTC_OFFSET_MS = (5 * 60 + 30) * 60 * 1000; // Asia/Kolkata (UTC+05:30, no DST)

/**
 * Extracts calendar year, month (1-12), and day (1-31) in Asia/Kolkata (IST)
 * so midnight-to-05:29 IST timestamps never drift back to the prior UTC day/year.
 */
export function getIstCalendarParts(date: Date): { year: number; month: number; day: number } {
  if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
    throw new RangeError("Expected a valid Date for Asia/Kolkata calendar calculation");
  }
  const istShifted = new Date(date.getTime() + IST_UTC_OFFSET_MS);
  return {
    year: istShifted.getUTCFullYear(),
    month: istShifted.getUTCMonth() + 1,
    day: istShifted.getUTCDate(),
  };
}

export function calculateUniversalNumerologyCycle(
  referenceDate: Date = new Date(),
  birthDay?: number,
  birthMonth?: number,
): UniversalNumerologyCycle {
  if (
    (birthDay !== undefined && !Number.isFinite(birthDay)) ||
    (birthMonth !== undefined && !Number.isFinite(birthMonth)) ||
    (birthDay === undefined) !== (birthMonth === undefined)
  ) {
    throw new RangeError("Expected finite birthDay and birthMonth numbers when provided");
  }

  const { year: referenceYear, month: refMonth, day: refDay } = getIstCalendarParts(referenceDate);

  const universalYear = reduceToSingleDigit(referenceYear);
  const universalYearProfile = NUMEROLOGY_PROFILES[universalYear];

  const universalDay = reduceToSingleDigit(
    reduceToSingleDigit(refDay) + reduceToSingleDigit(refMonth) + universalYear,
  );
  const universalDayProfile = NUMEROLOGY_PROFILES[universalDay];

  if (birthDay === undefined || birthMonth === undefined) {
    return {
      referenceYear,
      universalYear,
      universalYearProfile,
      universalDay,
      universalDayProfile,
      personalYear: null,
      personalYearProfile: null,
      alignmentNoteEn: `Universal Year ${referenceYear} vibrates to ${universalYear} (${universalYearProfile.planetEn}), favoring ${universalYearProfile.favorableDirections.join(" & ")} clarity.`,
      alignmentNoteHi: `सार्वभौमिक वर्ष ${referenceYear} का अंक ${universalYear} (${universalYearProfile.planetHi}) है, जो ${universalYearProfile.favorableDirections.join(" व ")} दिशा की स्पष्टता को सहारा देता है।`,
    };
  }

  const personalYear = reduceToSingleDigit(
    reduceToSingleDigit(birthDay) + reduceToSingleDigit(birthMonth) + universalYear,
  );
  const personalYearProfile = NUMEROLOGY_PROFILES[personalYear];
  const friendly = FRIENDLY_NUMBERS[universalYear]?.includes(personalYear) ?? false;

  return {
    referenceYear,
    universalYear,
    universalYearProfile,
    universalDay,
    universalDayProfile,
    personalYear,
    personalYearProfile,
    alignmentNoteEn: friendly
      ? `${referenceYear} Universal Year ${universalYear} (${universalYearProfile.planetEn}) harmonizes smoothly with your Personal Year ${personalYear} (${personalYearProfile.planetEn})—keep ${personalYearProfile.favorableDirections[0]} clutter-free.`
      : `${referenceYear} Universal Year ${universalYear} (${universalYearProfile.planetEn}) paces your Personal Year ${personalYear} (${personalYearProfile.planetEn})—prioritize steady execution and clean ${personalYearProfile.favorableDirections[0]} zoning.`,
    alignmentNoteHi: friendly
      ? `सार्वभौमिक वर्ष ${referenceYear} (अंक ${universalYear} · ${universalYearProfile.planetHi}) आपके व्यक्तिगत वर्ष ${personalYear} (${personalYearProfile.planetHi}) के अनुकूल है — ${personalYearProfile.favorableDirections[0]} क्षेत्र स्वच्छ रखें।`
      : `सार्वभौमिक वर्ष ${referenceYear} (अंक ${universalYear} · ${universalYearProfile.planetHi}) और व्यक्तिगत वर्ष ${personalYear} (${personalYearProfile.planetHi}) में धैर्यपूर्ण अनुशासन एवं ${personalYearProfile.favorableDirections[0]} संतुलन लाभकारी है।`,
  };
}
