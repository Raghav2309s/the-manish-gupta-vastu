import { siteConfig } from "../config/site.ts";

export type ProductCategorySlug = "idols" | "yantras" | "strips-rods" | "remedies";

export type RemedyProductId =
  | "kuber-ji-brass-8in"
  | "brass-shree-yantra"
  | "kamdhenu-cow-1kg"
  | "brass-owl-idol"
  | "brass-vastu-strip"
  | "copper-vastu-strip"
  | "aluminium-vastu-strip"
  | "panchdhatu-vastu-rods"
  | "vastu-yantra-kit";

export const CATEGORY_LABELS: Record<ProductCategorySlug, { en: string; hi: string }> = {
  idols: { en: "Sacred Brass Idols", hi: "पीतल की मूर्तियां" },
  yantras: { en: "Energized Yantras", hi: "सिद्ध यंत्र" },
  "strips-rods": { en: "Strips & Energy Rods", hi: "पट्टियां और रॉड" },
  remedies: { en: "Non-Demolition Remedies", hi: "बिना तोड़फोड़ उपाय" },
};

export interface ProductInstallStep {
  title: string;
  detail: string;
}

export interface ProductComparisonRow {
  criterionEn: string;
  criterionHi: string;
  targetedEn: string;
  targetedHi: string;
  genericEn: string;
  genericHi: string;
}

export interface ProductFaq {
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

export interface RemedyProduct {
  id: RemedyProductId;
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
  dimensions: string;
  zoneBadgeEn: string;
  zoneBadgeHi: string;
  bundleEligible: boolean;
  featured: boolean;
  descriptionEn: string;
  descriptionHi: string;
  outcomeSubtitleEn: string;
  outcomeSubtitleHi: string;
  dispatchNoteEn: string;
  dispatchNoteHi: string;
  planetGuidanceEn: string;
  planetGuidanceHi: string;
  scripturalNoteEn: string;
  scripturalNoteHi: string;
  symptomsEn: string[];
  symptomsHi: string[];
  installStepsEn: ProductInstallStep[];
  installStepsHi: ProductInstallStep[];
  pairWithProductId: RemedyProductId;
  comparisonRows: ProductComparisonRow[];
  faqs: ProductFaq[];
}

type RemedyProductSeed = Omit<RemedyProduct, "categoryLabelEn" | "categoryLabelHi">;

function defineProduct(seed: RemedyProductSeed): RemedyProduct {
  const categoryLabels = CATEGORY_LABELS[seed.category];
  return {
    ...seed,
    categoryLabelEn: categoryLabels.en,
    categoryLabelHi: categoryLabels.hi,
  };
}

const PRACTITIONER_EN = siteConfig.practitionerName;
const PRACTITIONER_HI =
  siteConfig.practitionerName === "Manish Gupta" ? "मनीष गुप्ता" : siteConfig.practitionerName;
const CITY_EN = siteConfig.city;
const CITY_HI = siteConfig.city === "Jodhpur" ? "जोधपुर" : siteConfig.city;
const FREE_SHIP_THRESHOLD_LABEL = siteConfig.freeShippingThresholdInr.toLocaleString("en-IN");
const RESIDENTIAL_REVIEW_PRICE_INR = 2100;
const RESIDENTIAL_REVIEW_PRICE_LABEL = RESIDENTIAL_REVIEW_PRICE_INR.toLocaleString("en-IN");
const YANTRA_KIT_PRICE_INR = 4250;
const YANTRA_KIT_PRICE_LABEL = YANTRA_KIT_PRICE_INR.toLocaleString("en-IN");

interface ComparisonSpecInput {
  targetZoneEn: string;
  targetZoneHi: string;
  logicEn: string;
  logicHi: string;
  materialEn: string;
  materialHi: string;
}

function buildComparisonRows(spec: ComparisonSpecInput): ProductComparisonRow[] {
  return [
    {
      criterionEn: "Directional Targeting",
      criterionHi: "दिशा और पद सटीकता",
      targetedEn: spec.targetZoneEn,
      targetedHi: spec.targetZoneHi,
      genericEn: "One-size decorative placement without zone mapping",
      genericHi: "बिना दिशा-मैपिंग के सामान्य सजावटी स्थान",
    },
    {
      criterionEn: "Panch Tatva & Devta Logic",
      criterionHi: "पंच तत्व और देवता सिद्धांत",
      targetedEn: spec.logicEn,
      targetedHi: spec.logicHi,
      genericEn: "Unverified folk claims mixed with incompatible elements",
      genericHi: "असंगत तत्वों का मिश्रण और अपुष्ट मान्यताएं",
    },
    {
      criterionEn: "Metallurgy & Finish",
      criterionHi: "धातु शुद्धता और निर्माण",
      targetedEn: spec.materialEn,
      targetedHi: spec.materialHi,
      genericEn: "Hollow alloy, coated resin, or scrap-remelted casting",
      genericHi: "खोखला मिश्र धातु, रेज़िन या रीसायकल सामग्री",
    },
    {
      criterionEn: "Installation Protocol",
      criterionHi: "स्थापना और मुहूर्त विधि",
      targetedEn: "5-step bilingual guide with compass check & 21-day rhythm",
      targetedHi: "दिशा जांच और 21-दिवसीय दिनचर्या सहित 5-चरणीय हिंदी/अंग्रेज़ी विधि",
      genericEn: "No directional degree, height, or cleaning protocol included",
      genericHi: "दिशा डिग्री, ऊंचाई या शुद्धिकरण का कोई निर्देश नहीं",
    },
    {
      criterionEn: "Practitioner Alignment",
      criterionHi: "परामर्श और दीर्घकालिक स्थिरता",
      targetedEn: `Backed by ${PRACTITIONER_EN}'s non-demolition ${CITY_EN} practice`,
      targetedHi: `${PRACTITIONER_HI} (${CITY_HI}) की बिना तोड़फोड़ कार्यप्रणाली पर आधारित`,
      genericEn: "Generic retail item with zero post-purchase guidance",
      genericHi: "खरीद के बाद किसी भी विशेषज्ञ मार्गदर्शन का अभाव",
    },
  ];
}

interface InstallSpecInput {
  verifyEn: string;
  verifyHi: string;
  muhurtaEn: string;
  muhurtaHi: string;
  cleanEn: string;
  cleanHi: string;
  placeEn: string;
  placeHi: string;
  routineEn: string;
  routineHi: string;
}

function buildInstallSteps(spec: InstallSpecInput): {
  installStepsEn: ProductInstallStep[];
  installStepsHi: ProductInstallStep[];
} {
  return {
    installStepsEn: [
      { title: "1. Direction Verification", detail: spec.verifyEn },
      { title: "2. Auspicious Muhurta", detail: spec.muhurtaEn },
      { title: "3. Purification & Preparation", detail: spec.cleanEn },
      { title: "4. Exact Placement", detail: spec.placeEn },
      { title: "5. 21-Day Consistency Routine", detail: spec.routineEn },
    ],
    installStepsHi: [
      { title: "1. दिशा और डिग्री सत्यापन", detail: spec.verifyHi },
      { title: "2. शुभ मुहूर्त चयन", detail: spec.muhurtaHi },
      { title: "3. शुद्धिकरण और तैयारी", detail: spec.cleanHi },
      { title: "4. सटीक स्थापना स्थान", detail: spec.placeHi },
      { title: "5. 21-दिवसीय नियमित अभ्यास", detail: spec.routineHi },
    ],
  };
}

const DISPATCH_NOTE_EN = `Dispatched in 24–48 hrs from ${CITY_EN} · Zero-demolition guide enclosed`;
const DISPATCH_NOTE_HI = `${CITY_HI} से 24–48 घंटे में डिस्पैच · बिना तोड़फोड़ मार्गदर्शिका सहित`;

const PRODUCT_SEEDS: RemedyProductSeed[] = [
  {
    id: "kuber-ji-brass-8in",
    slug: "kuber-ji-brass-8in",
    nameEn: "Kuber Ji 8″ Brass",
    nameHi: "कुबेर जी (8 इंच शुद्ध पीतल)",
    category: "idols",
    mrpInr: 4600,
    priceInr: 3700,
    puritySpec: "100% Virgin Brass",
    weightLabel: "1,450 g",
    dimensions: "8.0 in (H) × 5.2 in (W) × 4.4 in (D)",
    zoneBadgeEn: "Place in North",
    zoneBadgeHi: "उत्तर दिशा में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "Hand-cast solid virgin brass Kubera murti designed for North (Money & Opportunity) activation in homes, offices, and billing desks.",
    descriptionHi:
      "घर, ऑफिस और कैश काउंटर की उत्तर दिशा को सक्रिय करने हेतु शुद्ध वर्जिन पीतल से निर्मित कुबेर जी।",
    outcomeSubtitleEn: "Calibrated for North (Bhallat · Soma · Bhudhar) opportunity & cashflow openings",
    outcomeSubtitleHi: "उत्तर दिशा (भल्लाट · सोम · भूधर) के अवसर और धन प्रवाह संतुलन के लिए निर्मित",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Aligned with Mercury (Budha) & North Water Tatva; supports client inquiries and steady liquidity.",
    planetGuidanceHi: "बुध ग्रह और उत्तर के जल तत्व से जुड़ा; नए अवसर, ग्राहक संपर्क और तरलता को सहारा देता है।",
    scripturalNoteEn: "Inspired by balanced Dharmic stewardship (Artha grounded in clarity rather than anxious hoarding).",
    scripturalNoteHi: "संतुलित अर्थ-व्यवस्था और स्पष्ट कर्म-योग के सिद्धांत पर आधारित — भय-मुक्त समृद्धि दृष्टिकोण।",
    symptomsEn: [
      "Qualified business leads stall before final invoice or payment closure",
      "North zone holds heavy red decor, clutter, or unused storage boxes",
      "Monthly cash inflows fluctuate sharply despite consistent work hours",
      "Career promotions or high-value client proposals take unusually long",
    ],
    symptomsHi: [
      "आने वाले कार्य अवसर या ग्राहक प्रस्ताव अंतिम भुगतान से पहले अटक जाते हैं",
      "घर या ऑफिस की उत्तर दिशा में लाल रंग, भारी सामान या अव्यवस्था है",
      "नियमित मेहनत के बावजूद मासिक आय प्रवाह में बार-बार उतार-चढ़ाव रहता है",
      "पदोन्नति या बड़े प्रोजेक्ट की स्वीकृति में अनावश्यक देरी हो रही है",
    ],
    ...buildInstallSteps({
      verifyEn: "Stand at property center with a compass and mark true North (348.75°–11.25°, Bhallat/Soma padas).",
      verifyHi: "घर या ऑफिस के केंद्र से कम्पास द्वारा सटीक उत्तर दिशा (348.75°–11.25°, भल्लाट/सोम पद) चिह्नित करें।",
      muhurtaEn: "Install on a Wednesday or Friday morning during Abhijit or Shubh Hora after sunrise.",
      muhurtaHi: "सूर्योदय के बाद बुधवार या शुक्रवार प्रातः शुभ चौघड़िया/होरा में स्थापित करें।",
      cleanEn: "Wipe gently with a clean dry cotton cloth and apply a light dot of sandalwood/turmeric paste on the base.",
      cleanHi: "सूखे साफ सूती कपड़े से पोंछकर आधार पर हल्का चंदन या हल्दी तिलक लगाएं।",
      placeEn: "Place at waist-to-eye level on a clean wooden, cream, or marble shelf facing North or into the room.",
      placeHi: "साफ लकड़ी, क्रीम या संगमरमर शेल्फ पर कमर से आंख के स्तर पर रखें (शौचालय दीवार से दूर)।",
      routineEn: "Keep the surrounding North shelf clutter-free and review receivables calmly every Wednesday morning for 21 days.",
      routineHi: "21 दिनों तक उत्तर शेल्फ को स्वच्छ रखें और हर बुधवार प्रातः अपने आर्थिक लक्ष्यों की समीक्षा करें।",
    }),
    pairWithProductId: "brass-shree-yantra",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Calibrated for North (N3–N6 · Bhallat & Soma padas)",
      targetZoneHi: "उत्तर दिशा (N3–N6 · भल्लाट एवं सोम पद) हेतु सटीक",
      logicEn: "Metal resonance supports Water Tatva without introducing Fire/Red clash",
      logicHi: "बिना अग्नि/लाल टकराव के जल तत्व को संतुलित करता है",
      materialEn: "1,450 g solid virgin brass hand-finished for crisp iconographic detail",
      materialHi: "1,450 ग्राम ठोस वर्जिन पीतल और स्पष्ट हस्तशिल्प विवरण",
    }),
    faqs: [
      {
        questionEn: "Which exact wall or shelf is best for Kuber Ji 8″ Brass?",
        questionHi: "8 इंच पीतल के कुबेर जी को किस दीवार या शेल्फ पर रखना सर्वोत्तम है?",
        answerEn: "Place on a clean North-zone shelf or credenza (ideally aligning with Bhallat N4 or Soma N5), away from bathrooms and shoe racks.",
        answerHi: "उत्तर दिशा की साफ शेल्फ या कैबिनेट (भल्लाट N4 या सोम N5 के अनुरूप) पर रखें; शौचालय व जूते-चप्पल से दूर रखें।",
      },
      {
        questionEn: "Can Kuber Ji be kept in an office cabin or shop billing desk?",
        questionHi: "क्या इसे ऑफिस केबिन या दुकान के कैश काउंटर पर रख सकते हैं?",
        answerEn: "Yes. Commercial studios, clinics, and billing counters in the North zone benefit cleanly from its compact 5.2 in footprint.",
        answerHi: "जी हां। ऑफिस, क्लिनिक और शोरूम के उत्तर ज़ोन में इसका कॉम्पैक्ट आधार आसानी से स्थापित हो जाता है।",
      },
      {
        questionEn: "Is a separate temple ritual needed before placing it?",
        questionHi: "क्या इसे रखने से पहले किसी जटिल कर्मकांड की आवश्यकता है?",
        answerEn: "No fear-based rituals are required. Follow our enclosed 5-step cleansing, Muhurta timing, and 21-day declutter discipline.",
        answerHi: "किसी जटिल या भय-आधारित अनुष्ठान की आवश्यकता नहीं है। साथ दी गई 5-चरणीय विधि का पालन पर्याप्त है।",
      },
      {
        questionEn: "How do I clean virgin brass without dulling its natural warmth?",
        questionHi: "शुद्ध पीतल की चमक को बिना नुकसान कैसे साफ करें?",
        answerEn: "Dust weekly with a soft dry microfiber cloth; use mild tamarind or pitambari polish once every few months if desired.",
        answerHi: "साप्ताहिक सूखे मुलायम कपड़े से पोंछें; आवश्यकता होने पर कुछ महीनों में हल्की पीताम्बरी का उपयोग करें।",
      },
    ],
  },
  {
    id: "brass-shree-yantra",
    slug: "brass-shree-yantra",
    nameEn: "Brass Shree Yantra",
    nameHi: "पीतल श्री यंत्र (मेरू पृष्ठ)",
    category: "yantras",
    mrpInr: 3400,
    priceInr: 2750,
    puritySpec: "Solid Panchdhatu & Virgin Brass",
    weightLabel: "620 g",
    dimensions: "3.5 in × 3.5 in × 2.1 in (Meru Elevation)",
    zoneBadgeEn: "Place in North-East",
    zoneBadgeHi: "ईशान कोण में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "Precision geometric Meru-elevation Shree Yantra crafted for Ishanya (NE) clarity, Mandir alignment, and balanced prosperity.",
    descriptionHi:
      "ईशान कोण (उत्तर-पूर्व) व पूजा स्थल की सकारात्मक ऊर्जा के लिए सटीक ज्यामितीय श्री यंत्र।",
    outcomeSubtitleEn: "Sacred 9-triangle Meru geometry for Ishanya (NE) mental clarity & spiritual anchor",
    outcomeSubtitleHi: "ईशान कोण (NE) में मानसिक स्पष्टता, ध्यान और संतुलित समृद्धि के लिए मेरू श्री यंत्र",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Harmonizes Jupiter (Brihaspati) wisdom and Venus (Shukra) abundance in the NE Water zone.",
    planetGuidanceHi: "ईशान के जल क्षेत्र में बृहस्पति की बुद्धि और शुक्र की समृद्धि का सुंदर समन्वय बनाता है।",
    scripturalNoteEn: "Reflects centered awareness from the Bindu outward—aligning intent before action.",
    scripturalNoteHi: "बिंदु से बाहर की ओर विस्तृत पवित्र ज्यामिति जो कर्म से पूर्व स्पष्ट संकल्प सिखाती है।",
    symptomsEn: [
      "Mental fog, indecisiveness, or morning fatigue despite adequate sleep",
      "Home Mandir feels cluttered, cramped, or lacks quiet visual focus",
      "North-East zone suffers from structural cut or mismatched heavy storage",
      "Family priorities feel scattered across too many unfinished decisions",
    ],
    symptomsHi: [
      "पर्याप्त नींद के बाद भी निर्णय लेने में असमंजस या मानसिक भारीपन",
      "पूजा स्थल अव्यवस्थित लगता है या ध्यान में एकाग्रता नहीं बन पाती",
      "ईशान कोण में कट, भारी सामान या तत्व असंतुलन महसूस होता है",
      "परिवार और कार्य के महत्वपूर्ण निर्णय समय पर पूरे नहीं हो पाते",
    ],
    ...buildInstallSteps({
      verifyEn: "Locate true North-East (22.5°–67.5°, Aditi/Diti/Aapaha padas) or your clean Mandir altar.",
      verifyHi: "कम्पास द्वारा उत्तर-पूर्व (22.5°–67.5°, ईशान/आपः पद) या स्वच्छ पूजा स्थान चिह्नित करें।",
      muhurtaEn: "Establish on a Friday or Thursday morning during Shukla Paksha after bathing.",
      muhurtaHi: "शुक्ल पक्ष के गुरुवार या शुक्रवार प्रातः स्नान उपरांत स्थापित करें।",
      cleanEn: "Rinse briefly with clean water + a drop of rose water and pat completely dry with clean cotton.",
      cleanHi: "स्वच्छ जल और गुलाब जल से हल्का अभिषेक कर सूखे साफ कपड़े से पूरी तरह पोंछ लें।",
      placeEn: "Seat on a small yellow or cream silk cloth in NE facing East or North, keeping the apex upright.",
      placeHi: "क्रीम या पीले रेशमी वस्त्र पर ईशान कोण में पूर्व या उत्तर मुख रखते हुए सीधा स्थापित करें।",
      routineEn: "Spend 2 quiet minutes each morning at the altar without digital clutter nearby for 21 consecutive days.",
      routineHi: "21 दिनों तक प्रतिदिन प्रातः 2 मिनट शांत मन से इस स्थान के पास बैठें और ईशान कोण स्वच्छ रखें।",
    }),
    pairWithProductId: "kuber-ji-brass-8in",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Tuned for North-East (Ishanya) & Aapaha / Apavatsa inner padas",
      targetZoneHi: "ईशान कोण (NE) तथा आपः / आपवत्स आंतरिक पद हेतु अनुकूल",
      logicEn: "3D Meru pyramid geometry honors crisp Bindu symmetry",
      logicHi: "सटीक 3D मेरू त्रिकोण ज्यामिति जो बिंदु संतुलन बनाए रखती है",
      materialEn: "620 g dense virgin brass & panchdhatu core with crisp petal lines",
      materialHi: "620 ग्राम ठोस वर्जिन पीतल व पंचधातु से निर्मित स्पष्ट पंखुड़ियां",
    }),
    faqs: [
      {
        questionEn: "Why choose a 3D Meru Shree Yantra instead of a flat sticker or thin plate?",
        questionHi: "सपाट प्लेट या स्टिकर की जगह 3D मेरू श्री यंत्र क्यों बेहतर है?",
        answerEn: "The elevated Meru profile concentrates directional geometry cleanly on a stable 620 g brass base without peeling or warping.",
        answerHi: "उभरा हुआ मेरू आकार और 620 ग्राम ठोस पीतल आधार ज्यामितीय सटीकता को दीर्घकाल तक सुरक्षित रखता है।",
      },
      {
        questionEn: "Can it sit in North-East if our Mandir is elsewhere?",
        questionHi: "यदि हमारा पूजा घर ईशान कोण में नहीं है तो इसे कहां रखें?",
        answerEn: "You can place it either in your existing clean Mandir or on an elevated NE study/meditation console.",
        answerHi: "आप इसे पूजा स्थान में या ईशान कोण की स्वच्छ स्टडी/मेडिटेशन शेल्फ पर रख सकते हैं।",
      },
      {
        questionEn: "Does it require daily elaborate puja?",
        questionHi: "क्या इसके लिए प्रतिदिन लंबी पूजा करना जरूरी है?",
        answerEn: "No. Cleanliness, gentle dusting, and calm morning awareness are sufficient.",
        answerHi: "नहीं। स्वच्छता, नियमित धूल सफाई और शांत प्रातःकालीन उपस्थिति पर्याप्त है।",
      },
    ],
  },
  {
    id: "kamdhenu-cow-1kg",
    slug: "kamdhenu-cow-1kg",
    nameEn: "Kamdhenu Cow 1 kg",
    nameHi: "कामधेनु गाय बछड़ा (1 किग्रा)",
    category: "idols",
    mrpInr: 2300,
    priceInr: 1850,
    puritySpec: "100% Virgin Brass",
    weightLabel: "1,000 g",
    dimensions: "5.8 in (L) × 3.2 in (W) × 4.6 in (H)",
    zoneBadgeEn: "Place in East / SE",
    zoneBadgeHi: "पूर्व / आग्नेय में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "1 kg solid brass Kamdhenu with calf anchoring nourishment, South-East cashflow warmth, and peaceful domestic harmony.",
    descriptionHi:
      "1 किग्रा शुद्ध पीतल की कामधेनु गाय जो आग्नेय और पूर्व दिशा में समृद्धि व शांति लाती है।",
    outcomeSubtitleEn: "Nurtures East–South-East (Aryama · Savita · Pusha) warmth, connection & steady liquidity",
    outcomeSubtitleHi: "पूर्व–आग्नेय (अर्यमा · सविता · पूषा) में सौहार्द, पोषण और नकदी प्रवाह को सशक्त करता है",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Harmonizes Sun (Surya) vitality in East and Venus (Shukra) warmth in South-East.",
    planetGuidanceHi: "पूर्व में सूर्य की ऊर्जा और आग्नेय में शुक्र की सौम्य समृद्धि को संतुलित करता है।",
    scripturalNoteEn: "Embodies Dharmic nourishment and social goodwill—prosperity shared across the household.",
    scripturalNoteHi: "परिवार में पोषण, कृतज्ञता और सामाजिक सद्भाव का प्रतीक — साझा सुख और स्थिरता।",
    symptomsEn: [
      "Frequent household friction or rushed atmosphere around meals and family time",
      "East or South-East corner feels cold, overly dark, or cluttered with blue/black items",
      "Working capital gets tied up in recurring minor repairs or delayed client recovery",
      "Professional network relationships lack warmth and long-term referrals",
    ],
    symptomsHi: [
      "घर में संवाद की कमी या भोजन और पारिवारिक समय में तनाव महसूस होना",
      "पूर्व या आग्नेय कोण में अधिक नीला/काला रंग या अंधेरा होना",
      "व्यापार की कार्यशील पूंजी छोटे खर्चों या रुकी वसूली में फंसी रहती है",
      "व्यावसायिक संपर्क और रेफरल में स्थिरता नहीं बन पा रही है",
    ],
    ...buildInstallSteps({
      verifyEn: "Verify the East (67.5°–112.5°) or South-East (112.5°–157.5°) living/dining wall with a compass.",
      verifyHi: "कम्पास द्वारा पूर्व (67.5°–112.5°) या आग्नेय (112.5°–157.5°) दिशा की साफ दीवार या शेल्फ चिह्नित करें।",
      muhurtaEn: "Place on a Monday, Thursday, or Friday morning while the home is calm and well-lit.",
      muhurtaHi: "सोमवार, गुरुवार या शुक्रवार प्रातः प्रकाशमान और शांत वातावरण में स्थापित करें।",
      cleanEn: "Wipe with a clean dry cloth and place on an uncluttered alabaster, teak, or brass coaster.",
      cleanHi: "सूखे साफ कपड़े से पोंछकर लकड़ी, क्रीम पत्थर या पीतल की साफ प्लेट पर रखें।",
      placeEn: "Set Kamdhenu & calf facing inward toward the living room or dining area (avoid stove grease).",
      placeHi: "कामधेनु और बछड़े का मुख कमरे के भीतर की ओर रखें (सीधे चूल्हे के धुएं से थोड़ा दूर रखें)।",
      routineEn: "Allow natural morning sunlight or warm lamp light near the zone for 21 mornings.",
      routineHi: "21 दिनों तक प्रातः इस दिशा में प्राकृतिक प्रकाश या सौम्य रोशनी बनाए रखें।",
    }),
    pairWithProductId: "copper-vastu-strip",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Ideal for East (Aryama) & South-East (Savita · Pusha)",
      targetZoneHi: "पूर्व (अर्यमा) व आग्नेय (सविता · पूषा) हेतु विशेष उपयोगी",
      logicEn: "Grounds excess Water/darkness conflict in E/SE without fiery agitation",
      logicHi: "पूर्व/आग्नेय में अवांछित जल/अंधकार असंतुलन को सौम्यता से शांत करता है",
      materialEn: "Full 1,000 g solid virgin brass casting with balanced base stability",
      materialHi: "पूर्ण 1,000 ग्राम ठोस वर्जिन पीतल और संतुलित आधार",
    }),
    faqs: [
      {
        questionEn: "Is 1 kg solid brass Kamdhenu suitable for East or South-East?",
        questionHi: "1 किग्रा पीतल कामधेनु को पूर्व में रखें या आग्नेय कोण में?",
        answerEn: "Both work well: East (Aryama) boosts family harmony and social goodwill, while SE (Savita/Pusha) supports steady household cashflow.",
        answerHi: "दोनों दिशाएं उत्तम हैं: पूर्व (अर्यमा) पारिवारिक सद्भाव बढ़ाता है और आग्नेय (सविता/पूषा) नकदी प्रवाह में सहायता करता है।",
      },
      {
        questionEn: "Can it be placed in the kitchen if that is our South-East?",
        questionHi: "यदि हमारा रसोई घर आग्नेय में है तो क्या इसे वहां रख सकते हैं?",
        answerEn: "If kept in an SE kitchen, place it on a clean upper shelf away from direct steam, oil splatters, or sink water.",
        answerHi: "यदि रसोई आग्नेय में है, तो इसे सिंक और चूल्हे की भाप से दूर एक साफ ऊंची शेल्फ पर रखें।",
      },
      {
        questionEn: "Which way should Kamdhenu face?",
        questionHi: "कामधेनु गाय का मुख किस दिशा में होना चाहिए?",
        answerEn: "Face the idol gently inward toward the room center or North/East so nourishment energy stays anchored inside the home.",
        answerHi: "मूर्ति का मुख घर के भीतर या उत्तर/पूर्व की ओर रखें ताकि सकारात्मक ऊर्जा घर में संचित रहे।",
      },
    ],
  },
  {
    id: "brass-owl-idol",
    slug: "brass-owl-idol",
    nameEn: "Brass Owl Idol",
    nameHi: "पीतल उल्लू (वायव्य रक्षक)",
    category: "idols",
    mrpInr: 1350,
    priceInr: 1050,
    puritySpec: "100% Virgin Brass",
    weightLabel: "420 g",
    dimensions: "3.4 in (H) × 2.5 in (W) × 2.4 in (D)",
    zoneBadgeEn: "Place in North-West",
    zoneBadgeHi: "उत्तर-पश्चिम में रखें",
    bundleEligible: true,
    featured: true,
    descriptionEn:
      "Compact virgin brass Owl idol for North-West support stabilization, banking liquidity, and commercial client retention.",
    descriptionHi:
      "उत्तर-पश्चिम दिशा में सहयोग, बैंकिंग और व्यावसायिक गतिशीलता के लिए पीतल उल्लू।",
    outcomeSubtitleEn: "Activates NW & West Space Tatva (Rudra · Sugreev · Pushpdant) for support & banking flow",
    outcomeSubtitleHi: "वायव्य एवं पश्चिम (रुद्र · सुग्रीव · पुष्पदंत) में सहयोग, बैंकिंग और ग्राहक जुड़ाव बढ़ाता है",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Supports Moon (Chandra) movement in NW and Saturn (Shani) disciplined gains in West.",
    planetGuidanceHi: "वायव्य में चंद्र की गतिशीलता और पश्चिम में शनि के अनुशासित लाभ को बल देता है।",
    scripturalNoteEn: "Signifies watchful discernment—staying alert to right partnerships and timely action.",
    scripturalNoteHi: "सजग विवेक और दूरदर्शिता का प्रतीक — सही सहयोगियों की पहचान और समयबद्ध निर्णय।",
    symptomsEn: [
      "Bank loans, vendor approvals, or government clearances face repeated slowdowns",
      "Reliable team members or key clients leave unexpectedly without clear cause",
      "Finished inventory sits unsold in warehouse or showroom despite demand",
      "North-West room feels restless, overly bright green, or ungrounded",
    ],
    symptomsHi: [
      "बैंक ऋण, वेंडर स्वीकृति या कागजी कार्यों में बार-बार अनावश्यक विलंब",
      "अच्छे कर्मचारी या पुराने ग्राहक बिना स्पष्ट कारण के दूर हो रहे हैं",
      "तैयार माल की बिक्री या निकासी उम्मीद से अधिक धीमी चल रही है",
      "वायव्य (उत्तर-पश्चिम) कक्ष में अस्थिरता या अनुचित हरा/लाल रंग अधिक है",
    ],
    ...buildInstallSteps({
      verifyEn: "Use a compass to identify North-West (292.5°–337.5°) or West (247.5°–292.5°, Sugreev/Pushpdant).",
      verifyHi: "कम्पास द्वारा उत्तर-पश्चिम (292.5°–337.5°) या पश्चिम (247.5°–292.5°) क्षेत्र की पुष्टि करें।",
      muhurtaEn: "Place on a Monday evening or Friday morning in a clean, organized workspace or study.",
      muhurtaHi: "सोमवार संध्या या शुक्रवार प्रातः स्वच्छ कार्य-डेस्क या कैबिनेट में स्थापित करें।",
      cleanEn: "Dust with dry cotton cloth; keep free of paper piles or tangled charging cables.",
      cleanHi: "सूखे कपड़े से साफ करें और आसपास कागजों के ढेर या उलझे तार न रखें।",
      placeEn: "Set at desk or shelf height facing slightly toward the room entrance or your work chair.",
      placeHi: "डेस्क या शेल्फ पर रखें जिसका मुख कक्ष के प्रवेश या कार्य-स्थान की ओर रहे।",
      routineEn: "Follow up calmly on pending client/bank communications every Monday morning for 21 days.",
      routineHi: "21 दिनों तक हर सोमवार प्रातः लंबित बैंकिंग या क्लाइंट फॉलो-अप व्यवस्थित रूप से करें।",
    }),
    pairWithProductId: "kuber-ji-brass-8in",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Calibrated for North-West (Vayavya) & West Gains (W3–W4)",
      targetZoneHi: "वायव्य कोण (NW) एवं पश्चिम लाभ पद (W3–W4) हेतु निर्मित",
      logicEn: "Heavy metallic Space Tatva anchor counters Air/green instability",
      logicHi: "धातु आधारित आकाश तत्व संतुलन से वायव्य की चंचलता को थामता है",
      materialEn: "420 g compact solid brass built for desks, safes & reception ledges",
      materialHi: "420 ग्राम कॉम्पैक्ट ठोस पीतल — डेस्क व रिसेप्शन के लिए उपयुक्त",
    }),
    faqs: [
      {
        questionEn: "Can Brass Owl Idol be placed at home as well as in an office?",
        questionHi: "क्या पीतल के उल्लू को घर और ऑफिस दोनों में रख सकते हैं?",
        answerEn: "Yes. In homes it supports banking harmony and guest/support relations in NW; in offices it aids client retention and dispatch movement.",
        answerHi: "जी हां। घर में यह वायव्य सहयोग और बैंकिंग को तथा ऑफिस में ग्राहक जुड़ाव और माल गतिशीलता को सहारा देता है।",
      },
      {
        questionEn: "What if our North-West has a toilet?",
        questionHi: "यदि हमारे उत्तर-पश्चिम में शौचालय है तो क्या करें?",
        answerEn: "Keep the Brass Owl on a dry NW shelf outside the bathroom, and seal the toilet perimeter using Aluminium/Brass strips.",
        answerHi: "उल्लू को बाथरूम के बाहर सूखे वायव्य स्थान पर रखें और शौचालय सीमा पर वास्तु पट्टी का उपयोग करें।",
      },
      {
        questionEn: "Should it face outside a window?",
        questionHi: "क्या इसका मुख खिड़की के बाहर की ओर रखना चाहिए?",
        answerEn: "Prefer placing it facing inward toward your workspace or room center so support and opportunities consolidate indoors.",
        answerHi: "इसका मुख अंदर कमरे या कार्य-डेस्क की ओर रखें ताकि सहयोग और अवसर घर में स्थिर रहें।",
      },
    ],
  },
  {
    id: "brass-vastu-strip",
    slug: "brass-vastu-strip",
    nameEn: "Brass Vastu Energy Strip",
    nameHi: "पीतल वास्तु ऊर्जा पट्टी",
    category: "strips-rods",
    mrpInr: 1800,
    priceInr: 1450,
    puritySpec: "Pure Virgin Brass (4mm)",
    weightLabel: "650 g",
    dimensions: "24 ft coil / segments · 12 mm width × 4 mm gauge",
    zoneBadgeEn: "Place in SW / WC Rim",
    zoneBadgeHi: "शौचालय / SW सीमा में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Non-demolition floor/grout Brass barrier strip used to block Earth/Water zone leakage around misplaced bathrooms.",
    descriptionHi:
      "बिना किसी तोड़फोड़ के शौचालय या तत्व दोष को सील करने वाली शुद्ध पीतल की वास्तु पट्टी।",
    outcomeSubtitleEn: "Zero-demolition Earth-zone sealing around SSW / SW / West toilets & entrance thresholds",
    outcomeSubtitleHi: "बिना तोड़फोड़ SSW / नैऋत्य / पश्चिम शौचालय और द्वार सीमा को सील करने का प्रभावी उपाय",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Stabilizes Rahu/Earth imbalance in South-West (Pitra · Bhringraj) and Saturn boundaries in West.",
    planetGuidanceHi: "नैऋत्य (पितृ · भृंगराज) में राहु/पृथ्वी असंतुलन और पश्चिम सीमा को स्थिर करता है।",
    scripturalNoteEn: "Honors non-invasive Vastu correction—sealing energy leakage cleanly before rebuilding.",
    scripturalNoteHi: "बिना अनावश्यक तोड़फोड़ के स्थान ऊर्जा की मर्यादा सुरक्षित रखने का व्यावहारिक वास्तु उपाय।",
    symptomsEn: [
      "A toilet or septic line sits in South-West, South, or West Gains zone",
      "Long-term savings drain out quickly on recurring family or property issues",
      "Entrance falls in a caution pada like Pitra (W1) or Yama (S5)",
      "Tenants or owners feel heavy insecurity despite high investment in interiors",
    ],
    symptomsHi: [
      "नैऋत्य (SW), दक्षिण या पश्चिम लाभ क्षेत्र में शौचालय या ड्रेनेज स्थित है",
      "बचत बार-बार पारिवारिक या संपत्ति मरम्मत खर्चों में निकल जाती है",
      "मुख्य द्वार पितृ (W1) या यम (S5) जैसे सावधान पद में पड़ता है",
      "अच्छे इंटीरियर के बावजूद घर या व्यापार में स्थायित्व की कमी लगती है",
    ],
    ...buildInstallSteps({
      verifyEn: "Measure the exact outer footprint of the WC/bathroom door or SW/S/W threshold from the home center.",
      verifyHi: "घर के केंद्र से दिशा मापकर शौचालय, बाथरूम दरवाजे या दहलीज की बाहरी सीमा चिह्नित करें।",
      muhurtaEn: "Lay on a Saturday or Thursday morning after dry-mopping the tile joints.",
      muhurtaHi: "शनिवार या गुरुवार प्रातः टाइल्स की दरारों को सूखा और साफ करने के बाद लगाएं।",
      cleanEn: "Clean the floor grout line with dry cloth and spirit/vinegar so epoxy or silicone bonds flush.",
      cleanHi: "फर्श के जॉइंट को साफ व सूखा करें ताकि एपोक्सी या सिलिकॉन से पट्टी समतल चिपक सके।",
      placeEn: "Press flush into a 4 mm grout groove (or fix cleanly along threshold) forming an unbroken perimeter border.",
      placeHi: "4 मिमी टाइल जॉइंट में समतल बैठाएं (या दहलीज पर लगाएं) जिससे निरंतर सील बन जाए।",
      routineEn: "Ensure the strip line stays intact and check dry sealing after bathroom washes for the first 21 days.",
      routineHi: "शुरुआती 21 दिनों तक जांचें कि पट्टी पूरी तरह सील और सूखी अवस्था में स्थिर है।",
    }),
    pairWithProductId: "aluminium-vastu-strip",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Engineered for SW, SSW, South, and West WC/threshold sealing",
      targetZoneHi: "नैऋत्य, SSW, दक्षिण व पश्चिम शौचालय/दहलीज सीलिंग हेतु विशेष",
      logicEn: "Pure Earth-aligned brass impedance checks downward drainage pull",
      logicHi: "शुद्ध पीतल की पृथ्वी-संतुलक अवरोध क्षमता ऊर्जा क्षरण रोकती है",
      materialEn: "4 mm heavy gauge 100% virgin brass (won't snap or corrode in grout)",
      materialHi: "4 मिमी मोटी शुद्ध वर्जिन पीतल पट्टी — नमी में जंग या टूट-फूट से सुरक्षित",
    }),
    faqs: [
      {
        questionEn: "Do I have to break bathroom floor tiles to install the Brass strip?",
        questionHi: "क्या पीतल की वास्तु पट्टी लगाने के लिए टाइल्स तोड़नी पड़ेंगी?",
        answerEn: "Usually no demolition is needed. A tile-grout blade opens just the thin 4 mm cement line between tiles, or you can apply it along the door threshold.",
        answerHi: "नहीं, टाइल्स तोड़ने की आवश्यकता नहीं। केवल टाइलों के बीच की 4 मिमी सीमेंट लाइन में या दरवाजे की दहलीज पर लगाया जाता है।",
      },
      {
        questionEn: "When should I pick Brass strip vs Aluminium or Copper strip?",
        questionHi: "पीतल, एल्युमिनियम और तांबे की पट्टी में से सही चयन कैसे करें?",
        answerEn: "Use Brass for South-West / South / West defects, Aluminium for North / NNE / NE Water toilets, and Copper for East / South-East Fire or entrance zones.",
        answerHi: "SW/दक्षिण/पश्चिम के लिए पीतल, उत्तर/ईशान शौचालय के लिए एल्युमिनियम और पूर्व/आग्नेय व द्वार के लिए तांबे की पट्टी चुनें।",
      },
      {
        questionEn: "Is 650 g enough for one standard apartment bathroom?",
        questionHi: "क्या 650 ग्राम एक सामान्य फ्लैट के बाथरूम के लिए पर्याप्त है?",
        answerEn: "Yes, 24 linear feet covers a standard 3-sided WC enclosure or multiple apartment door thresholds cleanly.",
        answerHi: "जी हां, 24 फीट लंबाई एक सामान्य WC घेरे या कई दरवाजों की दहलीज को आसानी से कवर कर लेती है।",
      },
    ],
  },
  {
    id: "copper-vastu-strip",
    slug: "copper-vastu-strip",
    nameEn: "Copper Vastu Balancing Strip",
    nameHi: "तांबा वास्तु संतुलन पट्टी",
    category: "strips-rods",
    mrpInr: 1650,
    priceInr: 1350,
    puritySpec: "99.9% Electrolytic Copper",
    weightLabel: "580 g",
    dimensions: "24 ft coil / segments · 12 mm width × 3.5 mm gauge",
    zoneBadgeEn: "Place in South-East / East",
    zoneBadgeHi: "आग्नेय / पूर्व में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Pure electrolytic copper strips for main entrance thresholds, South-East kitchen burners, and industrial power-panel balancing.",
    descriptionHi:
      "मुख्य द्वार की दहलीज, आग्नेय रसोई और फैक्ट्री पावर पैनल के संतुलन हेतु शुद्ध तांबे की पट्टी।",
    outcomeSubtitleEn: "Balances East–South-East (Agni · Anil · Bhrisha · Surya) energy thresholds without civil rework",
    outcomeSubtitleHi: "बिना सिविल बदलाव के पूर्व–आग्नेय (अग्नि · अनिल · भृश · सूर्य) व मुख्य द्वार का ऊर्जा संतुलन",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Harmonizes Mars (Mangal) & Sun (Surya) energy along East/SE doors and Fire machinery.",
    planetGuidanceHi: "पूर्व/आग्नेय द्वार और विद्युत पैनल में मंगल एवं सूर्य की ऊर्जा को संतुलित करता है।",
    scripturalNoteEn: "Channels Agni into steady creative execution rather than scattered friction.",
    scripturalNoteHi: "अग्नि तत्व को क्रोध या अवरोध के बजाय सृजनात्मक कार्य-शक्ति में रूपांतरित करता है।",
    symptomsEn: [
      "Main entrance sits in a caution SE/East/South pada (Aakash E8, Anil S1, or Yama S5)",
      "Frequent electrical trips, boiler downtime, or SE kitchen Water/Black clash",
      "Payment recoveries or working capital get stuck despite strong sales orders",
      "Homeowners experience afternoon restlessness or sudden irritability in SE rooms",
    ],
    symptomsHi: [
      "मुख्य द्वार पूर्व/आग्नेय/दक्षिण के सावधान पद (आकाश E8, अनिल S1 या यम S5) में है",
      "फैक्ट्री पैनल, बॉयलर या आग्नेय रसोई में बार-बार तकनीकी या जल-तत्व टकराव",
      "अच्छे ऑर्डर मिलने के बाद भी कार्यशील पूंजी या भुगतान अटक जाते हैं",
      "दक्षिण-पूर्व कक्ष में रहने वालों में अनावश्यक चिड़चिड़ापन या ऊर्जा थकान",
    ],
    ...buildInstallSteps({
      verifyEn: "Identify the exact SE kitchen counter edge, SE toilet perimeter, or caution entrance threshold.",
      verifyHi: "कम्पास द्वारा आग्नेय रसोई सीमा, आग्नेय शौचालय या सावधान प्रवेश द्वार की दहलीज चिह्नित करें।",
      muhurtaEn: "Install on a Tuesday or Sunday morning before midday in a dry, well-ventilated space.",
      muhurtaHi: "मंगलवार या रविवार प्रातः सूखे और हवादार स्थान में स्थापित करें।",
      cleanEn: "Degrease tile or marble threshold completely so adhesive seals tight without gaps.",
      cleanHi: "दहलीज या टाइल जॉइंट से तेल व धूल पूरी तरह साफ करें ताकि पकड़ मजबूत रहे।",
      placeEn: "Embed flush into the door threshold or kitchen/WC boundary line in one continuous copper arc.",
      placeHi: "दहलीज या सीमा रेखा के भीतर तांबे की पट्टी को बिना बीच में टूटे समतल स्थापित करें।",
      routineEn: "Keep the threshold bright and free of heavy shoes for the first 21 mornings.",
      routineHi: "21 दिनों तक इस दहलीज को स्वच्छ रखें और वहां भारी सामान या जूते एकत्रित न होने दें।",
    }),
    pairWithProductId: "kamdhenu-cow-1kg",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Optimized for East (E5–E8), South-East (Anil) & Caution Doors",
      targetZoneHi: "पूर्व (E5–E8), आग्नेय (अनिल) एवं द्वार-दोष हेतु अनुकूलित",
      logicEn: "99.9% copper conductivity stabilizes Fire/Air transition cleanly",
      logicHi: "99.9% तांबे की चालकता अग्नि और वायु तत्व के संगम को संतुलित करती है",
      materialEn: "580 g electrolytic pure copper (never copper-plated iron)",
      materialHi: "580 ग्राम शुद्ध इलेक्ट्रोलाइटिक तांबा (तांबे की परत चढ़ा लोहा नहीं)",
    }),
    faqs: [
      {
        questionEn: "Can I use Copper strips at my flat's main entrance door?",
        questionHi: "क्या तांबे की वास्तु पट्टी फ्लैट के मुख्य द्वार की दहलीज पर लगा सकते हैं?",
        answerEn: "Yes. Placing a flush copper strip across an East/SE/South caution-pada threshold cleanly corrects entrance polarity without altering the doorframe.",
        answerHi: "जी हां। मुख्य द्वार की फ्रेम बदले बिना दहलीज पर तांबे की पट्टी लगाने से प्रवेश द्वार का तत्व दोष संतुलित होता है।",
      },
      {
        questionEn: "Does pure copper tarnish over time, and does that affect Vastu potency?",
        questionHi: "क्या समय के साथ तांबे का रंग हल्का पड़ने से इसका प्रभाव कम होता है?",
        answerEn: "Natural copper oxidation on the top edge is harmless; the internal solid 99.9% copper mass remains fully effective.",
        answerHi: "सतह पर हल्की ऑक्सीकरण परत आना स्वाभाविक है; अंदर की ठोस तांबा धातु पूरी तरह प्रभावी रहती है।",
      },
      {
        questionEn: "Is it safe for factory electrical-room floors?",
        questionHi: "क्या यह फैक्ट्री के इलेक्ट्रिकल पैनल या पावर रूम के फर्श के लिए सुरक्षित है?",
        answerEn: "Install embedded in non-conductive tile grout/stone away from live wire terminals, following standard plant safety clearance.",
        answerHi: "इसे खुले बिजली तारों से सुरक्षित दूरी पर पत्थर या टाइल की ग्रूटिंग में ही लगाया जाता है।",
      },
    ],
  },
  {
    id: "aluminium-vastu-strip",
    slug: "aluminium-vastu-strip",
    nameEn: "Aluminium Anti-Element Strip",
    nameHi: "एल्युमिनियम तत्व पट्टी",
    category: "strips-rods",
    mrpInr: 1200,
    priceInr: 950,
    puritySpec: "Anodized Pure Aluminium",
    weightLabel: "410 g",
    dimensions: "24 ft coil / segments · 12 mm width × 4 mm gauge",
    zoneBadgeEn: "Place in North / NE WC",
    zoneBadgeHi: "उत्तर / ईशान WC में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Specialized Water-element cut neutralizer placed seamlessly along tiles around toilets located in North, NNE, or North-East.",
    descriptionHi:
      "उत्तर या ईशान कोण के शौचालय दोष को बिना तोड़फोड़ शांत करने वाली विशेष एल्युमिनियम पट्टी।",
    outcomeSubtitleEn: "Neutralizes North / NNE / NE / NW Water-Space drainage conflicts cleanly",
    outcomeSubtitleHi: "उत्तर, NNE, ईशान और वायव्य में जल-आकाश तत्व के ड्रेनेज दोष का बिना तोड़फोड़ निवारण",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Protects Mercury (North) and Jupiter (NE) zones from drainage depletion.",
    planetGuidanceHi: "उत्तर (बुध) और ईशान (बृहस्पति) क्षेत्रों को शौचालय या जल क्षरण से सुरक्षित रखता है।",
    scripturalNoteEn: "Preserves purity of Ishanya and North flow through practical non-invasive containment.",
    scripturalNoteHi: "बिना घर की संरचना बदले उत्तर और ईशान की पवित्र ऊर्जा धारा को संरक्षित रखता है।",
    symptomsEn: [
      "Toilet or WC seat falls in North, NNE, North-East, or North-West (Roga / Shosha)",
      "Sudden inexplicable medical bills or recurring immunity dips in family members",
      "Missed career openings despite strong preparation and interviews",
      "Persistent confusion or anxiety near NE study or meditation rooms",
    ],
    symptomsHi: [
      "शौचालय उत्तर, NNE, ईशान (NE) या उत्तर-पश्चिम (रोग/शोष पद) में स्थित है",
      "परिवार में बार-बार स्वास्थ्य खर्च या रोग-प्रतिरोधक क्षमता में कमी",
      "अच्छी तैयारी के बावजूद नौकरी या व्यापार के अवसर अंतिम समय में छूट जाना",
      "ईशान कक्ष में अध्ययन या निर्णय के समय लगातार बेचैनी बने रहना",
    ],
    ...buildInstallSteps({
      verifyEn: "Confirm with compass that the WC / drain sits in N, NNE, NE, NNW, or NW (Roga/Rajyakshama).",
      verifyHi: "कम्पास द्वारा सुनिश्चित करें कि शौचालय उत्तर, NNE, ईशान, NNW या वायव्य क्षेत्र में आता है।",
      muhurtaEn: "Apply on a Monday or Wednesday morning while the bathroom floor is completely dry.",
      muhurtaHi: "सोमवार या बुधवार प्रातः जब बाथरूम का फर्श पूरी तरह सूखा हो तब लगाएं।",
      cleanEn: "Dry out moisture along the tile seams around the WC pot base with a clean towel.",
      cleanHi: "WC सीट के चारों ओर की टाइल दरारों से नमी और धूल को पूरी तरह सुखा लें।",
      placeEn: "Seal three or four sides around the WC floor footprint flush in tile grout using clear epoxy.",
      placeHi: "WC के चारों ओर टाइल के जॉइंट में स्पष्ट एपोक्सी के साथ समतल दबाकर सील करें।",
      routineEn: "Keep WC lid closed after use and maintain bright light & sea-salt freshness for 21 days.",
      routineHi: "21 दिनों तक उपयोग के बाद WC ढक्कन बंद रखें और बाथरूम में स्वच्छता व उजाला बनाए रखें।",
    }),
    pairWithProductId: "brass-shree-yantra",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Specifically calibrated for North, NNE, NE & NW Water/Space WCs",
      targetZoneHi: "उत्तर, NNE, ईशान और वायव्य शौचालय हेतु विशेष रूप से निर्मित",
      logicEn: "Water-compatible anodized metal checks anti-element leakage",
      logicHi: "जल-अनुकूल एनोडाइज्ड धातु बिना तत्व टकराव के दोष को नियंत्रित करती है",
      materialEn: "410 g corrosion-proof anodized pure aluminium (bathroom moisture safe)",
      materialHi: "410 ग्राम जंग-रोधी शुद्ध एनोडाइज्ड एल्युमिनियम (नमी के लिए पूर्ण सुरक्षित)",
    }),
    faqs: [
      {
        questionEn: "Why Aluminium instead of Brass for a North-East or North toilet?",
        questionHi: "उत्तर या ईशान के शौचालय में पीतल की जगह एल्युमिनियम पट्टी क्यों उपयोग होती है?",
        answerEn: "In 16-zone Vastu metallurgy, Aluminium resonates cleanly with North/NE Water & Space transitions without triggering an Earth/Fire clash.",
        answerHi: "16-ज़ोन वास्तु धातु विज्ञान में उत्तर/ईशान के जल व आकाश क्षेत्र के लिए एल्युमिनियम बिना किसी विपरीत तत्व टकराव के कार्य करता है।",
      },
      {
        questionEn: "Will bathroom water and floor cleaners damage the strip?",
        questionHi: "क्या बाथरूम के पानी या क्लीनर से पट्टी खराब हो जाएगी?",
        answerEn: "No. Once embedded flush in tile grout with waterproof epoxy, anodized pure aluminium resists moisture and routine mopping.",
        answerHi: "नहीं। वाटरप्रूफ एपोक्सी से टाइल जॉइंट में लगने के बाद यह पानी और नियमित सफाई से सुरक्षित रहती है।",
      },
      {
        questionEn: "Can it be paired with Shree Yantra for an NE correction?",
        questionHi: "क्या ईशान कोण सुधार के लिए इसे श्री यंत्र के साथ प्रयोग कर सकते हैं?",
        answerEn: "Yes—sealing the NE WC with Aluminium Strip while elevating the dry NE altar with Brass Shree Yantra is our standard two-step protocol.",
        answerHi: "जी हां—WC को एल्युमिनियम पट्टी से सील करना और सूखे ईशान क्षेत्र में श्री यंत्र रखना हमारी मानक दो-चरणीय विधि है।",
      },
    ],
  },
  {
    id: "panchdhatu-vastu-rods",
    slug: "panchdhatu-vastu-rods",
    nameEn: "45-Devta Panchdhatu Energy Rods (Set of 4)",
    nameHi: "45-देवता पंचधातु ऊर्जा रॉड (4 का सेट)",
    category: "remedies",
    mrpInr: 2950,
    priceInr: 2400,
    puritySpec: "Solid Panchdhatu Alloy",
    weightLabel: "880 g",
    dimensions: "4 rods · 6.0 in length × 0.55 in diameter each",
    zoneBadgeEn: "Place in Plot / Factory Corners",
    zoneBadgeHi: "प्लॉट / फैक्ट्री कोनों में रखें",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Balanced five-metal rods calibrated for irregular plots, factory sheds, and South-West extension corrections without civil demolition.",
    descriptionHi:
      "टेढ़े-मेढ़े प्लॉट, फैक्ट्री शेड और नैऋत्य कोण दोष सुधार हेतु बिना तोड़फोड़ पंचधातु रॉड।",
    outcomeSubtitleEn: "Grounds irregular plot cuts, SW (Indra · Pitra · Bhringraj) defects & factory shed zones",
    outcomeSubtitleHi: "टेढ़े प्लॉट, नैऋत्य (इन्द्र · पितृ · भृंगराज) दोष और फैक्ट्री शेड को बिना तोड़फोड़ संतुलित करें",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Five-metal synthesis anchors Earth (SW) stability and harmonizes plot corner energies.",
    planetGuidanceHi: "पंचधातु का संयोजन नैऋत्य की पृथ्वी ऊर्जा और चारों कोनों के वास्तु संतुलन को दृढ़ करता है।",
    scripturalNoteEn: "Draws from traditional Panchdhatu sthapana—balancing all five Tatvas where land geometry varies.",
    scripturalNoteHi: "पारंपरिक पंचधातु स्थापना पद्धति से अनियमित भूमि में पंच तत्वों का समग्र संतुलन स्थापित करता है।",
    symptomsEn: [
      "Plot or factory shed has missing corners, extended SW boundary, or L-shaped cut",
      "Industrial machinery in SW/S experiences frequent unexpected breakdowns",
      "Family or business foundation feels unstable despite strong revenue cycles",
      "Pre-existing property beams or pillars create directional heaviness",
    ],
    symptomsHi: [
      "प्लॉट या फैक्ट्री शेड का आकार कटा हुआ, तिरछा या नैऋत्य कोण में बढ़ा हुआ है",
      "दक्षिण-पश्चिम में लगी भारी मशीनरी में बार-बार अनावश्यक खराबी आती है",
      "अच्छी कमाई के बाद भी व्यापार या परिवार में बुनियादी स्थायित्व की कमी",
      "मौजूदा मकान या दुकान के पिलर व बीम दिशाओं में भारीपन पैदा कर रहे हैं",
    ],
    ...buildInstallSteps({
      verifyEn: "Identify the missing or extended plot corner (especially SW Pitra/Indra or factory bay perimeter).",
      verifyHi: "कम्पास द्वारा कटे या बढ़े हुए प्लॉट कोने (विशेषकर नैऋत्य पितृ/इन्द्र या फैक्ट्री सीमा) को चिह्नित करें।",
      muhurtaEn: "Install on a Thursday or Saturday morning during stable daytime hours.",
      muhurtaHi: "गुरुवार या शनिवार प्रातः स्थिर दिन के समय स्थापित करें।",
      cleanEn: "Wipe each Panchdhatu rod dry; if burying in soil/planter, wrap lightly in clean yellow cloth first.",
      cleanHi: "चारों पंचधातु रॉड को सूखा पोंछ लें; मिट्टी या गमले में रखने हेतु साफ पीले वस्त्र में लपेट सकते हैं।",
      placeEn: "Position vertically in corner planters, skirting corners, or shallow floor pockets along the corrected grid line.",
      placeHi: "सीधे कोने के गमलों, स्कर्टिंग कोनों या संशोधित ग्रिड सीमा के पास लंबवत स्थापित करें।",
      routineEn: "Keep corner zones tidy and review machinery/operational metrics weekly for 21 days.",
      routineHi: "21 दिनों तक इन कोनों को स्वच्छ रखें और साप्ताहिक कार्य-प्रगति व स्थिरता की समीक्षा करें।",
    }),
    pairWithProductId: "brass-vastu-strip",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Engineered for SW (Pitra · Bhringraj), Missing Corners & Factory Bays",
      targetZoneHi: "नैऋत्य (पितृ · भृंगराज), कटे कोने एवं औद्योगिक शेड के लिए उपयुक्त",
      logicEn: "Five-metal ratio equalizes angular distortions across the 9×9 grid",
      logicHi: "पंचधातु अनुपात 9×9 वास्तु ग्रिड के कोणीय असंतुलन को बराबर करता है",
      materialEn: "880 g solid 4-rod Panchdhatu alloy set (zero hollow pipes)",
      materialHi: "880 ग्राम ठोस 4 पंचधातु रॉड सेट (खोखले पाइप नहीं)",
    }),
    faqs: [
      {
        questionEn: "Can renters or flat owners use these rods without drilling into concrete floors?",
        questionHi: "क्या किराए के घर या फ्लैट में बिना फर्श खोदे इन रॉड्स का उपयोग कर सकते हैं?",
        answerEn: "Yes. You can position them inside clean heavy corner planters, concealed cabinet bases, or wooden skirting channels without drilling.",
        answerHi: "जी हां। बिना ड्रिल किए इन्हें कोने के भारी गमलों, कैबिनेट के आधार या लकड़ी की स्कर्टिंग के पास रखा जा सकता है।",
      },
      {
        questionEn: "Why a set of 4 rods instead of 1?",
        questionHi: "1 की बजाय 4 रॉड्स का सेट क्यों दिया जाता है?",
        answerEn: "Plot geometry corrections and industrial bays work cleanly when opposite or corner quadrants are anchored evenly.",
        answerHi: "प्लॉट या फैक्ट्री के कोणीय दोष सुधारने के लिए सभी संबंधित कोनों का समान रूप से संतुलित होना आवश्यक है।",
      },
      {
        questionEn: "Are they helpful for industrial sheds and warehouses?",
        questionHi: "क्या यह औद्योगिक शेड और गोदामों के लिए भी उपयोगी हैं?",
        answerEn: `Yes. ${PRACTITIONER_EN} frequently prescribes Panchdhatu rod grids in ${CITY_EN} & Rajasthan factories to stabilize heavy SW machinery bays without halting work.`,
        answerHi: `जी हां। ${PRACTITIONER_HI} ${CITY_HI} व राजस्थान की फैक्ट्रियों में उत्पादन रोके बिना नैऋत्य संतुलन हेतु इनका उपयोग करते हैं।`,
      },
    ],
  },
  {
    id: "vastu-yantra-kit",
    slug: "vastu-yantra-kit",
    nameEn: "Complete Home Sanctuary Bundle (10% Off)",
    nameHi: "संपूर्ण गृह वास्तु बंडल (10% छूट)",
    category: "yantras",
    mrpInr: 5200,
    priceInr: YANTRA_KIT_PRICE_INR,
    puritySpec: "Solid Panchdhatu & Virgin Brass",
    weightLabel: "1,900 g",
    dimensions: "Multi-piece box: 10 in × 8 in × 4.5 in (Kit)",
    zoneBadgeEn: "Eligible Free Shipping",
    zoneBadgeHi: "मुफ्त शिपिंग योग्य",
    bundleEligible: true,
    featured: false,
    descriptionEn:
      "Curated bundle combining Brass Shree Yantra, Copper Threshold Strip, and directional Devta plates—qualifies automatically for free shipping.",
    descriptionHi:
      "पीतल श्री यंत्र, तांबा दहलीज पट्टी और देव प्लेट का संपूर्ण बंडल — मुफ्त शिपिंग के साथ।",
    outcomeSubtitleEn: "Holistic Brahmasthan (C1) + NE + Entrance harmony kit with automatic free shipping",
    outcomeSubtitleHi: "ब्रह्मस्थान (C1), ईशान और मुख्य द्वार के समग्र संतुलन का संपूर्ण सेट — मुफ्त शिपिंग सहित",
    dispatchNoteEn: DISPATCH_NOTE_EN,
    dispatchNoteHi: DISPATCH_NOTE_HI,
    planetGuidanceEn: "Integrates Jupiter (NE clarity), Sun/Mars (Entrance vitality), and balanced Akasha (Brahmasthan).",
    planetGuidanceHi: "बृहस्पति (ईशान), सूर्य/मंगल (मुख्य द्वार) और आकाश (ब्रह्मस्थान) की ऊर्जा को एक साथ जोड़ता है।",
    scripturalNoteEn: "Centers the home around a calm, unblocked Brahmasthan—from Center C1 outward to all 32 padas.",
    scripturalNoteHi: "ब्रह्मस्थान (केंद्र C1) से बाहर के 32 पदों तक पूरे घर में समग्र शांत ऊर्जा प्रवाह स्थापित करता है।",
    symptomsEn: [
      "Moving into a newly purchased apartment or home before performing major interiors",
      "Multiple small Vastu imbalances exist across NE Mandir, entrance, and center",
      "Center Brahmasthan feels cramped by partitions, staircases, or heavy dining sets",
      "You want a complete, ready-to-apply non-demolition starter set with free shipping",
    ],
    symptomsHi: [
      "नए खरीदे गए फ्लैट या घर में गृह प्रवेश से पूर्व समग्र वास्तु संतुलन के लिए",
      "ईशान कोण, मुख्य द्वार और मध्य क्षेत्र में एक साथ कई छोटे असंतुलन हैं",
      "घर का मध्य भाग (ब्रह्मस्थान) दीवार, सीढ़ी या भारी फर्नीचर से दबा हुआ लगता है",
      "आप बिना तोड़फोड़ का संपूर्ण किट मुफ्त शिपिंग के साथ चाहते हैं",
    ],
    ...buildInstallSteps({
      verifyEn: "Map your home center (Brahmasthan C1), NE Mandir/corner, and main entrance threshold on a floor sketch.",
      verifyHi: "नक्शे पर अपने घर का मध्य ब्रह्मस्थान (C1), ईशान कोण और मुख्य द्वार चिह्नित करें।",
      muhurtaEn: "Set up during morning Griha Pravesh hours or any Thursday/Friday Shukla Paksha morning.",
      muhurtaHi: "गृह प्रवेश के समय या शुक्ल पक्ष के गुरुवार/शुक्रवार प्रातः स्थापित करें।",
      cleanEn: "Dust each element cleanly with cotton cloth; keep the Brahmasthan floor open and light.",
      cleanHi: "सभी सामग्रियों को साफ सूती कपड़े से पोंछें और ब्रह्मस्थान के फर्श को खुला व हल्का रखें।",
      placeEn: "Place Shree Yantra in NE, apply Copper Strip at the caution entrance, and seat directional plates per enclosed chart.",
      placeHi: "ईशान में श्री यंत्र, मुख्य द्वार पर तांबे की पट्टी तथा निर्देशित स्थानों पर देव प्लेट लगाएं।",
      routineEn: "Keep center C1 open and clutter-free for 21 consecutive days to notice calmer household rhythm.",
      routineHi: "21 दिनों तक ब्रह्मस्थान (C1) को बाधा-मुक्त और शांत रखकर घर की ऊर्जा में सकारात्मक परिवर्तन अनुभव करें।",
    }),
    pairWithProductId: "panchdhatu-vastu-rods",
    comparisonRows: buildComparisonRows({
      targetZoneEn: "Covers Center (C1 Brahma), NE (Ishanya) & Main Door simultaneously",
      targetZoneHi: "ब्रह्मस्थान (C1), ईशान कोण एवं मुख्य द्वार को एक साथ संतुलित करता है",
      logicEn: "Coordinated 3-zone synergy avoids piecemeal conflicting remedies",
      logicHi: "तीनों प्रमुख क्षेत्रों के समन्वित उपयोग से परस्पर विपरीत उपाय की गलती नहीं होती",
      materialEn: "1,900 g combined virgin brass, panchdhatu & 99.9% electrolytic copper",
      materialHi: "1,900 ग्राम शुद्ध वर्जिन पीतल, पंचधातु और 99.9% तांबे का संयुक्त सेट",
    }),
    faqs: [
      {
        questionEn: "What comes inside the Complete Home Sanctuary Bundle?",
        questionHi: "संपूर्ण गृह वास्तु बंडल में क्या-क्या शामिल है?",
        answerEn: "It includes our Meru Brass Shree Yantra, 99.9% Copper Threshold Balancing Strip, directional Devta alignment plates, and a bilingual floor-mapping guide.",
        answerHi: "इसमें मेरू पीतल श्री यंत्र, शुद्ध तांबे की दहलीज पट्टी, दिशात्मक देव प्लेट और हिंदी-अंग्रेज़ी मैपिंग गाइड शामिल है।",
      },
      {
        questionEn: "Does this order qualify automatically for free shipping?",
        questionHi: "क्या इस बंडल पर मुफ्त शिपिंग स्वतः लागू होती है?",
        answerEn:
          YANTRA_KIT_PRICE_INR >= siteConfig.freeShippingThresholdInr
            ? `Yes. At ₹${YANTRA_KIT_PRICE_LABEL} it exceeds the ₹${FREE_SHIP_THRESHOLD_LABEL} free shipping threshold across India automatically.`
            : `Orders of ₹${FREE_SHIP_THRESHOLD_LABEL} or more qualify for free shipping across India automatically.`,
        answerHi:
          YANTRA_KIT_PRICE_INR >= siteConfig.freeShippingThresholdInr
            ? `जी हां। ₹${YANTRA_KIT_PRICE_LABEL} मूल्य के कारण पूरे भारत में ₹${FREE_SHIP_THRESHOLD_LABEL}+ की मुफ्त शिपिंग स्वतः लागू होती है।`
            : `पूरे भारत में ₹${FREE_SHIP_THRESHOLD_LABEL}+ के ऑर्डर पर मुफ्त शिपिंग स्वतः लागू होती है।`,
      },
      {
        questionEn: "Can I book a quick floor-plan review after receiving the bundle?",
        questionHi: "क्या बंडल लेने के बाद मैं अपने घर के नक्शे की समीक्षा भी करा सकता हूं?",
        answerEn: `Yes, you can add our Residential Vastu Plan Review (₹${RESIDENTIAL_REVIEW_PRICE_LABEL}) anytime if you want ${PRACTITIONER_EN} to mark exact degrees on your CAD/sketch.`,
        answerHi: `जी हां, आप अपने नक्शे पर सटीक डिग्री चिह्नित कराने के लिए हमारा आवासीय वास्तु परामर्श (₹${RESIDENTIAL_REVIEW_PRICE_LABEL}) कभी भी बुक कर सकते हैं।`,
      },
    ],
  },
];

export const REMEDY_PRODUCTS: RemedyProduct[] = PRODUCT_SEEDS.map(defineProduct);

export function getProductById(id: string): RemedyProduct | null {
  return REMEDY_PRODUCTS.find((p) => p.id === id) ?? null;
}

export function getProductBySlug(slug: string): RemedyProduct | null {
  return REMEDY_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function getPairedProduct(product: RemedyProduct): RemedyProduct | null {
  if (product.pairWithProductId === product.id) return null;
  return getProductById(product.pairWithProductId);
}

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
    priceInr: RESIDENTIAL_REVIEW_PRICE_INR,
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
      `Online video or ${CITY_EN} in-person session + follow-up Q&A`,
    ],
    deliverablesHi: [
      "संपूर्ण 45-देवता और वास्तु पुरुष मंडल विश्लेषण",
      "आयादि षड्वर्ग और परिवार मूलांक समन्वय",
      `ऑनलाइन या ${CITY_HI} व्यक्तिगत सत्र + फॉलो-अप सहायता`,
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
