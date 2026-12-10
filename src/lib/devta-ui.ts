import {
  DEVTAS_45,
  type DevtaCell,
  type DevtaDirection,
  type DevtaGoal,
  type DevtaValence,
} from "../data/devtas.ts";
import { getProductById, type RemedyProduct } from "../data/catalog.ts";

export type DirectionFilter = "ALL" | DevtaDirection;

export interface DirectionChipMeta {
  id: DirectionFilter;
  shortEn: string;
  shortHi: string;
  labelEn: string;
  labelHi: string;
}

export const DEVTA_DIRECTION_CHIPS: DirectionChipMeta[] = [
  {
    id: "ALL",
    shortEn: "All 45",
    shortHi: "सभी 45",
    labelEn: "All Directions",
    labelHi: "सभी दिशाएँ (सुझावित)",
  },
  { id: "C", shortEn: "C · Center", shortHi: "केंद्र (C)", labelEn: "Center (Brahmasthan)", labelHi: "केंद्र (ब्रह्मस्थान)" },
  { id: "N", shortEn: "N", shortHi: "N", labelEn: "North", labelHi: "उत्तर" },
  { id: "NE", shortEn: "NE", shortHi: "NE", labelEn: "North-East", labelHi: "ईशान (NE)" },
  { id: "E", shortEn: "E", shortHi: "E", labelEn: "East", labelHi: "पूर्व" },
  { id: "SE", shortEn: "SE", shortHi: "SE", labelEn: "South-East", labelHi: "आग्नेय (SE)" },
  { id: "S", shortEn: "S", shortHi: "S", labelEn: "South", labelHi: "दक्षिण" },
  { id: "SW", shortEn: "SW", shortHi: "SW", labelEn: "South-West", labelHi: "नैऋत्य (SW)" },
  { id: "W", shortEn: "W", shortHi: "W", labelEn: "West", labelHi: "पश्चिम" },
  { id: "NW", shortEn: "NW", shortHi: "NW", labelEn: "North-West", labelHi: "वायव्य (NW)" },
];

export interface DevtaGoalMeta {
  id: DevtaGoal;
  labelEn: string;
  labelHi: string;
  descEn: string;
  descHi: string;
}

export const DEVTA_GOAL_META: DevtaGoalMeta[] = [
  {
    id: "career",
    labelEn: "Career Growth",
    labelHi: "करियर एवं पदोन्नति",
    descEn: "Promotions, skill visibility & steady authority",
    descHi: "नौकरी, मान-सम्मान और कार्य स्थिरता",
  },
  {
    id: "wealth",
    labelEn: "Wealth & Cashflow",
    labelHi: "धन एवं नकदी प्रवाह",
    descEn: "Stuck payments, liquidity & savings flow",
    descHi: "रुका धन, लाभ और वित्तीय प्रवाह",
  },
  {
    id: "harmony",
    labelEn: "Family Harmony",
    labelHi: "पारिवारिक सौहार्द",
    descEn: "Warm relationships & peaceful home atmosphere",
    descHi: "घर में मधुर संबंध और आपसी तालमेल",
  },
  {
    id: "health",
    labelEn: "Health & Vitality",
    labelHi: "स्वास्थ्य एवं स्फूर्ति",
    descEn: "Immunity, recovery & daily vitality",
    descHi: "आरोग्य, प्रतिरोधक क्षमता और ऊर्जा",
  },
  {
    id: "peace",
    labelEn: "Peace & Sleep",
    labelHi: "मानसिक शांति व निद्रा",
    descEn: "Restful sleep, calm focus & mental clarity",
    descHi: "गहरी नींद, एकाग्रता और मानसिक स्पष्टता",
  },
  {
    id: "business",
    labelEn: "Business Growth",
    labelHi: "व्यापार विस्तार",
    descEn: "Client conversion, contracts & showroom reach",
    descHi: "ग्राहक वृद्धि, अनुबंध और विक्रय",
  },
  {
    id: "industrial",
    labelEn: "Industrial & Factory",
    labelHi: "औद्योगिक व फैक्ट्री",
    descEn: "Machinery stability, power & dispatch flow",
    descHi: "मशीनरी स्थिरता, ऊर्जा और माल प्रेषण",
  },
  {
    id: "protection",
    labelEn: "Protection & Stability",
    labelHi: "सुरक्षा एवं स्थिरता",
    descEn: "Boundary sealing & grounding against clashes",
    descHi: "नकारात्मक प्रभावों से सुरक्षा व आधार",
  },
];

export interface DevtaValenceStyle {
  labelEn: string;
  labelHi: string;
  svgFill: string;
  svgStroke: string;
  svgText: string;
  badgeClass: string;
  gridIdleClass: string;
}

export const DEVTA_VALENCE_META: Record<DevtaValence, DevtaValenceStyle> = {
  auspicious: {
    labelEn: "Auspicious Entrance",
    labelHi: "शुभ प्रवेश पद",
    svgFill: "#ECF5F0",
    svgStroke: "#13382C",
    svgText: "#13382C",
    badgeClass: "border-[#13382C]/35 bg-[#ECF5F0] text-[#13382C]",
    gridIdleClass: "border-[#13382C]/35 bg-[#ECF5F0] text-[#13382C] hover:border-[#13382C]",
  },
  caution: {
    labelEn: "Caution Pada",
    labelHi: "सावधानी पद",
    svgFill: "#FDF2EC",
    svgStroke: "#C26D2D",
    svgText: "#9A4D16",
    badgeClass: "border-[#C26D2D]/45 bg-[#FDF2EC] text-[#9A4D16]",
    gridIdleClass: "border-[#C26D2D]/40 bg-[#FDF2EC] text-[#9A4D16] hover:border-[#C26D2D]",
  },
  core: {
    labelEn: "Inner Mandala Core",
    labelHi: "आंतरिक मंडल केंद्र",
    svgFill: "#FAF2DF",
    svgStroke: "#D4A84B",
    svgText: "#13382C",
    badgeClass: "border-[#D4A84B] bg-[#FAF2DF] text-[#13382C]",
    gridIdleClass: "border-[#D4A84B] bg-[#FAF2DF] text-[#13382C] hover:border-[#C26D2D]",
  },
};

/**
 * Picks a representative Devta cell when filtering by compass direction,
 * prioritizing auspicious entrance padas before inner/caution fields.
 */
export function pickRepresentativeDevta(direction: DevtaDirection): DevtaCell | null {
  const matches = DEVTAS_45.filter((d) => d.direction === direction);
  if (matches.length === 0) return null;
  return matches.find((d) => d.valence === "auspicious") ?? matches[0];
}

/** Resolves deduplicated RemedyProduct entries for a list of Devtas in relevance order. */
export function getDeduplicatedProductsForDevtas(devtas: DevtaCell[]): RemedyProduct[] {
  const seen = new Set<string>();
  const products: RemedyProduct[] = [];
  for (const devta of devtas) {
    if (seen.has(devta.linkedProductId)) continue;
    const product = getProductById(devta.linkedProductId);
    if (product) {
      seen.add(product.id);
      products.push(product);
    }
  }
  return products;
}
