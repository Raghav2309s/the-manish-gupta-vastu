"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Factory,
  GraduationCap,
  Hash,
  Home,
  Ruler,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { CompassWatermark } from "@/components/CompassWatermark";
import { DEVTAS_45 } from "@/data/devtas";
import { getStudioLocationLabel, siteConfig } from "@/config/site";
import { polarToCartesian, wedgePath } from "@/lib/svg-geometry";

interface ClientReview {
  id: string;
  authorEn: string;
  authorHi: string;
  contextEn: string;
  contextHi: string;
  quoteEn: string;
  quoteHi: string;
}

const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "review-residential-jodhpur",
    authorEn: "R. Sharma",
    authorHi: "आर. शर्मा",
    contextEn: "Residential Home · Jodhpur",
    contextHi: "आवासीय घर · जोधपुर",
    quoteEn:
      "Our North-East bathroom clash was balanced with flush metal strips and calm Mandir placement—without breaking a single new tile.",
    quoteHi:
      "ईशान कोण के बाथरूम दोष को बिना एक भी नई टाइल तोड़े धातु पट्टी और शांत पूजा स्थान से संतुलित किया गया।",
  },
  {
    id: "review-commercial-jaipur",
    authorEn: "A. Kothari",
    authorHi: "ए. कोठारी",
    contextEn: "Commercial Showroom · Jaipur",
    contextHi: "व्यावसायिक शोरूम · जयपुर",
    quoteEn:
      "Re-orienting the billing desk and threshold per the 45-Devta map brought clear structure to our showroom floor within two days.",
    quoteHi:
      "45-देवता मानचित्र के अनुसार कैश डेस्क और प्रवेश दहलीज सुधारने से दो दिनों में शोरूम की कार्य-व्यवस्था स्पष्ट हो गई।",
  },
  {
    id: "review-industrial-marwar",
    authorEn: "V. Mehta",
    authorHi: "वी. मेहता",
    contextEn: "Manufacturing Unit · Marwar",
    contextHi: "औद्योगिक इकाई · मारवाड़",
    quoteEn:
      "Raw storage and South-East electrical bays were reorganized on our active factory floor with zero downtime and a crisp CAD report.",
    quoteHi:
      "उत्पादन रोके बिना फैक्ट्री के कच्चे माल व आग्नेय विद्युत क्षेत्र का पुनर्गठन और समयबद्ध स्पष्ट लिखित रिपोर्ट मिली।",
  },
];

const INNER_PREVIEW_CELLS = DEVTAS_45.filter((d) => d.ring === "inner");
const OUTER_PREVIEW_CELLS = DEVTAS_45.filter((d) => d.ring === "outer");
const PREVIEW_CARDINALS = [
  { label: "N", deg: 0 },
  { label: "E", deg: 90 },
  { label: "S", deg: 180 },
  { label: "W", deg: 270 },
];

function CompactMandalaMedallion({ isHindi }: { isHindi: boolean }) {
  const c = 130;
  return (
    <svg
      viewBox="0 0 260 260"
      role="img"
      aria-label={
        isHindi
          ? "45-देवता वास्तु पुरुष मंडल पूर्वावलोकन"
          : "45-Devta Vastu Purusha Mandala preview"
      }
      className="h-auto w-full select-none"
    >
      <circle cx={c} cy={c} r={124} fill="#FAF8F5" stroke="#E6DFD3" strokeWidth="1" />
      <circle cx={c} cy={c} r={111} fill="none" stroke="#C8A25A" strokeWidth="1" />

      {OUTER_PREVIEW_CELLS.map((cell) => {
        if (!cell.arcDeg) return null;
        const auspicious = cell.valence === "auspicious";
        return (
          <path
            key={cell.code}
            d={wedgePath(c, c, 78, 108, cell.arcDeg.startDeg, cell.arcDeg.endDeg)}
            fill={auspicious ? "#F5EFE4" : "#FFFFFF"}
            stroke={auspicious ? "#6E1D1B" : "#C8A25A"}
            strokeOpacity={auspicious ? 0.55 : 0.6}
            strokeWidth="0.7"
          />
        );
      })}

      {INNER_PREVIEW_CELLS.map((cell) => {
        if (!cell.arcDeg) return null;
        return (
          <path
            key={cell.code}
            d={wedgePath(c, c, 36, 75, cell.arcDeg.startDeg, cell.arcDeg.endDeg)}
            fill="#FAF4E8"
            stroke="#C8A25A"
            strokeWidth="0.8"
          />
        );
      })}

      <circle cx={c} cy={c} r={32} fill="#23150F" stroke="#C8A25A" strokeWidth="1.4" />
      <text
        x={c}
        y={c - 4}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="8.5"
        fontWeight="700"
        fill="#C8A25A"
      >
        45-DEVTA
      </text>
      <text
        x={c}
        y={c + 8}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="7.5"
        fontWeight="600"
        fill="#FAF8F5"
      >
        {isHindi ? "ब्रह्मस्थान" : "BRAHMA"}
      </text>

      {PREVIEW_CARDINALS.map((m) => {
        const pt = polarToCartesian(c, c, 118, m.deg);
        return (
          <text
            key={m.label}
            x={pt.x}
            y={pt.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="8.5"
            fontWeight="800"
            fill="#23150F"
          >
            {m.label}
          </text>
        );
      })}
    </svg>
  );
}

export function HomeClient() {
  const { locale } = useApp();
  const isHindi = locale === "hi";
  const studioLocation = getStudioLocationLabel();

  const headingSpacing = isHindi
    ? "leading-[1.35] tracking-normal"
    : "leading-[1.13] tracking-tight";
  const subheadingSpacing = isHindi
    ? "leading-[1.38] tracking-normal"
    : "leading-snug tracking-tight";
  const bodySpacing = isHindi ? "leading-[1.75]" : "leading-relaxed";

  const heroCredentials = [
    { en: "12+ years of practice", hi: "12+ वर्षों का अभ्यास" },
    { en: "Civil Engineering background", hi: "सिविल इंजीनियरिंग पृष्ठभूमि" },
    { en: "Certified NLP Coach", hi: "प्रमाणित NLP कोच" },
    { en: "On-site and online", hi: "ऑन-साइट एवं ऑनलाइन" },
  ];

  const consultationPaths = [
    {
      num: "01",
      icon: Home,
      titleEn: "Home",
      titleHi: "घर व आवास",
      subtitleEn: "Apartments, villas & residential plots",
      subtitleHi: "अपार्टमेंट, स्वतंत्र घर एवं आवासीय प्लॉट",
      detailEn:
        "True-North compass calibration, 16-zone room & utility audit, Universal 32-Pada entrance review, and non-demolition corrections.",
      detailHi:
        "सटीक उत्तर दिशा निर्धारण, 16-ज़ोन कक्ष विश्लेषण, 32-पद मुख्य द्वार जांच और बिना तोड़फोड़ संतुलन उपाय।",
      href: "/consultation#residential-review",
      ctaEn: "Explore Residential Vastu",
      ctaHi: "आवासीय परामर्श देखें",
    },
    {
      num: "02",
      icon: Building2,
      titleEn: "Business",
      titleHi: "व्यवसाय व कार्यालय",
      subtitleEn: "Offices, showrooms, clinics & retail",
      subtitleHi: "ऑफिस, शोरूम, क्लिनिक एवं रिटेल परिसर",
      detailEn:
        "Founder cabin orientation, billing & cashflow zones, staff seating geometry, and customer threshold alignment without halting operations.",
      detailHi:
        "नेतृत्व केबिन दिशा, कैश डेस्क व ग्राहक प्रवाह संतुलन — दैनिक व्यापार रोके बिना व्यावहारिक समाधान।",
      href: "/consultation#commercial-audit",
      ctaEn: "Explore Commercial Vastu",
      ctaHi: "व्यावसायिक परामर्श देखें",
    },
    {
      num: "03",
      icon: Factory,
      titleEn: "Factory",
      titleHi: "फैक्ट्री व उद्योग",
      subtitleEn: "Manufacturing plants, sheds & warehouses",
      subtitleHi: "उत्पादन इकाइयां, औद्योगिक शेड व गोदाम",
      detailEn:
        "Heavy machinery load placement, boiler/transformer Agneya safety, raw-to-finished material flow, and 48–72 hr CAD overlay reports.",
      detailHi:
        "भारी मशीनरी भार, बॉयलर/ट्रांसफार्मर आग्नेय संतुलन, कच्चा माल व डिस्पैच प्रवाह तथा 48–72 घंटे में CAD रिपोर्ट।",
      href: "/consultation#industrial-factory-vastu",
      ctaEn: "Explore Industrial Vastu",
      ctaHi: "औद्योगिक परामर्श देखें",
    },
  ];

  const approachPillars = [
    {
      titleEn: "Practical",
      titleHi: "व्यावहारिक",
      detailEn:
        "Every recommendation reads your scaled architectural plan, compass degrees, and structural constraints like an engineer.",
      detailHi:
        "प्रत्येक सुझाव आपके वास्तविक नक्शे, सटीक डिग्री और सिविल संरचना की व्यावहारिकता पर आधारित होता है।",
    },
    {
      titleEn: "No demolition",
      titleHi: "बिना तोड़फोड़",
      detailEn:
        "Built homes and active workplaces are aligned through functional zoning, elemental colors, and flush metal remedies—never breaking walls.",
      detailHi:
        "निर्मित घरों व सक्रिय कार्यस्थलों में दीवार तोड़े बिना ज़ोनिंग, पंच तत्व रंग और धातु पट्टियों से संतुलन।",
    },
    {
      titleEn: "No fear",
      titleHi: "भय-मुक्त मार्गदर्शन",
      detailEn:
        "Clear reasoning and calm communication—zero superstition, zero dramatic predictions, and transparent published scope.",
      detailHi:
        "स्पष्ट तर्क और शांत संवाद — न कोई भय-दोहन, न अनावश्यक अनुष्ठान और पूर्णतः पारदर्शी कार्यप्रणाली।",
    },
    {
      titleEn: "On-site & online",
      titleHi: "ऑन-साइट व ऑनलाइन",
      detailEn:
        "In-person site visits from Jodhpur across Rajasthan & India, or structured video consultations using your PDF/CAD floor plan.",
      detailHi:
        "जोधपुर व राजस्थान सहित साइट विज़िट तथा PDF/CAD नक्शे के माध्यम से पूरे भारत में ऑनलाइन वीडियो परामर्श।",
    },
  ];

  const freeToolsCards = [
    {
      icon: Home,
      titleEn: "Home Vastu Score",
      titleHi: "गृह वास्तु स्कोर",
      descEn: "60-second 8-point room & utility scan with a live 5-element balance readout.",
      descHi: "60 सेकंड में 8 प्रमुख स्थानों की जांच और पंच तत्व संतुलन स्कोर।",
      href: "/tools#home-scorer",
    },
    {
      icon: Compass,
      titleEn: "45-Devta Compass Finder",
      titleHi: "45-देवता कम्पास चक्र",
      descEn: "Interactive radial & 9×9 Paramasayika grid mapping all 32 entrance padas and inner cells.",
      descHi: "32 प्रवेश पदों व आंतरिक देव क्षेत्रों का इंटरैक्टिव रेडियल व 9×9 ग्रिड मानचित्र।",
      href: "/tools#devta-mandala",
    },
    {
      icon: Ruler,
      titleEn: "Ayadi Calculator",
      titleHi: "आयादि हस्त कैलकुलेटर",
      descEn: "Convert room or plot dimensions into classical Hastas to inspect Aya, Vyaya, and Yoni.",
      descHi: "प्लॉट या कक्ष के माप से पारंपरिक हस्त, आय-व्यय और योनि संतुलन की गणना।",
      href: "/tools#ayadi",
    },
    {
      icon: Hash,
      titleEn: "Moolank & Bhagyank",
      titleHi: "मूलांक व भाग्यांक",
      descEn: "Compute birth-date planetary rulers, Universal Year resonance, and Vastu-safe directions.",
      descHi: "जन्मतिथि से स्वामी ग्रह, सार्वभौमिक वर्ष चक्र और अनुकूल दिशा की जांच।",
      href: "/tools#numerology",
    },
  ];

  const processSteps = [
    {
      num: "01",
      titleEn: "Share floor plan & goals",
      titleHi: "नक्शा व उद्देश्य साझा करें",
      detailEn:
        "Send your scaled floor plan (or site sketch), True-North compass reading, and key residential or business priorities.",
      detailHi:
        "अपने भवन का नक्शा, उत्तर दिशा रीडिंग और मुख्य आवासीय या व्यावसायिक प्राथमिकताएं साझा करें।",
    },
    {
      num: "02",
      titleEn: "16-Zone & 45-Devta mapping",
      titleHi: "16-ज़ोन व 45-देवता विश्लेषण",
      detailEn:
        "Manish Gupta plots the geometric Brahmasthan, 16 elemental sectors, 32 entrance padas, and occupant birth numbers.",
      detailHi:
        "मनीष गुप्ता ब्रह्मस्थान, 16 पंच तत्व ज़ोन, 32 प्रवेश पद और जन्म-अंकों का सूक्ष्म मिलान करते हैं।",
    },
    {
      num: "03",
      titleEn: "1-on-1 diagnostic consultation",
      titleHi: "1-ऑन-1 परामर्श संवाद",
      detailEn:
        "Walk through every finding together—on-site or over live video—in plain English or हिंदी with practical clarity.",
      detailHi:
        "ऑन-साइट या लाइव वीडियो कॉल पर प्रत्येक निष्कर्ष और समाधान पर सरल हिंदी या English में चर्चा।",
    },
    {
      num: "04",
      titleEn: "Written non-demolition plan",
      titleHi: "लिखित बिना तोड़फोड़ कार्ययोजना",
      detailEn:
        "Receive your annotated 48–72 hr action dossier specifying room usage, color balance, and exact remedy placement.",
      detailHi:
        "48–72 घंटे में चिह्नित नक्शे सहित स्पष्ट लिखित रिपोर्ट — कक्ष उपयोग, रंग व सटीक उपाय निर्देश।",
    },
  ];

  return (
    <div>
      {/* Band 1: Dark Espresso Hero + Portrait Slot + 4-Item Bottom Credential Bar */}
      <section
        data-testid="home-band-hero"
        className="relative overflow-hidden border-b border-[#C8A25A]/25 bg-[#23150F] text-[#FAF8F5]"
      >
        <CompassWatermark className="absolute -right-24 -top-20 h-[360px] w-[360px] opacity-[0.14] sm:-right-16 sm:-top-12 sm:h-[520px] sm:w-[520px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-center lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 border-b border-[#C8A25A]/45 pb-1.5 text-xs font-semibold text-[#C8A25A] sm:text-sm">
                <span>
                  {isHindi
                    ? `${siteConfig.practitionerName} · ${siteConfig.city} · वास्तु शास्त्र एवं अंक ज्योतिष`
                    : `${siteConfig.practitionerName} · ${siteConfig.city} · Vastu Shastra & Numerology`}
                </span>
              </p>

              <h1
                className={`mt-5 font-display text-3xl font-bold text-[#FAF8F5] sm:text-5xl lg:text-[3.15rem] ${headingSpacing}`}
              >
                {isHindi
                  ? "घरों और व्यवसायों के लिए व्यावहारिक वास्तु मार्गदर्शन — बिना किसी तोड़फोड़ के"
                  : "Practical Vastu guidance for homes and businesses, without demolition"}
              </h1>

              <p
                className={`mt-5 max-w-[58ch] text-base text-[#E5DBC9] sm:text-lg ${bodySpacing}`}
              >
                {isHindi
                  ? "सिविल इंजीनियरिंग की संरचनात्मक समझ, 45-देवता व 16-ज़ोन स्थानिक ज्यामिति और वैदिक अंक ज्योतिष पर आधारित शांत, लिखित मार्गदर्शन।"
                  : "Grounded in architectural floor-plan geometry, 16-zone & 45-Devta diagnostics, and Personal & Business Numerology—delivered calmly without fear-selling."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/consultation"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#C8A25A] px-6 text-sm font-bold text-[#23150F] transition-colors hover:bg-[#D6B36E]"
                >
                  <span>{isHindi ? "परामर्श बुक करें" : "Book Consultation"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/tools"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#C8A25A]/60 px-5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
                >
                  <span>{isHindi ? "निःशुल्क टूल आज़माएं" : "Try a free tool"}</span>
                </Link>
              </div>
            </div>

            {/* Manish Gupta Editorial Portrait Slot */}
            <aside
              aria-label={isHindi ? "मनीष गुप्ता परामर्श प्रोफ़ाइल" : "Manish Gupta consultant portrait frame"}
              className="mx-auto w-full max-w-sm lg:ml-auto lg:mr-0"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#C8A25A]/40 bg-[#311E16] p-5 shadow-xl">
                <div className="relative flex aspect-[4/4.4] flex-col items-center justify-between overflow-hidden rounded-xl border border-[#C8A25A]/30 bg-gradient-to-b from-[#3A241A] to-[#23150F] p-6 text-center">
                  <span className="rounded-full border border-[#C8A25A]/40 bg-[#23150F]/80 px-3 py-1 text-[11px] font-semibold text-[#C8A25A]">
                    {isHindi ? "प्रमुख वास्तु एवं अंक परामर्शदाता" : "Principal Consultant"}
                  </span>

                  {/* Architectural Portrait Monogram & Silhouette Slot */}
                  <div className="my-2 flex flex-col items-center">
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#C8A25A]/65 bg-[#23150F]">
                      <div className="absolute inset-2 rounded-full border border-dashed border-[#C8A25A]/40" />
                      <svg
                        viewBox="0 0 96 96"
                        aria-hidden="true"
                        className="h-20 w-20 text-[#C8A25A]"
                      >
                        <circle cx="48" cy="34" r="15" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        <path
                          d="M22 80c3-15 14-24 26-24s23 9 26 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="w-full border-t border-[#C8A25A]/25 pt-3.5">
                    <p className="font-display text-xl font-bold text-[#FAF8F5]">
                      {siteConfig.practitionerName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#E5DBC9]">
                      {studioLocation}
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* 4-Item Bottom Credential Bar */}
        <div className="relative z-10 border-t border-[#C8A25A]/25 bg-[#1B100B]/70">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-3 px-4 py-4 sm:px-6 md:grid-cols-4 lg:px-8">
            {heroCredentials.map((cred) => (
              <div key={cred.en} className="flex items-center gap-2 text-xs font-semibold text-[#FAF8F5] sm:text-sm">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A25A]" aria-hidden="true" />
                <span>{isHindi ? cred.hi : cred.en}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Choose Your Path (01 Home, 02 Business, 03 Factory -> /consultation) */}
      <section
        data-testid="home-band-paths"
        className="border-b border-[#E6DFD3] bg-[#FAF8F5]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E6DFD3] pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2
                className={`font-display text-2xl font-bold text-[#23150F] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi ? "अपना परामर्श मार्ग चुनें" : "Choose Your Path"}
              </h2>
              <p className={`mt-2 text-sm text-[#55443B] sm:text-base ${bodySpacing}`}>
                {isHindi
                  ? "आवासीय घर, व्यावसायिक कार्यस्थल या औद्योगिक प्लांट — अपनी संपत्ति के अनुरूप समर्पित वास्तु परामर्श चुनें।"
                  : "Dedicated non-demolition Vastu assessments tailored to how your space operates."}
              </p>
            </div>
            <Link
              href="/consultation"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-[#6E1D1B] hover:underline"
            >
              <span>{isHindi ? "सभी परामर्श पैकेज देखें" : "Compare all consultation tiers"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {consultationPaths.map((path) => {
              const Icon = path.icon;
              return (
                <Link
                  key={path.num}
                  href={path.href}
                  className="editorial-surface group flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#6E1D1B] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-3.5">
                      <span className="tabular-nums font-display text-lg font-bold text-[#6E1D1B]">
                        {path.num}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A25A]/45 bg-[#FAF8F5] text-[#6E1D1B]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-display text-2xl font-bold text-[#23150F] group-hover:text-[#6E1D1B] ${subheadingSpacing}`}
                    >
                      {isHindi ? path.titleHi : path.titleEn}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#6E5B50]">
                      {isHindi ? path.subtitleHi : path.subtitleEn}
                    </p>
                    <p className={`mt-3 text-sm text-[#55443B] ${bodySpacing}`}>
                      {isHindi ? path.detailHi : path.detailEn}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center justify-between border-t border-[#E6DFD3] pt-4 text-xs font-bold text-[#6E1D1B] sm:text-sm">
                    <span>{isHindi ? path.ctaHi : path.ctaEn}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: About Manish Gupta + 4-Pillar Approach */}
      <section
        data-testid="home-band-about"
        className="border-b border-[#E6DFD3] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
            <div>
              <p className="text-xs font-bold text-[#6E1D1B]">
                {isHindi ? "परामर्शदाता परिचय एवं दृष्टिकोण" : "About the Consultant"}
              </p>
              <h2
                className={`mt-2 font-display text-2xl font-bold text-[#23150F] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi
                  ? "मनीष गुप्ता — इंजीनियरिंग दृष्टि और शास्त्रीय वास्तु का शांत संगम"
                  : "Manish Gupta — Engineering precision meets classical Vastu clarity"}
              </h2>
              <p className={`mt-4 text-sm text-[#55443B] sm:text-base ${bodySpacing}`}>
                {isHindi
                  ? "जोधपुर से 12+ वर्षों के अभ्यास में मनीष गुप्ता ने सिविल इंजीनियरिंग की संरचनात्मक समझ, 45-देवता वास्तु शास्त्र, वैदिक अंक ज्योतिष और प्रमाणित NLP कोचिंग को एक स्पष्ट लक्ष्य से जोड़ा है — परिवारों व उद्यमियों को बिना भय और बिना दीवार तोड़े सटीक समाधान देना।"
                  : "With a background in Civil Engineering, over 12 years of field practice from Jodhpur, and training as a Certified NLP Coach, Manish Gupta approaches every floor plan as an actionable spatial system—helping families, business owners, and industrialists align their premises without costly structural changes."}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#6E1D1B] px-5 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D]"
                >
                  <span>{isHindi ? "पूर्ण परिचय व कार्यप्रणाली पढ़ें" : "Read full profile & methodology"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {approachPillars.map((pillar) => (
                <article
                  key={pillar.titleEn}
                  className="rounded-2xl border border-[#E6DFD3] bg-[#FAF8F5] p-5"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                    <h3 className={`font-display text-lg font-bold text-[#23150F] ${subheadingSpacing}`}>
                      {isHindi ? pillar.titleHi : pillar.titleEn}
                    </h3>
                  </div>
                  <p className={`mt-2 text-xs text-[#55443B] sm:text-sm ${bodySpacing}`}>
                    {isHindi ? pillar.detailHi : pillar.detailEn}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Numerology Consultations (Personal vs. Business 2-card split -> /numerology) */}
      <section
        data-testid="home-band-numerology"
        className="border-b border-[#E6DFD3] bg-[#FAF8F5]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E6DFD3] pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2
                className={`font-display text-2xl font-bold text-[#23150F] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi ? "वैदिक अंक ज्योतिष परामर्श" : "Numerology Consultations"}
              </h2>
              <p className={`mt-2 text-sm text-[#55443B] sm:text-base ${bodySpacing}`}>
                {isHindi
                  ? "जन्मतिथि, नाम और भवन/ऑफिस अंक के ग्रह सामंजस्य द्वारा व्यक्तिगत निर्णय एवं व्यावसायिक स्थिरता।"
                  : "Align birth numbers, naming, and property identifiers with your spatial Vastu layout."}
              </p>
            </div>
            <Link
              href="/numerology"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-[#6E1D1B] hover:underline"
            >
              <span>{isHindi ? "अंक ज्योतिष कैलकुलेटर व पोर्टल" : "Open Numerology Workbench"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* Personal Numerology */}
            <article className="editorial-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A25A]/55 bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#6E1D1B]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {isHindi ? "व्यक्तिगत मार्गदर्शन" : "Personal"}
                </span>
                <h3 className={`mt-4 font-display text-2xl font-bold text-[#23150F] ${subheadingSpacing}`}>
                  {isHindi ? "व्यक्तिगत अंक ज्योतिष" : "Personal Numerology"}
                </h3>
                <p className={`mt-2.5 text-sm text-[#55443B] ${bodySpacing}`}>
                  {isHindi
                    ? "मूलांक व भाग्यांक विश्लेषण, नाम संतुलन, व्यक्तिगत वर्ष चक्र और आपके घर/फ्लैट नंबर व मुख्य द्वार दिशा का समन्वय।"
                    : "In-depth Moolank & Bhagyank reading, personal year timing, name spelling balance, and compatibility with your home or flat number."}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#23150F] sm:text-sm">
                  {[
                    {
                      en: "Birth-chart driver & destiny planetary mapping",
                      hi: "जन्मतिथि से मूलांक-भाग्यांक एवं स्वामी ग्रह विश्लेषण",
                    },
                    {
                      en: "House/flat number & Universal 32-Pada entrance check",
                      hi: "मकान/फ्लैट नंबर एवं 32-पद मुख्य द्वार सामंजस्य",
                    },
                  ].map((pt) => (
                    <li key={pt.en} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                      <span>{isHindi ? pt.hi : pt.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E6DFD3] pt-4">
                <Link
                  href="/numerology#personal-numerology"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#6E1D1B] px-5 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D]"
                >
                  <span>{isHindi ? "व्यक्तिगत अंक परामर्श देखें" : "Explore Personal Numerology"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Business Numerology */}
            <article className="editorial-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A25A]/55 bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#6E1D1B]">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isHindi ? "व्यावसायिक मार्गदर्शन" : "Business"}
                </span>
                <h3 className={`mt-4 font-display text-2xl font-bold text-[#23150F] ${subheadingSpacing}`}>
                  {isHindi ? "व्यावसायिक अंक ज्योतिष" : "Business Numerology"}
                </h3>
                <p className={`mt-2.5 text-sm text-[#55443B] ${bodySpacing}`}>
                  {isHindi
                    ? "कंपनी या ब्रांड नामकरण, साझेदारों के अंकों का मिलान, ऑफिस/दुकान नंबर और संस्थापक के कार्य-केबिन दिशा का निर्धारण।"
                    : "Company and brand naming alignment, co-founder number synergy, commercial unit compatibility, and founder cabin zoning."}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#23150F] sm:text-sm">
                  {[
                    {
                      en: "Brand & trade-name Chaldean resonance with founder DOB",
                      hi: "संस्थापक जन्मतिथि के साथ ब्रांड व फर्म नाम का समन्वय",
                    },
                    {
                      en: "Office/shop number tuning without changing address",
                      hi: "पता बदले बिना ऑफिस/दुकान अंक एवं प्रवेश संतुलन",
                    },
                  ].map((pt) => (
                    <li key={pt.en} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                      <span>{isHindi ? pt.hi : pt.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E6DFD3] pt-4">
                <Link
                  href="/numerology#business-numerology"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#6E1D1B] bg-[#FFFFFF] px-5 text-sm font-bold text-[#6E1D1B] transition-colors hover:bg-[#6E1D1B] hover:text-[#FAF8F5]"
                >
                  <span>{isHindi ? "व्यावसायिक अंक परामर्श देखें" : "Explore Business Numerology"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Band 5: Free Tools Preview (Home Vastu Score, 45-Devta Compass Finder, Ayadi Calculator, Moolank & Bhagyank -> /tools) */}
      <section
        data-testid="home-band-tools"
        className="border-b border-[#E6DFD3] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,250px)_minmax(0,1fr)] lg:items-center">
            <Link
              href="/tools#devta-mandala"
              aria-label={
                isHindi
                  ? "इंटरैक्टिव 45-देवता कम्पास टूल खोलें"
                  : "Open interactive 45-Devta Compass Finder"
              }
              className="devta-grid-bg mx-auto block w-full max-w-[230px] rounded-2xl border border-[#E6DFD3] bg-[#FAF8F5] p-4 transition-colors hover:border-[#C8A25A]"
            >
              <CompactMandalaMedallion isHindi={isHindi} />
            </Link>

            <div>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold text-[#6E1D1B]">
                    {isHindi ? "निःशुल्क स्व-जांच उपकरण" : "Free Self-Check Utilities"}
                  </p>
                  <h2
                    className={`mt-1.5 font-display text-2xl font-bold text-[#23150F] sm:text-3xl ${subheadingSpacing}`}
                  >
                    {isHindi
                      ? "परामर्श से पहले अपने स्थान की प्रारंभिक जांच करें"
                      : "Explore Free Vastu & Numerology Diagnostic Tools"}
                  </h2>
                </div>
                <Link
                  href="/tools"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-[#6E1D1B] hover:underline"
                >
                  <span>{isHindi ? "सभी निःशुल्क टूल्स खोलें" : "View all free tools"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {freeToolsCards.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      className="group flex flex-col justify-between rounded-2xl border border-[#E6DFD3] bg-[#FAF8F5] p-5 transition-colors hover:border-[#6E1D1B]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8A25A]/50 bg-[#FFFFFF] text-[#6E1D1B]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <ArrowRight
                            className="h-4 w-4 text-[#6E1D1B] transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className={`mt-3.5 font-display text-lg font-bold text-[#23150F] group-hover:text-[#6E1D1B] ${subheadingSpacing}`}>
                          {isHindi ? tool.titleHi : tool.titleEn}
                        </h3>
                        <p className={`mt-1.5 text-xs text-[#55443B] sm:text-sm ${bodySpacing}`}>
                          {isHindi ? tool.descHi : tool.descEn}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: Quiet 2-Card Editorial Strip for Remedies & Learning (Shop & Academy — no product grids or pricing walls) */}
      <section
        data-testid="home-band-remedies-learning"
        className="border-b border-[#E6DFD3] bg-[#FAF8F5]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/shop/all"
              className="editorial-surface group flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#6E1D1B] sm:p-7"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#6E1D1B]">
                  <Compass className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                  <span>{isHindi ? "गैर-तोड़फोड़ वास्तु उपाय" : "Remedies"}</span>
                </div>
                <h2 className={`mt-2.5 font-display text-2xl font-bold text-[#23150F] group-hover:text-[#6E1D1B] ${subheadingSpacing}`}>
                  {isHindi ? "प्रामाणिक वास्तु उपाय स्टोर" : "Sacred Remedies Shop"}
                </h2>
                <p className={`mt-2 text-sm text-[#55443B] ${bodySpacing}`}>
                  {isHindi
                    ? "परामर्श में सुझाए जाने वाले शुद्ध वर्जिन पीतल की मूर्तियां, 3D मेरू श्री यंत्र, पंचधातु रॉड और बिना तोड़फोड़ दहलीज धातु पट्टियां।"
                    : "Pure virgin brass idols, 3D Meru yantras, panchdhatu anchors, and flush metal barrier strips used in non-demolition spatial balancing."}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#6E1D1B]">
                <span>{isHindi ? "उपाय संग्रह देखें" : "Browse Sacred Remedies"}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/academy"
              className="editorial-surface group flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#6E1D1B] sm:p-7"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#6E1D1B]">
                  <GraduationCap className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                  <span>{isHindi ? "लाइव प्रशिक्षण एवं अध्ययन" : "Learning"}</span>
                </div>
                <h2 className={`mt-2.5 font-display text-2xl font-bold text-[#23150F] group-hover:text-[#6E1D1B] ${subheadingSpacing}`}>
                  {isHindi ? "वास्तु एवं अंक ज्योतिष अकादमी" : "Vastu & Numerology Academy"}
                </h2>
                <p className={`mt-2 text-sm text-[#55443B] ${bodySpacing}`}>
                  {isHindi
                    ? "मनीष गुप्ता के मार्गदर्शन में आधारभूत वास्तु शास्त्र, व्यावहारिक ज्योतिष व अंक ज्योतिष तथा एस्ट्रो-वास्तु नक्शा विश्लेषण के संरचित लाइव बैच।"
                    : "Structured live cohorts led by Manish Gupta covering foundational Vastu geometry, Vedic Numerology, and applied Astro-Vastu casework."}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#6E1D1B]">
                <span>{isHindi ? "पाठ्यक्रम विवरण देखें" : "Explore Academy Curriculum"}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Band 7: 01–04 Process Stepper */}
      <section
        data-testid="home-band-process"
        className="border-b border-[#E6DFD3] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E6DFD3] pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2
                className={`font-display text-2xl font-bold text-[#23150F] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi ? "परामर्श प्रक्रिया (01–04)" : "How a Consultation Works"}
              </h2>
              <p className={`mt-2 text-sm text-[#55443B] sm:text-base ${bodySpacing}`}>
                {isHindi
                  ? "प्रारंभिक नक्शा साझा करने से लेकर 48–72 घंटे में लिखित समाधान रिपोर्ट तक स्पष्ट क्रम।"
                  : "A calm, structured four-step workflow from floor-plan intake to your written action plan."}
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-[#6E1D1B] hover:underline"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{isHindi ? "ब्लॉग व अध्ययन लेख पढ़ें" : "Read Methodology Articles"}</span>
            </Link>
          </div>

          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-[#E6DFD3] bg-[#FAF8F5] p-6"
              >
                <div>
                  <span className="tabular-nums inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#6E1D1B] px-2.5 font-display text-sm font-bold text-[#FAF8F5]">
                    {step.num}
                  </span>
                  <h3 className={`mt-4 font-display text-lg font-bold text-[#23150F] ${subheadingSpacing}`}>
                    {isHindi ? step.titleHi : step.titleEn}
                  </h3>
                  <p className={`mt-2 text-xs text-[#55443B] sm:text-sm ${bodySpacing}`}>
                    {isHindi ? step.detailHi : step.detailEn}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Band 8: Client Reviews (flows directly into Band 9 Deep Maroon Booking CTA + Dark Espresso Footer) */}
      <section
        data-testid="home-band-reviews"
        className="bg-[#FAF8F5]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E6DFD3] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2
                className={`font-display text-2xl font-bold text-[#23150F] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi ? "ग्राहकों के अनुभव" : "Client Reviews"}
              </h2>
              <p className={`mt-1.5 text-sm text-[#55443B] ${bodySpacing}`}>
                {isHindi
                  ? "आवासीय, व्यावसायिक एवं औद्योगिक परिसरों में बिना तोड़फोड़ किए गए सुधार।"
                  : "Notes from residential, commercial, and industrial non-demolition engagements."}
              </p>
            </div>
            <p className="text-xs text-[#6E5B50]">
              {isHindi
                ? "परिणाम भवन के नक्शे व अनुप्रयोग के अनुसार भिन्न हो सकते हैं।"
                : "Outcomes vary by floor-plan geometry and consistent implementation."}
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="editorial-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <blockquote className={`text-sm text-[#23150F] sm:text-base ${bodySpacing}`}>
                  “{isHindi ? review.quoteHi : review.quoteEn}”
                </blockquote>

                <figcaption className="mt-6 flex items-center justify-between border-t border-[#E6DFD3] pt-3.5 text-xs">
                  <span className="font-bold text-[#6E1D1B]">
                    {isHindi ? review.authorHi : review.authorEn}
                  </span>
                  <span className="font-medium text-[#6E5B50]">
                    {isHindi ? review.contextHi : review.contextEn}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
