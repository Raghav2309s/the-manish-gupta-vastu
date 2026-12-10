import type { PanchTatva } from "../lib/vastu-math.ts";
import type { RemedyProductId } from "./catalog.ts";

export type DevtaRing = "center" | "inner" | "outer";
export type DevtaValence = "core" | "auspicious" | "caution";
export type DevtaDirection = "C" | "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
export type DevtaGoal =
  | "career"
  | "wealth"
  | "harmony"
  | "health"
  | "peace"
  | "business"
  | "industrial"
  | "protection";

export interface DevtaGridPos {
  rowStart: number;
  colStart: number;
  rowSpan: number;
  colSpan: number;
}

/**
 * Clockwise SVG compass span in degrees where 0° = North, 90° = East,
 * 180° = South, and 270° = West.
 *
 * Wrap-around normalization (`IN1` Bhudhar): `IN1` spans North across 0° and
 * is stored with `startDeg: -22.5, endDeg: 22.5` (equivalent to `337.5°..22.5°`
 * mod 360) so `endDeg > startDeg` holds uniformly for SVG arc geometry and
 * midpoint math. Angle hit-testers operating in `[0, 360)` should normalize
 * angles across 360° (e.g., `angle >= 337.5 || angle < 22.5`).
 */
export interface DevtaArcDeg {
  startDeg: number;
  endDeg: number;
}

export interface DevtaCell {
  code: string;
  ring: DevtaRing;
  valence: DevtaValence;
  angleIndex: number | null;
  arcDeg: DevtaArcDeg | null;
  gridPos: DevtaGridPos;
  nameEn: string;
  nameHi: string;
  direction: DevtaDirection;
  element: PanchTatva;
  elementEn: string;
  elementHi: string;
  goals: DevtaGoal[];
  guideSummaryEn: string;
  guideSummaryHi: string;
  placementRuleEn: string;
  placementRuleHi: string;
  remedyEn: string;
  remedyHi: string;
  linkedProductId: RemedyProductId;
}

const ELEMENT_LABELS: Record<PanchTatva, { en: string; hi: string }> = {
  Water: { en: "Water (Jal)", hi: "जल तत्व" },
  Air: { en: "Air (Vayu)", hi: "वायु तत्व" },
  Fire: { en: "Fire (Agni)", hi: "अग्नि तत्व" },
  Earth: { en: "Earth (Prithvi)", hi: "पृथ्वी तत्व" },
  Space: { en: "Space (Akash)", hi: "आकाश तत्व" },
};

const AUSPICIOUS_OUTER_CODES = new Set([
  "N4",
  "N5",
  "N8",
  "E3",
  "E4",
  "S2",
  "S3",
  "S4",
  "W3",
  "W4",
]);

const OUTER_WALL_ORDER = ["N", "E", "S", "W"] as const;

/**
 * Derives the clockwise 0..31 outer perimeter index directly from a Pada code
 * (`N1..N8` -> 0..7, `E1..E8` -> 8..15, `S1..S8` -> 16..23, `W1..W8` -> 24..31),
 * keeping radial and 9×9 grid geometry invariant regardless of seed ordering.
 */
function outerIndexFromCode(code: string): number {
  const match = /^([NESW])([1-8])$/.exec(code);
  if (!match) {
    throw new Error(`Invalid outer Devta code: ${code}`);
  }
  const wallIndex = OUTER_WALL_ORDER.indexOf(match[1] as (typeof OUTER_WALL_ORDER)[number]);
  return wallIndex * 8 + (Number(match[2]) - 1);
}

function outerGridPos(idx: number): DevtaGridPos {
  if (idx < 8) {
    return { rowStart: 1, colStart: 1 + idx, rowSpan: 1, colSpan: 1 };
  }
  if (idx < 16) {
    return { rowStart: 1 + (idx - 8), colStart: 9, rowSpan: 1, colSpan: 1 };
  }
  if (idx < 24) {
    return { rowStart: 9, colStart: 9 - (idx - 16), rowSpan: 1, colSpan: 1 };
  }
  return { rowStart: 9 - (idx - 24), colStart: 1, rowSpan: 1, colSpan: 1 };
}

function outerArcDeg(idx: number): DevtaArcDeg {
  const startDeg = (315 + idx * 11.25) % 360;
  return { startDeg, endDeg: startDeg + 11.25 };
}

interface OuterDevtaSeed {
  code: string;
  nameEn: string;
  nameHi: string;
  direction: Exclude<DevtaDirection, "C">;
  element: PanchTatva;
  goals: DevtaGoal[];
  guideSummaryEn: string;
  guideSummaryHi: string;
  placementRuleEn: string;
  placementRuleHi: string;
  remedyEn: string;
  remedyHi: string;
  linkedProductId: RemedyProductId;
}

const OUTER_SEEDS: OuterDevtaSeed[] = [
  {
    code: "N1",
    nameEn: "Roga",
    nameHi: "रोग",
    direction: "NW",
    element: "Space",
    goals: ["health", "protection"],
    guideSummaryEn: "NW corner transition pad linked to immunity and physical resilience when undisturbed.",
    guideSummaryHi: "वायव्य कोने का पद जो शांत रहने पर शारीरिक प्रतिरोधक क्षमता की रक्षा करता है।",
    placementRuleEn: "Avoid placing main doors or bedrooms here; keep corners crisp and clean.",
    placementRuleHi: "यहां मुख्य द्वार या शयनकक्ष बनाने से बचें; कोना स्वच्छ व हल्का रखें।",
    remedyEn: "Apply Aluminium Anti-Element Strip if a drain or entrance falls in N1.",
    remedyHi: "यदि N1 में द्वार या नाली है तो एल्युमिनियम तत्व पट्टी से संतुलित करें।",
    linkedProductId: "aluminium-vastu-strip",
  },
  {
    code: "N2",
    nameEn: "Naga",
    nameHi: "नाग",
    direction: "NW",
    element: "Water",
    goals: ["harmony", "protection"],
    guideSummaryEn: "Governs subtle emotional currents, restlessness, and interpersonal sensitivity in NNW.",
    guideSummaryHi: "NNW में सूक्ष्म भावनात्मक प्रवाह और मानसिक संवेदनशीलता को नियंत्रित करता है।",
    placementRuleEn: "Suitable for utility storage or short-term guest zones; avoid main entrance.",
    placementRuleHi: "अल्पकालिक उपयोग या भंडारण के लिए उपयुक्त; मुख्य प्रवेश द्वार से बचें।",
    remedyEn: "Anchor support stability with Brass Owl Idol on a clean NW shelf.",
    remedyHi: "वायव्य में पीतल उल्लू रखकर मानसिक व सहयोगी स्थिरता बढ़ाएं।",
    linkedProductId: "brass-owl-idol",
  },
  {
    code: "N3",
    nameEn: "Mukhya",
    nameHi: "मुख्य",
    direction: "N",
    element: "Water",
    goals: ["career", "business"],
    guideSummaryEn: "Anchor of core creative intent and steady craftsmanship on the North facade.",
    guideSummaryHi: "उत्तर दीवार पर मूल योजना, रचनात्मक कौशल और कार्य-उद्देश्य का केंद्र।",
    placementRuleEn: "Prefer windows or study seating here over primary doors; avoid red tones.",
    placementRuleHi: "मुख्य द्वार की बजाय खिड़की या अध्ययन स्थान रखें; लाल रंग से बचें।",
    remedyEn: "Strengthen North clarity with Kuber Ji 8″ Brass facing into the room.",
    remedyHi: "उत्तर दिशा में 8 इंच पीतल के कुबेर जी स्थापित कर कार्य-प्रवाह बढ़ाएं।",
    linkedProductId: "kuber-ji-brass-8in",
  },
  {
    code: "N4",
    nameEn: "Bhallat",
    nameHi: "भल्लाट",
    direction: "N",
    element: "Water",
    goals: ["wealth", "career", "business"],
    guideSummaryEn: "Highly auspicious North entrance pada multiplying financial reach and new projects.",
    guideSummaryHi: "अत्यंत शुभ उत्तर प्रवेश पद जो आर्थिक विस्तार और नए अवसरों को कई गुना बढ़ाता है।",
    placementRuleEn: "Ideal for main residential/office doors, windows, and reception entries.",
    placementRuleHi: "आवास और कार्यालय के मुख्य द्वार, खिड़की व रिसेप्शन के लिए सर्वोत्तम।",
    remedyEn: "Amplify clean opportunity flow with Kuber Ji 8″ Brass in North.",
    remedyHi: "उत्तर में 8 इंच पीतल के कुबेर जी स्थापित कर अवसर प्रवाह को सुदृढ़ करें।",
    linkedProductId: "kuber-ji-brass-8in",
  },
  {
    code: "N5",
    nameEn: "Soma",
    nameHi: "सोम",
    direction: "N",
    element: "Water",
    goals: ["wealth", "peace", "career"],
    guideSummaryEn: "Lunar/Kubera treasury pada supporting serene abundance, liquid savings, and wise stewardship.",
    guideSummaryHi: "सोम (कुबेर) का यह शुभ पद शांत समृद्धि, बचत और विवेकपूर्ण धन-संचय देता है।",
    placementRuleEn: "Premier North entry, locker/safe backdrop, or calm living zone.",
    placementRuleHi: "सर्वश्रेष्ठ उत्तर द्वार, तिजोरी/कैश क्षेत्र और शांत बैठक के लिए आदर्श।",
    remedyEn: "Place Kuber Ji 8″ Brass at waist-to-eye level along Soma N5.",
    remedyHi: "सोम पद N5 में कमर से आंख के स्तर पर कुबेर जी की स्थापना करें।",
    linkedProductId: "kuber-ji-brass-8in",
  },
  {
    code: "N6",
    nameEn: "Bhujag",
    nameHi: "भुजग",
    direction: "N",
    element: "Water",
    goals: ["health", "protection"],
    guideSummaryEn: "NNE healing & medicinal discernment field; sensitive to heavy toilet or clutter loads.",
    guideSummaryHi: "उत्तर-पूर्व की ओर झुका NNE क्षेत्र जो आरोग्य और औषधीय सुधार से जुड़ा है।",
    placementRuleEn: "Excellent for home pharmacy/first-aid or clean water filter; avoid main gate.",
    placementRuleHi: "दवाइयों, जल शोधन या शांत विश्राम हेतु अच्छा; मुख्य द्वार और WC से बचाएं।",
    remedyEn: "Neutralize any NNE toilet/drain clash cleanly with Aluminium Anti-Element Strip.",
    remedyHi: "NNE में शौचालय दोष होने पर एल्युमिनियम तत्व पट्टी से सीमा सील करें।",
    linkedProductId: "aluminium-vastu-strip",
  },
  {
    code: "N7",
    nameEn: "Aditi",
    nameHi: "अदिति",
    direction: "NE",
    element: "Water",
    goals: ["peace", "harmony"],
    guideSummaryEn: "Mother of sacred expanse; fosters fearlessness, clarity, and unhurried wisdom.",
    guideSummaryHi: "असीम पवित्रता, अभय और शांत ज्ञान देने वाली देवी अदिति का क्षेत्र।",
    placementRuleEn: "Keep clutter-free for meditation, study, or quiet family prayer.",
    placementRuleHi: "ध्यान, अध्ययन और पूजा कक्ष के लिए स्वच्छ व हल्का रखें।",
    remedyEn: "Elevate Ishanya mental clarity with a Meru Brass Shree Yantra.",
    remedyHi: "ईशान कोण में मेरू पीतल श्री यंत्र रखकर मानसिक स्पष्टता बढ़ाएं।",
    linkedProductId: "brass-shree-yantra",
  },
  {
    code: "N8",
    nameEn: "Diti",
    nameHi: "दिति",
    direction: "NE",
    element: "Water",
    goals: ["wealth", "peace", "career"],
    guideSummaryEn: "Auspicious NE boundary pada encouraging broad vision, generosity, and noble progress.",
    guideSummaryHi: "शुभ ईशान सीमा पद जो दूरदृष्टि, उदारता और सार्थक प्रगति प्रदान करता है।",
    placementRuleEn: "Favorable secondary/main entry near NE; keep threshold airy and bright.",
    placementRuleHi: "ईशान के पास शुभ प्रवेश क्षेत्र; दहलीज को खुला, स्वच्छ और प्रकाशमय रखें।",
    remedyEn: "Anchor Diti N8 with Brass Shree Yantra in the adjacent NE Mandir.",
    remedyHi: "समीपस्थ ईशान पूजा स्थान में पीतल श्री यंत्र स्थापित कर ऊर्जा स्थिर करें।",
    linkedProductId: "brass-shree-yantra",
  },
  {
    code: "E1",
    nameEn: "Sikhi",
    nameHi: "शिखी",
    direction: "NE",
    element: "Water",
    goals: ["peace", "health"],
    guideSummaryEn: "Sacred NE apex spark linking meditation focus with clear intuition.",
    guideSummaryHi: "ईशान कोण का शिखर बिंदु जो ध्यान, एकाग्रता और अंतर्ज्ञान को जोड़ता है।",
    placementRuleEn: "Reserve for Mandir altar or underground water tank; never place kitchen stove or door here.",
    placementRuleHi: "पूजा स्थल या भूमिगत जल के लिए उत्तम; रसोई या मुख्य द्वार न बनाएं।",
    remedyEn: "Center NE worship with Brass Shree Yantra or seal WC faults via Aluminium Strip.",
    remedyHi: "ईशान पूजा में श्री यंत्र रखें; दोष होने पर एल्युमिनियम पट्टी का प्रयोग करें।",
    linkedProductId: "brass-shree-yantra",
  },
  {
    code: "E2",
    nameEn: "Parjanya",
    nameHi: "पर्जन्य",
    direction: "NE",
    element: "Air",
    goals: ["harmony", "peace"],
    guideSummaryEn: "Gentle life-giving rain energy bringing freshness, learning, and soft creative joy.",
    guideSummaryHi: "जीवनदायी वर्षा और ताजगी का पद जो अध्ययन व रचनात्मक आनंद बढ़ाता है।",
    placementRuleEn: "Ideal for morning windows, kids' study, or indoor plants; avoid primary doorway.",
    placementRuleHi: "प्रातःकालीन खिड़की, अध्ययन या हरियाली के लिए श्रेष्ठ; मुख्य द्वार से बचें।",
    remedyEn: "Keep ENE breezy and place Brass Shree Yantra cleanly in nearby NE.",
    remedyHi: "ENE क्षेत्र खुला रखें और समीपस्थ ईशान में पीतल श्री यंत्र रखें।",
    linkedProductId: "brass-shree-yantra",
  },
  {
    code: "E3",
    nameEn: "Jayant",
    nameHi: "जयन्त",
    direction: "E",
    element: "Air",
    goals: ["career", "business", "wealth"],
    guideSummaryEn: "Auspicious East victory pada fostering recognition, confident execution, and uplifting energy.",
    guideSummaryHi: "शुभ पूर्व प्रवेश पद जो विजय, सामाजिक सम्मान और आत्मविश्वास देता है।",
    placementRuleEn: "Top-tier main entrance position for homes, clinics, and commercial offices.",
    placementRuleHi: "आवास, क्लिनिक और व्यवसाय के मुख्य द्वार हेतु सर्वोत्तम स्थानों में से एक।",
    remedyEn: "Keep East threshold bright and reinforce polarity with Copper Vastu Balancing Strip.",
    remedyHi: "पूर्व दहलीज को उज्ज्वल रखें और तांबा वास्तु पट्टी से ऊर्जा सशक्त करें।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "E4",
    nameEn: "Mahendra",
    nameHi: "महेन्द्र",
    direction: "E",
    element: "Air",
    goals: ["business", "career", "harmony"],
    guideSummaryEn: "Auspicious East leadership pad connecting households with influential allies and growth.",
    guideSummaryHi: "प्रभावशाली संपर्क, नेतृत्व क्षमता और प्रतिष्ठा प्रदान करने वाला शुभ पूर्व पद।",
    placementRuleEn: "Ideal East main door, veranda, or leadership workspace facing morning sun.",
    placementRuleHi: "मुख्य द्वार, बरामदा या नेतृत्व कक्ष के लिए अति उत्तम पूर्व स्थान।",
    remedyEn: "Pair clean morning ventilation with Copper Balancing Strip along weak East walls.",
    remedyHi: "प्रातःकालीन प्रकाश के साथ कमजोर पूर्व दीवार पर तांबा पट्टी का उपयोग करें।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "E5",
    nameEn: "Surya",
    nameHi: "सूर्य",
    direction: "E",
    element: "Air",
    goals: ["career", "health"],
    guideSummaryEn: "Solar authority field; energizing for windows/seating, though overly intense if used as main door.",
    guideSummaryHi: "तीव्र सूर्य तेज का क्षेत्र; खिड़की व कार्य के लिए उत्तम किंतु मुख्य द्वार में उग्र हो सकता है।",
    placementRuleEn: "Best utilized for large East windows or living room openness rather than entry gate.",
    placementRuleHi: "द्वार के बजाय बड़ी पूर्व खिड़कियों और खुले बैठक क्षेत्र के लिए उत्तम।",
    remedyEn: "Soften solar intensity and support warmth with Kamdhenu Cow 1 kg in East.",
    remedyHi: "पूर्व में 1 किग्रा कामधेनु गाय रखकर सौम्य व संतुलित तेज बनाए रखें।",
    linkedProductId: "kamdhenu-cow-1kg",
  },
  {
    code: "E6",
    nameEn: "Satya",
    nameHi: "सत्य",
    direction: "E",
    element: "Air",
    goals: ["harmony", "peace"],
    guideSummaryEn: "Integrity and clarity pad; governs truthfulness, though entrances here invite rigid expectations.",
    guideSummaryHi: "सत्यनिष्ठा और स्पष्ट वचन का पद; मुख्य द्वार होने पर व्यवहार में कठोरता दे सकता है।",
    placementRuleEn: "Good for formal meeting zones or study; avoid locating the primary front door here.",
    placementRuleHi: "बैठक या अध्ययन हेतु ठीक; मुख्य प्रवेश द्वार E3–E4 में खिसकाना बेहतर है।",
    remedyEn: "Nurture gracious warmth in E6 with Kamdhenu Cow 1 kg Brass.",
    remedyHi: "पूर्व में पीतल कामधेनु स्थापित कर सौहार्दपूर्ण संवाद को बल दें।",
    linkedProductId: "kamdhenu-cow-1kg",
  },
  {
    code: "E7",
    nameEn: "Bhrisha",
    nameHi: "भृश",
    direction: "SE",
    element: "Air",
    goals: ["business", "industrial"],
    guideSummaryEn: "ESE analytical churning field; sharpens problem-solving while overthinking occurs if left unbalanced.",
    guideSummaryHi: "ESE में चिंतन और मंथन की ऊर्जा; असंतुलित होने पर अनावश्यक मानसिक उधेड़बुन बढ़ाता है।",
    placementRuleEn: "Useful for washing/churning utilities or brainstorming desks; avoid bedrooms and entries.",
    placementRuleHi: "वॉशिंग क्षेत्र या मंथन कार्य के लिए ठीक; शयनकक्ष और मुख्य द्वार से बचें।",
    remedyEn: "Calm churning energy with a Copper Vastu Balancing Strip along the threshold.",
    remedyHi: "तांबा वास्तु संतुलन पट्टी द्वारा ESE के तीव्र मंथन को संतुलित करें।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "E8",
    nameEn: "Aakash",
    nameHi: "आकाश",
    direction: "SE",
    element: "Fire",
    goals: ["protection", "industrial"],
    guideSummaryEn: "SE upper corner transition sensitive to sudden expenses, sparks, or security leaks when opened.",
    guideSummaryHi: "आग्नेय मोड़ का पद जो खुला द्वार होने पर आकस्मिक व्यय या सुरक्षा चूक ला सकता है।",
    placementRuleEn: "Keep solid without external gates; suitable for dry electrical meter/switchboard zone.",
    placementRuleHi: "बाहरी द्वार न रखें; इलेक्ट्रिकल मीटर या पैनल के लिए उपयुक्त।",
    remedyEn: "Embed Copper Vastu Balancing Strip across E8 door thresholds or transformer bays.",
    remedyHi: "E8 द्वार दहलीज या पावर पैनल के पास तांबे की वास्तु पट्टी लगाएं।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "S1",
    nameEn: "Anil",
    nameHi: "अनिल",
    direction: "SE",
    element: "Fire",
    goals: ["industrial", "wealth", "protection"],
    guideSummaryEn: "Agni corner spark driving kitchens, boilers, and liquidity—caution pad for main entrance doors.",
    guideSummaryHi: "आग्नेय अग्नि बिंदु जो रसोई व फैक्ट्री ऊर्जा चलाता है—मुख्य द्वार हेतु सावधान पद।",
    placementRuleEn: "Premier location for cooking stoves, inverters, and boilers; keep Water elements away.",
    placementRuleHi: "रसोई चूल्हे, बॉयलर और इन्वर्टर के लिए श्रेष्ठ; जल स्रोतों से दूर रखें।",
    remedyEn: "Balance misplaced SE gates or Water clashes with Copper Vastu Balancing Strip.",
    remedyHi: "आग्नेय में द्वार या जल दोष होने पर तांबा वास्तु संतुलन पट्टी लगाएं।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "S2",
    nameEn: "Pusha",
    nameHi: "पूषा",
    direction: "SE",
    element: "Fire",
    goals: ["wealth", "harmony", "business"],
    guideSummaryEn: "Auspicious SE-SSE nourishment pada sustaining family warmth, steady sales, and healthy routines.",
    guideSummaryHi: "शुभ आग्नेय-दक्षिण पद जो पारिवारिक पोषण, नियमित बिक्री और अच्छी दिनचर्या देता है।",
    placementRuleEn: "Favorable South-East kitchen/door zone supporting steady domestic nourishment.",
    placementRuleHi: "आग्नेय रसोई या सहायक द्वार के लिए अनुकूल और समृद्धिदायक क्षेत्र।",
    remedyEn: "Anchor warm household abundance with Kamdhenu Cow 1 kg in SE.",
    remedyHi: "आग्नेय क्षेत्र में 1 किग्रा पीतल की कामधेनु रखकर पोषण और नकदी प्रवाह बढ़ाएं।",
    linkedProductId: "kamdhenu-cow-1kg",
  },
  {
    code: "S3",
    nameEn: "Vitatha",
    nameHi: "वितथ",
    direction: "S",
    element: "Fire",
    goals: ["wealth", "business", "career"],
    guideSummaryEn: "Auspicious SSE entrance pada converting enterprise skill into reliable commercial gains.",
    guideSummaryHi: "शुभ दक्षिण प्रवेश पद जो व्यावसायिक प्रयासों को ठोस धन व सफलता में बदलता है।",
    placementRuleEn: "Strong choice for South-facing showroom, office, or home main entrance.",
    placementRuleHi: "दक्षिण-मुखी शोरूम, कार्यालय या घर के मुख्य द्वार हेतु श्रेष्ठ स्थान।",
    remedyEn: "Strengthen South-facing threshold balance with Copper Vastu Balancing Strip.",
    remedyHi: "दक्षिण-मुखी द्वार की ऊर्जा को तांबा वास्तु पट्टी से संतुलित रखें।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "S4",
    nameEn: "Grihakshat",
    nameHi: "गृहक्षत",
    direction: "S",
    element: "Fire",
    goals: ["harmony", "business", "peace"],
    guideSummaryEn: "Auspicious South centrality pad bringing authority, household stability, and calm reputation.",
    guideSummaryHi: "अत्यंत शुभ दक्षिण मध्य पद जो प्रतिष्ठा, परिवार की सुरक्षा और स्थिरता देता है।",
    placementRuleEn: "Recommended primary entrance pada on South plots and peaceful family rooms.",
    placementRuleHi: "दक्षिण प्लॉट पर मुख्य द्वार और शांत पारिवारिक कक्ष के लिए सर्वोत्तम।",
    remedyEn: "Complement South opening stability with Copper Vastu Balancing Strip.",
    remedyHi: "दक्षिण प्रवेश द्वार के संतुलन हेतु तांबा वास्तु पट्टी का प्रयोग करें।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "S5",
    nameEn: "Yama",
    nameHi: "यम",
    direction: "S",
    element: "Fire",
    goals: ["protection", "peace"],
    guideSummaryEn: "Governs order, duty, and rest—strict when opened as an entry, calming for sleep.",
    guideSummaryHi: "नियम, अनुशासन और गहरी विश्रांति का पद; मुख्य द्वार में कठोर किंतु शयन हेतु अच्छा।",
    placementRuleEn: "Ideal for relaxation bedrooms and quiet discipline; avoid locating front doors at S5.",
    placementRuleHi: "शयन कक्ष के लिए उपयुक्त; मुख्य प्रवेश द्वार S3 या S4 में रखना श्रेष्ठ है।",
    remedyEn: "Ground any S5 doorway or WC imbalance using Brass Vastu Energy Strip.",
    remedyHi: "S5 में द्वार या शौचालय दोष होने पर पीतल वास्तु ऊर्जा पट्टी से सील करें।",
    linkedProductId: "brass-vastu-strip",
  },
  {
    code: "S6",
    nameEn: "Gandharva",
    nameHi: "गन्धर्व",
    direction: "S",
    element: "Earth",
    goals: ["harmony", "protection"],
    guideSummaryEn: "Creative expression pad near SSW; lacks grounding for primary residential doors.",
    guideSummaryHi: "SSW के निकट कला और अभिव्यक्ति का पद; मुख्य द्वार के लिए अस्थिर माना जाता है।",
    placementRuleEn: "Keep enclosed without main doorway; safe for wardrobes or art practice.",
    placementRuleHi: "मुख्य द्वार से बचाएं; अलमारी या संगीत/कला अभ्यास के लिए ठीक है।",
    remedyEn: "Apply Brass Vastu Energy Strip across unwanted S6 threshold cuts.",
    remedyHi: "अवांछित S6 प्रवेश द्वार या कट को पीतल वास्तु ऊर्जा पट्टी से संतुलित करें।",
    linkedProductId: "brass-vastu-strip",
  },
  {
    code: "S7",
    nameEn: "Bhringraj",
    nameHi: "भृंगराज",
    direction: "SW",
    element: "Earth",
    goals: ["protection", "industrial"],
    guideSummaryEn: "SSW waste/disposal boundary—drains effort if opened or slept in, suited for WC utility.",
    guideSummaryHi: "SSW विसर्जन क्षेत्र—मुख्य उपयोग से ऊर्जा क्षय होता है, शौचालय या अपशिष्ट हेतु ठीक।",
    placementRuleEn: "Acceptable for toilets or heavy disposal storage; avoid safes, kitchens, and entrances.",
    placementRuleHi: "शौचालय या कबाड़ निकासी हेतु ठीक; तिजोरी, रसोई या मुख्य द्वार न बनाएं।",
    remedyEn: "Anchor SW perimeter stability with 45-Devta Panchdhatu Energy Rods.",
    remedyHi: "नैऋत्य सीमा को 45-देवता पंचधातु ऊर्जा रॉड से स्थिर करें।",
    linkedProductId: "panchdhatu-vastu-rods",
  },
  {
    code: "S8",
    nameEn: "Mrigah",
    nameHi: "मृग",
    direction: "SW",
    element: "Earth",
    goals: ["peace", "protection"],
    guideSummaryEn: "Restless seeking pad near SW corner; avoid doorways that scatter household focus.",
    guideSummaryHi: "नैऋत्य मोड़ के पास चंचलता का पद; यहां द्वार होने पर लक्ष्य में भटकाव आता है।",
    placementRuleEn: "Keep wall solid and grounded; reserve for heavy master furniture.",
    placementRuleHi: "इस भाग को ठोस व भारी रखें; भारी अलमारी या बेड का सिरहाना उपयुक्त है।",
    remedyEn: "Stabilize SW floor geometry with 45-Devta Panchdhatu Energy Rods.",
    remedyHi: "SW कोने की अस्थिरता शांत करने हेतु पंचधातु ऊर्जा रॉड लगाएं।",
    linkedProductId: "panchdhatu-vastu-rods",
  },
  {
    code: "W1",
    nameEn: "Pitra",
    nameHi: "पितृ",
    direction: "SW",
    element: "Earth",
    goals: ["harmony", "protection", "industrial"],
    guideSummaryEn: "Sacred ancestral & structural foundation corner (Nairutya); must stay heavy, elevated, and closed.",
    guideSummaryHi: "नैऋत्य का मूल पितृ व स्थायित्व कोना—हमेशा भारी, ऊंचा और बंद रहना चाहिए।",
    placementRuleEn: "Ideal for master bed headboard, family heirloom safe, or heavy industrial machinery; avoid underground tanks & gates.",
    placementRuleHi: "मास्टर बेड, भारी मशीनरी व तिजोरी के लिए उत्तम; पानी टंकी या मुख्य द्वार न रखें।",
    remedyEn: "Correct SW water cuts or missing corners with 45-Devta Panchdhatu Energy Rods.",
    remedyHi: "SW कट या जल दोष सुधारने के लिए 45-देवता पंचधातु ऊर्जा रॉड स्थापित करें।",
    linkedProductId: "panchdhatu-vastu-rods",
  },
  {
    code: "W2",
    nameEn: "Dauwarik",
    nameHi: "दौवारिक",
    direction: "SW",
    element: "Space",
    goals: ["career", "protection"],
    guideSummaryEn: "WSW guardian of study, skill retention, and disciplined practice.",
    guideSummaryHi: "WSW में अध्ययन, कौशल संरक्षण और अनुशासन का रक्षक पद।",
    placementRuleEn: "Excellent for bookcases, study desks, and professional archives; avoid entry gates.",
    placementRuleHi: "पुस्तकालय, अध्ययन डेस्क और दस्तावेजों के लिए श्रेष्ठ; मुख्य द्वार न बनाएं।",
    remedyEn: "Seal misplaced W2 toilets or doors cleanly with Brass Vastu Energy Strip.",
    remedyHi: "W2 में शौचालय या द्वार दोष को पीतल वास्तु ऊर्जा पट्टी से सील करें।",
    linkedProductId: "brass-vastu-strip",
  },
  {
    code: "W3",
    nameEn: "Sugreev",
    nameHi: "सुग्रीव",
    direction: "W",
    element: "Space",
    goals: ["wealth", "career", "business"],
    guideSummaryEn: "Auspicious West gains pada unlocking financial returns, loyal networks, and scholastic mastery.",
    guideSummaryHi: "शुभ पश्चिम लाभ पद जो निवेश प्रतिफल, विश्वसनीय मित्र और विद्या सफलता देता है।",
    placementRuleEn: "Favorable West entrance, study room, or dining alignment.",
    placementRuleHi: "पश्चिम-मुखी मुख्य द्वार, अध्ययन कक्ष या भोजन क्षेत्र के लिए अनुकूल।",
    remedyEn: "Activate gains & client loyalty with Brass Owl Idol in West/NW.",
    remedyHi: "पश्चिम/वायव्य में पीतल उल्लू रखकर लाभ और ग्राहक स्थायित्व बढ़ाएं।",
    linkedProductId: "brass-owl-idol",
  },
  {
    code: "W4",
    nameEn: "Pushpdant",
    nameHi: "पुष्पदन्त",
    direction: "W",
    element: "Space",
    goals: ["wealth", "business", "harmony"],
    guideSummaryEn: "Premier West entrance pada blessing homes and enterprises with fulfilled goals and rising savings.",
    guideSummaryHi: "पश्चिम दिशा का सर्वश्रेष्ठ प्रवेश पद जो लक्ष्यों की पूर्ति और बचत में वृद्धि देता है।",
    placementRuleEn: "Ideal main door for West-facing residences, studios, and wholesale hubs.",
    placementRuleHi: "पश्चिम-मुखी मकान, ऑफिस और व्यापार केंद्र के मुख्य द्वार हेतु सर्वोत्तम।",
    remedyEn: "Pair W4 West prosperity with Brass Owl Idol on a clean metallic or cream shelf.",
    remedyHi: "W4 लाभ को पुष्ट करने के लिए साफ क्रीम शेल्फ पर पीतल का उल्लू रखें।",
    linkedProductId: "brass-owl-idol",
  },
  {
    code: "W5",
    nameEn: "Varun",
    nameHi: "वरुण",
    direction: "W",
    element: "Space",
    goals: ["peace", "business"],
    guideSummaryEn: "Cosmic regulator of agreements and detached observation; strong for dining/vaults, strict for entrances.",
    guideSummaryHi: "नियम, अनुबंध और साक्षी भाव के देवता वरुण; भोजन/बचत हेतु शुभ किंतु द्वार हेतु सख्त।",
    placementRuleEn: "Suitable for dining rooms, accounts filing, and overhead stability; shift West gate to W3–W4 if possible.",
    placementRuleHi: "भोजन व लेखा कार्य के लिए उत्तम; संभव हो तो प्रवेश द्वार W3–W4 में रखें।",
    remedyEn: "Apply Brass Vastu Energy Strip if a caution West opening falls in W5.",
    remedyHi: "W5 में मुख्य द्वार होने पर दहलीज में पीतल वास्तु पट्टी का उपयोग करें।",
    linkedProductId: "brass-vastu-strip",
  },
  {
    code: "W6",
    nameEn: "Asur",
    nameHi: "असुर",
    direction: "W",
    element: "Space",
    goals: ["protection", "peace"],
    guideSummaryEn: "WNW shadow/release threshold; over-activation via entrances stirs self-doubt and friction.",
    guideSummaryHi: "WNW का दबाव व विसर्जन पद; यहां मुख्य द्वार होने पर संदेह व मनमुटाव बढ़ सकता है।",
    placementRuleEn: "Keep free of front gates; clean white/grey tones preserve mental composure.",
    placementRuleHi: "मुख्य द्वार से बचाएं; सफेद या हल्का ग्रे रंग मानसिक शांति बनाए रखता है।",
    remedyEn: "Neutralize W6 opening or drainage leaks cleanly with Brass Vastu Energy Strip.",
    remedyHi: "W6 में द्वार या नाली दोष को पीतल वास्तु ऊर्जा पट्टी से संतुलित करें।",
    linkedProductId: "brass-vastu-strip",
  },
  {
    code: "W7",
    nameEn: "Shosha",
    nameHi: "शोष",
    direction: "NW",
    element: "Space",
    goals: ["health", "protection"],
    guideSummaryEn: "WNW drying/detox zone; healthy for release/toilets, depleting if used for kitchens or main doors.",
    guideSummaryHi: "WNW का शोषण/शुष्क क्षेत्र; डिटॉक्स या WC हेतु ठीक किंतु रसोई व द्वार हेतु प्रतिकूल।",
    placementRuleEn: "Acceptable for guest toilets or laundry; avoid storing long-term valuables or cooking.",
    placementRuleHi: "लॉन्ड्री या शौचालय हेतु ठीक; रसोई या तिजोरी यहां न बनाएं।",
    remedyEn: "Balance Space/Air cut in W7 with anodized Aluminium Anti-Element Strip.",
    remedyHi: "W7 के तत्व असंतुलन को एल्युमिनियम तत्व पट्टी से शांत करें।",
    linkedProductId: "aluminium-vastu-strip",
  },
  {
    code: "W8",
    nameEn: "Papyakshma",
    nameHi: "पापयक्ष्मा",
    direction: "NW",
    element: "Space",
    goals: ["health", "peace", "protection"],
    guideSummaryEn: "Outer NW boundary pad where stagnation or bad habits gather when dark or cluttered.",
    guideSummaryHi: "बाहरी वायव्य सीमा पद जहां अंधकार या अव्यवस्था होने पर आलस्य व थकान बढ़ती है।",
    placementRuleEn: "Keep brightly lit and clutter-free; avoid primary doorways and bedrooms.",
    placementRuleHi: "उजाला और स्वच्छता बनाए रखें; मुख्य द्वार या स्थायी शयन से बचें।",
    remedyEn: "Seal W8 boundary defects using Aluminium Anti-Element Strip.",
    remedyHi: "W8 सीमा दोष को एल्युमिनियम तत्व पट्टी से बिना तोड़फोड़ संतुलित करें।",
    linkedProductId: "aluminium-vastu-strip",
  },
];

function makeOuterDevta(seed: OuterDevtaSeed): DevtaCell {
  const idx = outerIndexFromCode(seed.code);
  const el = ELEMENT_LABELS[seed.element];
  return {
    ...seed,
    ring: "outer",
    valence: AUSPICIOUS_OUTER_CODES.has(seed.code) ? "auspicious" : "caution",
    angleIndex: idx,
    arcDeg: outerArcDeg(idx),
    gridPos: outerGridPos(idx),
    elementEn: el.en,
    elementHi: el.hi,
  };
}

interface InnerDevtaSeed {
  code: string;
  nameEn: string;
  nameHi: string;
  direction: Exclude<DevtaDirection, "C">;
  element: PanchTatva;
  arcDeg: DevtaArcDeg;
  gridPos: DevtaGridPos;
  goals: DevtaGoal[];
  guideSummaryEn: string;
  guideSummaryHi: string;
  placementRuleEn: string;
  placementRuleHi: string;
  remedyEn: string;
  remedyHi: string;
  linkedProductId: RemedyProductId;
}

const INNER_SEEDS: InnerDevtaSeed[] = [
  {
    code: "IN1",
    nameEn: "Bhudhar",
    nameHi: "भूधर",
    direction: "N",
    element: "Water",
    arcDeg: { startDeg: -22.5, endDeg: 22.5 },
    gridPos: { rowStart: 2, colStart: 4, rowSpan: 2, colSpan: 3 },
    goals: ["career", "wealth", "business"],
    guideSummaryEn: "Inner North pillar sustaining growth, project continuity, and steady career foundation.",
    guideSummaryHi: "आंतरिक उत्तर स्तंभ जो कार्य-निरंतरता, प्रगति और करियर की नींव को संभालता है।",
    placementRuleEn: "Keep the inner North sector open, light, and oriented toward clear work goals.",
    placementRuleHi: "आंतरिक उत्तर क्षेत्र को हल्का, साफ और स्पष्ट कार्य लक्ष्यों के अनुरूप रखें।",
    remedyEn: "Anchor Bhudhar career momentum with Kuber Ji 8″ Brass in North.",
    remedyHi: "उत्तर दिशा में 8 इंच पीतल के कुबेर जी रखकर भूधर ऊर्जा को सक्रिय करें।",
    linkedProductId: "kuber-ji-brass-8in",
  },
  {
    code: "IN2",
    nameEn: "Aapaha",
    nameHi: "आपः",
    direction: "NE",
    element: "Water",
    arcDeg: { startDeg: 22.5, endDeg: 45 },
    gridPos: { rowStart: 2, colStart: 7, rowSpan: 1, colSpan: 2 },
    goals: ["health", "peace", "harmony"],
    guideSummaryEn: "Sacred Ishanya water field bringing natural healing, immune strength, and serene insight.",
    guideSummaryHi: "ईशान कोण का पवित्र जल क्षेत्र जो आरोग्य, मानसिक शांति और सटीक अंतर्दृष्टि देता है।",
    placementRuleEn: "Maintain absolute cleanliness; avoid heavy beams, heat, or clutter.",
    placementRuleHi: "पूर्ण स्वच्छता रखें; भारी बीम, ऊष्मा या कबाड़ से इस क्षेत्र को मुक्त रखें।",
    remedyEn: "Install Meru Brass Shree Yantra in the NE sanctuary.",
    remedyHi: "ईशान कोण में मेरू पीतल श्री यंत्र स्थापित कर जल तत्व को पुष्ट करें।",
    linkedProductId: "brass-shree-yantra",
  },
  {
    code: "IN3",
    nameEn: "Apavatsa",
    nameHi: "आपवत्स",
    direction: "NE",
    element: "Water",
    arcDeg: { startDeg: 45, endDeg: 67.5 },
    gridPos: { rowStart: 3, colStart: 7, rowSpan: 1, colSpan: 2 },
    goals: ["health", "harmony", "peace"],
    guideSummaryEn: "Channel of restorative Prana distributing calm vitality from NE toward the whole structure.",
    guideSummaryHi: "प्राण ऊर्जा के संवाहक देव जो ईशान से पूरे घर में स्वास्थ्य और सद्भाव पहुंचाते हैं।",
    placementRuleEn: "Ideal for indoor courtyard greenery, quiet reading, or drinking-water area.",
    placementRuleHi: "स्वच्छ पेयजल, हरियाली या शांत पठन के लिए उत्तम आंतरिक ईशान क्षेत्र।",
    remedyEn: "Reinforce Apavatsa clarity with Brass Shree Yantra in North-East.",
    remedyHi: "उत्तर-पूर्व में पीतल श्री यंत्र स्थापित कर सकारात्मक प्राण प्रवाह बढ़ाएं।",
    linkedProductId: "brass-shree-yantra",
  },
  {
    code: "IN4",
    nameEn: "Aryama",
    nameHi: "अर्यमा",
    direction: "E",
    element: "Air",
    arcDeg: { startDeg: 67.5, endDeg: 112.5 },
    gridPos: { rowStart: 4, colStart: 7, rowSpan: 3, colSpan: 2 },
    goals: ["harmony", "business", "career"],
    guideSummaryEn: "Inner East custodian of noble friendships, social networks, family ties, and institutional trust.",
    guideSummaryHi: "आंतरिक पूर्व के स्वामी जो सार्थक मित्रता, पारिवारिक जुड़ाव और सामाजिक विश्वास देते हैं।",
    placementRuleEn: "Keep East living spaces inviting, sunlit, and welcoming for guests and family.",
    placementRuleHi: "पूर्व बैठक क्षेत्र को प्रकाशमान, खुला और अतिथियों के लिए स्वागतपूर्ण रखें।",
    remedyEn: "Place Kamdhenu Cow 1 kg in East to strengthen relational warmth and trust.",
    remedyHi: "पूर्व में 1 किग्रा पीतल कामधेनु रखकर पारिवारिक व सामाजिक सौहार्द बढ़ाएं।",
    linkedProductId: "kamdhenu-cow-1kg",
  },
  {
    code: "IN5",
    nameEn: "Savita",
    nameHi: "सविता",
    direction: "SE",
    element: "Fire",
    arcDeg: { startDeg: 112.5, endDeg: 135 },
    gridPos: { rowStart: 7, colStart: 8, rowSpan: 2, colSpan: 1 },
    goals: ["wealth", "business", "industrial"],
    guideSummaryEn: "Inner SE solar spark motivating bold action, cashflow velocity, and operational initiative.",
    guideSummaryHi: "आंतरिक आग्नेय की प्रेरक शक्ति जो पहल, नकदी प्रवाह और व्यापार गतिशीलता देती है।",
    placementRuleEn: "Support warm Fire/Peach hues; keep free of excessive blue paint or cold storage.",
    placementRuleHi: "सौम्य आग्नेय रंग रखें; अत्यधिक नीले रंग या भारी जल टंकी से बचाएं।",
    remedyEn: "Balance SE energy transitions cleanly with Copper Vastu Balancing Strip.",
    remedyHi: "आग्नेय ऊर्जा के सुचारु प्रवाह के लिए तांबा वास्तु संतुलन पट्टी लगाएं।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "IN6",
    nameEn: "Savitra",
    nameHi: "सावित्र",
    direction: "SE",
    element: "Fire",
    arcDeg: { startDeg: 135, endDeg: 157.5 },
    gridPos: { rowStart: 7, colStart: 7, rowSpan: 2, colSpan: 1 },
    goals: ["wealth", "industrial", "business"],
    guideSummaryEn: "Sustains ongoing financial momentum, converting hard effort into tangible liquid funds.",
    guideSummaryHi: "निरंतर आर्थिक गति बनाए रखकर परिश्रम को ठोस तरल पूंजी में परिवर्तित करता है।",
    placementRuleEn: "Well-suited for finance planning desks, warm lighting, and SE power hubs.",
    placementRuleHi: "वित्त प्रबंधन, गर्म प्रकाश और आग्नेय ऊर्जा केंद्रों के लिए अनुकूल।",
    remedyEn: "Use Copper Vastu Balancing Strip along SE defects or kitchen Water clashes.",
    remedyHi: "आग्नेय दोष या जल टकराव को तांबा वास्तु संतुलन पट्टी से ठीक करें।",
    linkedProductId: "copper-vastu-strip",
  },
  {
    code: "IN7",
    nameEn: "Vivasvan",
    nameHi: "विवस्वान",
    direction: "S",
    element: "Fire",
    arcDeg: { startDeg: 157.5, endDeg: 202.5 },
    gridPos: { rowStart: 7, colStart: 4, rowSpan: 2, colSpan: 3 },
    goals: ["career", "peace", "business"],
    guideSummaryEn: "Inner South sun of dignity, public goodwill, restful recovery, and calm confidence.",
    guideSummaryHi: "आंतरिक दक्षिण का सूर्य जो मान-सम्मान, संतोष और शांत आत्मविश्वास प्रदान करता है।",
    placementRuleEn: "Excellent for grounded bedrooms, executive study, and serene family seating.",
    placementRuleHi: "शांत शयनकक्ष, कार्य-अध्ययन और पारिवारिक विश्राम के लिए अत्यंत शुभ।",
    remedyEn: "Support warm South balance with Kamdhenu Cow 1 kg or terracotta accents.",
    remedyHi: "दक्षिण के सौम्य संतुलन के लिए पीतल कामधेनु या टेराकोटा रंगों का उपयोग करें।",
    linkedProductId: "kamdhenu-cow-1kg",
  },
  {
    code: "IN8",
    nameEn: "Indra",
    nameHi: "इन्द्र",
    direction: "SW",
    element: "Earth",
    arcDeg: { startDeg: 202.5, endDeg: 225 },
    gridPos: { rowStart: 8, colStart: 2, rowSpan: 1, colSpan: 2 },
    goals: ["business", "industrial", "protection"],
    guideSummaryEn: "Inner SW anchor of authority, structural protection, and unshakeable professional footing.",
    guideSummaryHi: "आंतरिक नैऋत्य के प्रमुख जो अधिकार, व्यावसायिक स्थिरता और सुरक्षा का आधार देते हैं।",
    placementRuleEn: "Keep master decision seats and heavy structural walls anchored here.",
    placementRuleHi: "मुख्य निर्णय आसन, स्वामी शयनकक्ष और भारी संरचना को यहां स्थापित करें।",
    remedyEn: "Reinforce cut or hollow SW sectors with 45-Devta Panchdhatu Energy Rods.",
    remedyHi: "कमजोर या कटे नैऋत्य कोण को 45-देवता पंचधातु ऊर्जा रॉड से सुदृढ़ करें।",
    linkedProductId: "panchdhatu-vastu-rods",
  },
  {
    code: "IN9",
    nameEn: "Jaya",
    nameHi: "जय",
    direction: "SW",
    element: "Earth",
    arcDeg: { startDeg: 225, endDeg: 247.5 },
    gridPos: { rowStart: 7, colStart: 2, rowSpan: 1, colSpan: 2 },
    goals: ["career", "business", "protection"],
    guideSummaryEn: "Spirit of victory and skilled mastery empowering steady execution over difficulties.",
    guideSummaryHi: "कौशल, धैर्य और कठिनाइयों पर विजय दिलाने वाले आंतरिक नैऋत्य देव।",
    placementRuleEn: "Ideal for skill workspaces, awards display, and solid storage cabinetry.",
    placementRuleHi: "कौशल कार्य-स्थान, पुरस्कार प्रदर्शन और ठोस भंडारण अलमारी के लिए उत्तम।",
    remedyEn: "Ground SW floor zones with Brass Vastu Energy Strip or Panchdhatu Rods.",
    remedyHi: "पीतल वास्तु ऊर्जा पट्टी द्वारा SW ज़ोन के तत्व क्षरण को रोकें।",
    linkedProductId: "brass-vastu-strip",
  },
  {
    code: "IN10",
    nameEn: "Mitra",
    nameHi: "मित्र",
    direction: "W",
    element: "Space",
    arcDeg: { startDeg: 247.5, endDeg: 292.5 },
    gridPos: { rowStart: 4, colStart: 2, rowSpan: 3, colSpan: 2 },
    goals: ["wealth", "harmony", "business"],
    guideSummaryEn: "Inner West keeper of ethical contracts, profitable gains, and dependable business allies.",
    guideSummaryHi: "आंतरिक पश्चिम के देव जो न्यायसंगत अनुबंध, बचत लाभ और विश्वसनीय साझेदारी देते हैं।",
    placementRuleEn: "Well-suited for family dining, financial vaults, and long-term agreement reviews.",
    placementRuleHi: "भोजन कक्ष, वित्तीय अभिलेख और अनुबंध समीक्षा के लिए उत्तम स्थान।",
    remedyEn: "Protect West gains against leaks using Brass Vastu Energy Strip.",
    remedyHi: "पश्चिम लाभ क्षेत्र में रिसाव रोकने के लिए पीतल वास्तु ऊर्जा पट्टी लगाएं।",
    linkedProductId: "brass-vastu-strip",
  },
  {
    code: "IN11",
    nameEn: "Rudra",
    nameHi: "रुद्र",
    direction: "NW",
    element: "Space",
    arcDeg: { startDeg: 292.5, endDeg: 315 },
    gridPos: { rowStart: 2, colStart: 2, rowSpan: 2, colSpan: 1 },
    goals: ["peace", "business", "protection"],
    guideSummaryEn: "Inner NW catalyst clearing emotional stagnation and supporting smooth movement & logistics.",
    guideSummaryHi: "आंतरिक वायव्य शक्ति जो जड़ता दूर कर व्यापारिक गति और सहयोग प्रवाहित करती है।",
    placementRuleEn: "Keep guest rooms, shipping desks, and banking records tidy and bright.",
    placementRuleHi: "अतिथि कक्ष, माल प्रेषण और बैंकिंग कागजात को व्यवस्थित व उज्ज्वल रखें।",
    remedyEn: "Stabilize NW support & retention with Brass Owl Idol.",
    remedyHi: "वायव्य सहयोग व गतिशीलता हेतु पीतल उल्लू स्थापित करें।",
    linkedProductId: "brass-owl-idol",
  },
  {
    code: "IN12",
    nameEn: "Rajyakshama",
    nameHi: "राजयक्ष्मा",
    direction: "NW",
    element: "Space",
    arcDeg: { startDeg: 315, endDeg: 337.5 },
    gridPos: { rowStart: 2, colStart: 3, rowSpan: 2, colSpan: 1 },
    goals: ["health", "peace", "protection"],
    guideSummaryEn: "Safeguards physical stamina and nervous calm between NW and North transitions.",
    guideSummaryHi: "वायव्य और उत्तर के मध्य शारीरिक स्फूर्ति व मानसिक शांति की रक्षा करने वाले देव।",
    placementRuleEn: "Keep clutter-free and avoid red walls or cramped storage piles.",
    placementRuleHi: "यहां लाल रंग और भारी कबाड़ न रखें; स्वच्छ वायु प्रवाह बनाए रखें।",
    remedyEn: "Neutralize NW drainage conflicts cleanly with Aluminium Anti-Element Strip.",
    remedyHi: "वायव्य में ड्रेनेज या शौचालय दोष को एल्युमिनियम पट्टी से शांत करें।",
    linkedProductId: "aluminium-vastu-strip",
  },
];

function makeInnerDevta(seed: InnerDevtaSeed, idx: number): DevtaCell {
  const el = ELEMENT_LABELS[seed.element];
  return {
    ...seed,
    ring: "inner",
    valence: "core",
    angleIndex: idx,
    elementEn: el.en,
    elementHi: el.hi,
  };
}

const CENTER_BRAHMA: DevtaCell = {
  code: "C1",
  ring: "center",
  valence: "core",
  angleIndex: null,
  arcDeg: null,
  gridPos: { rowStart: 4, colStart: 4, rowSpan: 3, colSpan: 3 },
  nameEn: "Brahma",
  nameHi: "ब्रह्म (ब्रह्मस्थान)",
  direction: "C",
  element: "Space",
  elementEn: ELEMENT_LABELS.Space.en,
  elementHi: ELEMENT_LABELS.Space.hi,
  goals: ["harmony", "peace", "health", "wealth"],
  guideSummaryEn:
    "Sacred central Bindu (Brahmasthan) governing structural balance, breath, and coherence across all 44 surrounding Devtas.",
  guideSummaryHi:
    "घर और भूखंड का केंद्रीय ब्रह्मस्थान जो चारों ओर के 44 देवताओं के मध्य प्राण, संतुलन और समरसता बनाए रखता है।",
  placementRuleEn:
    "Keep the central 3×3 Brahmasthan open, airy, and uncluttered—avoid pillars, toilets, staircases, or heavy islands.",
  placementRuleHi:
    "केंद्रीय 3×3 ब्रह्मस्थान को खुला, हल्का और स्वच्छ रखें—यहां खंभे, शौचालय, सीढ़ी या भारी फर्नीचर से बचें।",
  remedyEn:
    "Harmonize center-to-perimeter flow cleanly with the Complete Home Sanctuary Bundle.",
  remedyHi:
    "केंद्र से बाहरी पदों तक संपूर्ण संतुलन हेतु संपूर्ण गृह वास्तु बंडल का उपयोग करें।",
  linkedProductId: "vastu-yantra-kit",
};

export const DEVTAS_45: DevtaCell[] = [
  CENTER_BRAHMA,
  ...INNER_SEEDS.map((seed, idx) => makeInnerDevta(seed, idx)),
  ...OUTER_SEEDS.map((seed) => makeOuterDevta(seed)),
];

export function getDevtaByCode(code: string): DevtaCell | null {
  return DEVTAS_45.find((d) => d.code === code) ?? null;
}

export function getDevtasForGoal(goal: DevtaGoal): DevtaCell[] {
  return DEVTAS_45.filter((d) => d.goals.includes(goal));
}

export function getDevtasForProduct(productId: string): DevtaCell[] {
  return DEVTAS_45.filter((d) => d.linkedProductId === productId);
}
