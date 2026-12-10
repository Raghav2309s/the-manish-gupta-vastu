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
  favorableDirections: string[];
  luckyColors: string[];
  remedyItem: string;
  recommendedProductIds: string[];
}

const NUMEROLOGY_PROFILES: Record<number, NumerologyProfile> = {
  1: {
    number: 1,
    planetEn: "Sun (Surya)",
    planetHi: "सूर्य (Sun)",
    favorableDirections: ["East", "North-East"],
    luckyColors: ["Warm Gold", "Saffron Copper", "Cream"],
    remedyItem: "1 Mukhi / Copper Sun Yantra",
    recommendedProductIds: ["brass-shree-yantra", "copper-vastu-strip"],
  },
  2: {
    number: 2,
    planetEn: "Moon (Chandra)",
    planetHi: "चंद्र (Moon)",
    favorableDirections: ["North-West", "North"],
    luckyColors: ["Pure Alabaster", "Pearl Cream", "Silver"],
    remedyItem: "2 Mukhi Rudraksha / Silver Moon Anchor",
    recommendedProductIds: ["kamdhenu-cow-1kg", "aluminium-vastu-strip"],
  },
  3: {
    number: 3,
    planetEn: "Jupiter (Guru)",
    planetHi: "बृहस्पति / गुरु (Jupiter)",
    favorableDirections: ["North-East", "East"],
    luckyColors: ["Muted Brass Gold", "Haldi Yellow", "Warm Cream"],
    remedyItem: "5 Mukhi Rudraksha & Brass Shree Yantra",
    recommendedProductIds: ["brass-shree-yantra", "kamdhenu-cow-1kg"],
  },
  4: {
    number: 4,
    planetEn: "Rahu",
    planetHi: "राहु (Rahu)",
    favorableDirections: ["South-West", "West"],
    luckyColors: ["Earthy Grey", "Smoky Sandstone", "Off-White"],
    remedyItem: "8 Mukhi Rudraksha / Brass Owl Protection",
    recommendedProductIds: ["brass-owl-idol", "brass-vastu-strip"],
  },
  5: {
    number: 5,
    planetEn: "Mercury (Budha)",
    planetHi: "बुध (Mercury)",
    favorableDirections: ["North", "North-East"],
    luckyColors: ["Deep Temple Emerald", "Pastel Green", "Ivory"],
    remedyItem: "4 Mukhi Rudraksha & Kuber Ji 8\" Brass",
    recommendedProductIds: ["kuber-ji-brass-8in", "brass-shree-yantra"],
  },
  6: {
    number: 6,
    planetEn: "Venus (Shukra)",
    planetHi: "शुक्र (Venus)",
    favorableDirections: ["South-East", "North"],
    luckyColors: ["Pure White", "Warm Rose Ivory", "Light Silver"],
    remedyItem: "6 Mukhi Rudraksha & Shree Yantra",
    recommendedProductIds: ["brass-shree-yantra", "kuber-ji-brass-8in"],
  },
  7: {
    number: 7,
    planetEn: "Ketu",
    planetHi: "केतु (Ketu)",
    favorableDirections: ["North-East", "North-West"],
    luckyColors: ["Muted Sandstone", "Soft Sage", "Ivory"],
    remedyItem: "9 Mukhi Rudraksha & Brass Owl Idol",
    recommendedProductIds: ["brass-owl-idol", "kamdhenu-cow-1kg"],
  },
  8: {
    number: 8,
    planetEn: "Saturn (Shani)",
    planetHi: "शनि (Saturn)",
    favorableDirections: ["West", "South-West"],
    luckyColors: ["Deep Emerald", "Slate Blue", "Muted Charcoal"],
    remedyItem: "7 Mukhi Rudraksha & Iron/Brass Alignment",
    recommendedProductIds: ["kuber-ji-brass-8in", "brass-vastu-strip"],
  },
  9: {
    number: 9,
    planetEn: "Mars (Mangala)",
    planetHi: "मंगल (Mars)",
    favorableDirections: ["South", "South-East"],
    luckyColors: ["Terracotta Copper", "Warm Coral", "Sandstone"],
    remedyItem: "3 Mukhi Rudraksha & Copper Remedy Strip",
    recommendedProductIds: ["copper-vastu-strip", "brass-shree-yantra"],
  },
};

export function reduceToSingleDigit(value: number): number {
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
