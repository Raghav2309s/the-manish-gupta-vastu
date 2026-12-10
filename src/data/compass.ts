import type { PanchTatva, Vastu8Direction } from "@/lib/vastu-math";

export interface CompassDirectionInfo {
  direction: Vastu8Direction;
  angleDeg: number;
  labelEn: string;
  labelHi: string;
  devtaFocus: string;
  element: PanchTatva;
  elementHi: string;
  idealRoomsEn: string;
  idealRoomsHi: string;
  remedyEn: string;
  remedyHi: string;
  productSlug: string;
  accentHex: string;
}

export const COMPASS_DIRECTIONS: CompassDirectionInfo[] = [
  {
    direction: "N",
    angleDeg: 0,
    labelEn: "North (Uttar)",
    labelHi: "उत्तर दिशा",
    devtaFocus: "Kuber · Som · Bhallat",
    element: "Water",
    elementHi: "जल तत्व",
    idealRoomsEn: "Cash counter, safe, client reception, entrance, living area",
    idealRoomsHi: "तिजोरी, कैश काउंटर, स्वागत कक्ष, मुख्य द्वार, बैठक",
    remedyEn: "Place Kuber Ji 8\" Brass facing North; use subtle cream or soft blue accents.",
    remedyHi: "उत्तर दिशा में 8 इंच पीतल के कुबेर जी स्थापित करें और क्रीम/हल्का नीला रंग रखें।",
    productSlug: "kuber-ji-brass-8in",
    accentHex: "#2B5B6C",
  },
  {
    direction: "NE",
    angleDeg: 45,
    labelEn: "North-East (Ishanya)",
    labelHi: "ईशान कोण (उत्तर-पूर्व)",
    devtaFocus: "Shikhi · Parjanya · Jayant",
    element: "Water",
    elementHi: "जल तत्व",
    idealRoomsEn: "Mandir, meditation corner, underground water tank, study",
    idealRoomsHi: "पूजा घर, ध्यान कक्ष, भूमिगत जल टंकी, अध्ययन कक्ष",
    remedyEn: "Keep clutter-free; neutralize toilet/stove clashes with Brass & Aluminium strips + Shree Yantra.",
    remedyHi: "इस कोने को हल्का व स्वच्छ रखें; दोष निवारण हेतु पीतल/एल्युमिनियम पट्टी व श्री यंत्र लगाएं।",
    productSlug: "brass-shree-yantra",
    accentHex: "#13382C",
  },
  {
    direction: "E",
    angleDeg: 90,
    labelEn: "East (Purva)",
    labelHi: "पूर्व दिशा",
    devtaFocus: "Indra · Surya · Satya",
    element: "Air",
    elementHi: "वायु तत्व",
    idealRoomsEn: "Main entrance, morning seating, networking & leadership office",
    idealRoomsHi: "मुख्य प्रवेश द्वार, बैठक, संपर्क और नेतृत्व कार्यालय",
    remedyEn: "Maximize morning light and balance weak East zones with a Copper Vastu balancing strip.",
    remedyHi: "प्रातःकालीन प्रकाश आने दें और कमजोर पूर्व को तांबे की वास्तु पट्टी से संतुलित करें।",
    productSlug: "copper-vastu-strip",
    accentHex: "#2C6B4F",
  },
  {
    direction: "SE",
    angleDeg: 135,
    labelEn: "South-East (Agneya)",
    labelHi: "आग्नेय कोण (दक्षिण-पूर्व)",
    devtaFocus: "Agni · Pusha · Vitatha",
    element: "Fire",
    elementHi: "अग्नि तत्व",
    idealRoomsEn: "Kitchen burner, factory boilers, electrical panels, cash flow engines",
    idealRoomsHi: "रसोई घर, फैक्ट्री बॉयलर, इलेक्ट्रिकल पैनल, नकदी प्रवाह",
    remedyEn: "Keep Water away; strengthen weak Fire with Copper strips or Kamdhenu Brass anchor.",
    remedyHi: "यहां जल तत्व से बचें; कमजोर अग्नि को तांबे की पट्टी या कामधेनु से सशक्त करें।",
    productSlug: "kamdhenu-cow-1kg",
    accentHex: "#C26D2D",
  },
  {
    direction: "S",
    angleDeg: 180,
    labelEn: "South (Dakshina)",
    labelHi: "दक्षिण दिशा",
    devtaFocus: "Yama · Grihakshat · Gandharva",
    element: "Fire",
    elementHi: "अग्नि तत्व",
    idealRoomsEn: "Master bedroom, heavy storage, executive rest, calm relaxation",
    idealRoomsHi: "मास्टर बेडरूम, भारी भंडारण, विश्राम कक्ष",
    remedyEn: "Use warm terracotta & earthy tones; stabilize South openings with Copper/Brass threshold plates.",
    remedyHi: "टेराकोटा व पृथ्वी रंगों का उपयोग करें; दक्षिण द्वार को तांबे/पीतल की पट्टी से स्थिर करें।",
    productSlug: "copper-vastu-strip",
    accentHex: "#C26D2D",
  },
  {
    direction: "SW",
    angleDeg: 225,
    labelEn: "South-West (Nairutya)",
    labelHi: "नैऋत्य कोण (दक्षिण-पश्चिम)",
    devtaFocus: "Pitra · Dauvarik · Sugreeva",
    element: "Earth",
    elementHi: "पृथ्वी तत्व",
    idealRoomsEn: "Master bedroom, industrial heavy machinery, skill & ancestral stability",
    idealRoomsHi: "मुख्य शयन कक्ष, फैक्ट्री की भारी मशीनरी, स्थायित्व व कौशल",
    remedyEn: "Avoid underground water tanks; ground extended/cut corners with Panchdhatu Energy Rods.",
    remedyHi: "भूमिगत पानी की टंकी से बचें; पंचधातु ऊर्जा रॉड व पीतल पट्टी से स्थायित्व बढ़ाएं।",
    productSlug: "panchdhatu-vastu-rods",
    accentHex: "#D4A84B",
  },
  {
    direction: "W",
    angleDeg: 270,
    labelEn: "West (Paschima)",
    labelHi: "पश्चिम दिशा",
    devtaFocus: "Varuna · Pushpadant · Asura",
    element: "Space",
    elementHi: "आकाश तत्व",
    idealRoomsEn: "Dining area, finished goods dispatch, savings, study & gains",
    idealRoomsHi: "भोजन कक्ष, तैयार माल प्रेषण, बचत और लाभ क्षेत्र",
    remedyEn: "Maintain crisp Alabaster/metallic balance; avoid red/fire excess in West.",
    remedyHi: "शुद्ध सफेद या धातु रंग रखें; पश्चिम में अत्यधिक लाल या अग्नि रंग से बचें।",
    productSlug: "brass-vastu-strip",
    accentHex: "#5C636E",
  },
  {
    direction: "NW",
    angleDeg: 315,
    labelEn: "North-West (Vayavya)",
    labelHi: "वायव्य कोण (उत्तर-पश्चिम)",
    devtaFocus: "Vayu · Naga · Mukhya",
    element: "Space",
    elementHi: "आकाश तत्व",
    idealRoomsEn: "Guest room, finished inventory movement, banking & support relations",
    idealRoomsHi: "अतिथि कक्ष, माल निकासी, बैंकिंग व सहयोगी संबंध",
    remedyEn: "Activate smooth support and prevent stagnation with Brass Owl Idol in NW.",
    remedyHi: "सहयोग और गतिशीलता बनाए रखने के लिए उत्तर-पश्चिम में पीतल का उल्लू रखें।",
    productSlug: "brass-owl-idol",
    accentHex: "#5C636E",
  },
];
