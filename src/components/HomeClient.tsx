"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { DEVTAS_45 } from "@/data/devtas";
import { PRACTICE_VERTICALS } from "@/data/navigation";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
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

/** Lightweight static 3-ring SVG preview of the 45-Devta Mandala for the editorial homepage. */
function CompactMandalaPreviewSvg({ isHindi }: { isHindi: boolean }) {
  const c = 160;
  return (
    <svg
      viewBox="0 0 320 320"
      role="img"
      aria-label={
        isHindi
          ? "45-देवता वास्तु पुरुष मंडल संक्षिप्त पूर्वावलोकन"
          : "45-Devta Vastu Purusha Mandala compact preview"
      }
      className="h-auto w-full select-none"
    >
      <circle cx={c} cy={c} r={154} fill="#FAF7F2" stroke="#E5DEC9" strokeWidth="1" />
      <circle cx={c} cy={c} r={138} fill="none" stroke="#D4A84B" strokeWidth="1" />

      {OUTER_PREVIEW_CELLS.map((cell) => {
        if (!cell.arcDeg) return null;
        const fill = cell.valence === "auspicious" ? "#ECF5F0" : "#FFFFFF";
        const stroke = cell.valence === "auspicious" ? "#13382C" : "#D4A84B";
        return (
          <path
            key={cell.code}
            d={wedgePath(c, c, 98, 134, cell.arcDeg.startDeg, cell.arcDeg.endDeg)}
            fill={fill}
            stroke={stroke}
            strokeOpacity={cell.valence === "auspicious" ? 0.55 : 0.6}
            strokeWidth="0.75"
          />
        );
      })}

      {INNER_PREVIEW_CELLS.map((cell) => {
        if (!cell.arcDeg) return null;
        return (
          <path
            key={cell.code}
            d={wedgePath(c, c, 44, 94, cell.arcDeg.startDeg, cell.arcDeg.endDeg)}
            fill="#FAF2DF"
            stroke="#D4A84B"
            strokeWidth="0.85"
          />
        );
      })}

      <circle cx={c} cy={c} r={40} fill="#13382C" stroke="#D4A84B" strokeWidth="1.5" />
      <text
        x={c}
        y={c - 5}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="9.5"
        fontWeight="700"
        fill="#D4A84B"
      >
        45-DEVTA
      </text>
      <text
        x={c}
        y={c + 9}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="8.5"
        fontWeight="600"
        fill="#FAF7F2"
      >
        {isHindi ? "ब्रह्मस्थान" : "BRAHMA"}
      </text>

      {PREVIEW_CARDINALS.map((m) => {
        const pt = polarToCartesian(c, c, 146, m.deg);
        return (
          <text
            key={m.label}
            x={pt.x}
            y={pt.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="9.5"
            fontWeight="800"
            fill="#13382C"
          >
            {m.label}
          </text>
        );
      })}
    </svg>
  );
}

export function HomeClient() {
  const { locale, openInquiry } = useApp();
  const isHindi = locale === "hi";

  const headingSpacing = isHindi
    ? "leading-[1.35] tracking-normal"
    : "leading-[1.14] tracking-tight";
  const subheadingSpacing = isHindi
    ? "leading-[1.38] tracking-normal"
    : "leading-snug tracking-tight";
  const bodySpacing = isHindi ? "leading-[1.75]" : "leading-relaxed";

  const waUrl = buildWhatsAppUrl(
    `Namaste ${siteConfig.practitionerName}, I would like a non-demolition Vastu / Numerology consultation (${siteConfig.city}).`,
  );

  const triggerInquiryFallback = () =>
    openInquiry(
      isHindi ? "परामर्श पूछताछ विवरण" : "Consultation Inquiry",
      `Namaste ${siteConfig.practitionerName} (${siteConfig.city}), I would like a non-demolition Vastu / Numerology assessment.`,
    );

  const scopeLedger = [
    {
      keyEn: "Practice Scope",
      keyHi: "परामर्श कार्यक्षेत्र",
      valEn: "Residences · Commercial Offices · Industrial Plants",
      valHi: "आवास · व्यावसायिक परिसर · औद्योगिक प्लांट",
    },
    {
      keyEn: "Formats",
      keyHi: "माध्यम",
      valEn: `Online Video (All India) & ${siteConfig.city} Studio`,
      valHi: `ऑनलाइन वीडियो (संपूर्ण भारत) एवं ${siteConfig.city} स्टूडियो`,
    },
    {
      keyEn: "Written Dossier",
      keyHi: "लिखित रिपोर्ट",
      valEn: "48 Hrs (48–72 Hrs Industrial CAD)",
      valHi: "48 घंटे (औद्योगिक CAD: 48–72 घंटे)",
    },
    {
      keyEn: "Engagement",
      keyHi: "प्रवेश विकल्प",
      valEn: "Audits from ₹2,100 · Zero-Login Spatial Tools",
      valHi: "₹2,100 से परामर्श · निःशुल्क स्व-जांच टूल्स",
    },
  ];

  return (
    <div>
      {/* Band 1 (a): Editorial Hero + Scannable Practice Scope Dossier + 1-Line Ethical Strip */}
      <section data-testid="home-band-hero" className="border-b border-[#E5DEC9]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 border-b border-[#D4A84B]/60 pb-2 text-xs font-semibold text-[#56685F] sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                <span>
                  {isHindi
                    ? `${siteConfig.practitionerName} · ${siteConfig.city}, राजस्थान · वास्तु एवं वैदिक अंक ज्योतिष`
                    : `${siteConfig.practitionerName} · ${siteConfig.city}, ${siteConfig.region} · Vastu Shastra & Vedic Numerology`}
                </span>
              </p>

              <h1
                className={`mt-5 font-display text-3xl font-bold text-[#13382C] sm:text-5xl ${headingSpacing}`}
              >
                {isHindi
                  ? "बिना एक भी दीवार तोड़े अपने घर, ऑफिस और फैक्ट्री का वास्तु संतुलित करें"
                  : "Align Your Home, Office & Factory Without Breaking a Single Wall"}
              </h1>

              <p
                className={`mt-5 max-w-[58ch] text-base text-[#3D5248] sm:text-lg ${bodySpacing}`}
              >
                {isHindi
                  ? "शास्त्रीय 45-देवता ऊर्जा मानचित्रण, सार्वभौमिक 32-पद प्रवेश नियम, 16-ज़ोन पंच तत्व और वैदिक अंक ज्योतिष पर आधारित शांत, लिखित मार्गदर्शन।"
                  : "Classical 45-Devta geometry, Universal 32-Pada entrance precedence, 16-zone Panch Tatva balance, and Vedic Numerology—delivered as calm, actionable blueprints."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/consultation"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#C26D2D] px-6 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#A6551B]"
                >
                  <span>{isHindi ? "परामर्श बुक करें" : "Book Consultation"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                    <span>{isHindi ? "WhatsApp संदेश" : "WhatsApp Inquiry"}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={triggerInquiryFallback}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                    <span>{isHindi ? "परामर्श विवरण भेजें" : "Send Inquiry Brief"}</span>
                  </button>
                )}

                <Link
                  href="/about"
                  className="inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-semibold text-[#13382C] underline decoration-[#D4A84B] underline-offset-4 hover:text-[#C26D2D]"
                >
                  <span>{isHindi ? "कार्यप्रणाली व परिचय" : "About the Practice"}</span>
                </Link>
              </div>
            </div>

            {/* Scannable Engagement & Credential Dossier Card */}
            <aside className="editorial-surface rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#E5DEC9] pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A84B] bg-[#13382C] font-display text-lg font-bold text-[#D4A84B]">
                    MG
                  </div>
                  <div className="min-w-0">
                    <h2 className={`font-display text-xl font-bold text-[#13382C] ${subheadingSpacing}`}>
                      {siteConfig.practitionerName}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-[#56685F]">
                      {isHindi
                        ? `${siteConfig.taglineHi} · ${siteConfig.city}`
                        : `${siteConfig.taglineEn} · ${siteConfig.city}`}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#D4A84B]/70 bg-[#FAF7F2] px-3 py-1 text-xs font-bold text-[#13382C]">
                  {isHindi ? "10+ वर्ष अनुभव" : "10+ Yrs Tenure"}
                </span>
              </div>

              {/* Scannable 1px Hairline Scope Ledger */}
              <dl className="divide-y divide-[#E5DEC9] text-xs sm:text-sm">
                {scopeLedger.map((row) => (
                  <div
                    key={row.keyEn}
                    className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <dt className="shrink-0 font-semibold text-[#56685F]">
                      {isHindi ? row.keyHi : row.keyEn}
                    </dt>
                    <dd className={`font-semibold text-[#13382C] sm:text-right ${bodySpacing}`}>
                      {isHindi ? row.valHi : row.valEn}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-[#E5DEC9] pt-4 text-center">
                {[
                  { val: "1,000+", en: "Sites Guided", hi: "परिसर मार्गदर्शन" },
                  { val: "45-Devta", en: "Grid Mapping", hi: "मंडल मानचित्रण" },
                  { val: "0%", en: "Wall Demolition", hi: "दीवार तोड़फोड़" },
                ].map((metric) => (
                  <div
                    key={metric.en}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-2 py-2.5"
                  >
                    <p className="tabular-nums font-display text-lg font-bold text-[#13382C] sm:text-xl">
                      {metric.val}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#56685F]">
                      {isHindi ? metric.hi : metric.en}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>

        {/* 1-Line Ethical Promise Strip */}
        <div
          data-testid="home-ethical-strip"
          className="border-t border-[#E5DEC9] bg-[#FFFFFF]"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-4 py-3.5 text-center text-xs font-semibold text-[#13382C] sm:px-6 sm:text-sm lg:px-8">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#C26D2D]" aria-hidden="true" />
            <p className={bodySpacing}>
              {isHindi
                ? "नैतिक अभ्यास संकल्प — न भय-आधारित सलाह, न किसी दीवार की तोड़फोड़; 48–72 घंटे में पारदर्शी लिखित वास्तु समाधान।"
                : "No fear-selling. No structural demolition. Transparent written floor-plan remedies within 48–72 hours."}
            </p>
          </div>
        </div>
      </section>

      {/* Band 2 (b): 5-Vertical Cards Linking to Dedicated Routes */}
      <section
        id="verticals"
        data-testid="home-band-verticals"
        className="border-b border-[#E5DEC9]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E5DEC9] pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2
                className={`font-display text-2xl font-bold text-[#13382C] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi ? "अभ्यास के पाँच मुख्य स्तंभ" : "Five Practice Verticals"}
              </h2>
              <p className={`mt-2 text-sm text-[#3D5248] sm:text-base ${bodySpacing}`}>
                {isHindi
                  ? "प्रत्येक विषय के समर्पित कार्यक्षेत्र में प्रवेश करें — निःशुल्क कैलकुलेटर, अंक ज्योतिष, परामर्श, उपाय स्टोर और अकादमी।"
                  : "Focused workspaces for spatial diagnostics, Vedic Numerology, 1-on-1 audits, authentic metallurgy, and live certification."}
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-xs font-bold text-[#9A4D16] hover:underline sm:text-sm"
            >
              <span>{isHindi ? "ज्ञान केंद्र अध्याय →" : "Knowledge Centre Monographs →"}</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRACTICE_VERTICALS.map((vertical, idx) => (
              <Link
                key={vertical.id}
                href={vertical.href}
                className="editorial-surface group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#13382C] sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E5DEC9] pb-2.5 text-xs font-bold">
                    <span className="tabular-nums font-display text-sm text-[#C26D2D]">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-[#56685F]">
                      {isHindi
                        ? vertical.badgeHi.split("·")[1]?.trim() ?? vertical.badgeHi
                        : vertical.badgeEn.split("·")[1]?.trim() ?? vertical.badgeEn}
                    </span>
                  </div>
                  <h3
                    className={`mt-3.5 font-display text-lg font-bold text-[#13382C] group-hover:text-[#C26D2D] ${subheadingSpacing}`}
                  >
                    {isHindi ? vertical.labelHi : vertical.labelEn}
                  </h3>
                  <p className={`mt-2 text-xs text-[#3D5248] sm:text-sm ${bodySpacing}`}>
                    {isHindi ? vertical.summaryHi : vertical.summaryEn}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center justify-between border-t border-[#E5DEC9] pt-3.5 text-xs font-bold text-[#13382C]">
                  <span>{isHindi ? vertical.ctaHi : vertical.ctaEn}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#C26D2D] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3 (c): Compact 45-Devta Mandala Preview Linking to /tools#devta-mandala */}
      <section
        data-testid="home-band-mandala"
        className="border-b border-[#E5DEC9] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,310px)_minmax(0,1fr)] lg:items-center lg:gap-14">
            <Link
              href="/tools#devta-mandala"
              aria-label={
                isHindi
                  ? "इंटरैक्टिव 45-देवता मंडल चक्र खोलें"
                  : "Open interactive 45-Devta Mandala Chakra"
              }
              className="devta-grid-bg mx-auto block w-full max-w-[270px] rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 transition-colors hover:border-[#D4A84B] sm:max-w-[300px]"
            >
              <CompactMandalaPreviewSvg isHindi={isHindi} />
            </Link>

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A4D16]">
                <Compass className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
                <span>
                  {isHindi
                    ? "शास्त्रीय स्थानिक ज्यामिति · 81-पद परमशायिका ग्रिड"
                    : "Classical Spatial Geometry · 81-Pada Paramasayika Grid"}
                </span>
              </span>

              <h2
                className={`mt-2.5 font-display text-2xl font-bold text-[#13382C] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi
                  ? "45-देवता वास्तु पुरुष मंडल"
                  : "The 45-Devta Vastu Purusha Mandala"}
              </h2>

              <p
                className={`mt-3.5 max-w-[62ch] text-sm text-[#3D5248] sm:text-base ${bodySpacing}`}
              >
                {isHindi
                  ? "प्रत्येक भवन के ज्यामितीय केंद्र (ब्रह्मस्थान) से 3 संकेंद्रित वलयों का मानचित्रण किया जाता है ताकि मुख्य द्वार की सार्वभौमिक 32-पद शुभता और तत्व संतुलन की पुष्टि हो सके।"
                  : "Every floor plan is calibrated from its geometric centroid (Brahmasthan) across three concentric rings to verify Universal 32-Pada entrance valence and elemental balance before advising any remedy."}
              </p>

              {/* Scannable 3-Ring Structural Ledger */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    ringEn: "Ring 0 · Center",
                    ringHi: "वलय 0 · केंद्र",
                    specEn: "1 Brahma Bindu (C1)",
                    specHi: "1 ब्रह्म बिंदु (C1)",
                  },
                  {
                    ringEn: "Ring 1 · Inner",
                    ringHi: "वलय 1 · आंतरिक",
                    specEn: "12 Core Devta Sectors",
                    specHi: "12 आंतरिक देव क्षेत्र",
                  },
                  {
                    ringEn: "Ring 2 · Perimeter",
                    ringHi: "वलय 2 · बाहरी परिधि",
                    specEn: "32 Entrance Padas (11.25°)",
                    specHi: "32 प्रवेश पद (11.25°)",
                  },
                ].map((item) => (
                  <div
                    key={item.ringEn}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-4 py-3"
                  >
                    <p className="text-[11px] font-semibold text-[#56685F]">
                      {isHindi ? item.ringHi : item.ringEn}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-[#13382C]">
                      {isHindi ? item.specHi : item.specEn}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  href="/tools#devta-mandala"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E]"
                >
                  <span>
                    {isHindi
                      ? "इंटरैक्टिव 45-देवता चक्र खोलें"
                      : "Explore Interactive 45-Devta Mandala"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4 (d): 3 Concise Bilingual Client Reviews */}
      <section data-testid="home-band-reviews" className="border-b border-[#E5DEC9]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E5DEC9] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2
                className={`font-display text-2xl font-bold text-[#13382C] sm:text-3xl ${subheadingSpacing}`}
              >
                {isHindi ? "ग्राहकों के संक्षिप्त अनुभव" : "Client Reflections"}
              </h2>
              <p className={`mt-1.5 text-sm text-[#3D5248] ${bodySpacing}`}>
                {isHindi
                  ? "आवासीय, व्यावसायिक एवं औद्योगिक परिसरों में बिना तोड़फोड़ किए गए सुधार।"
                  : "Concise notes from residential, commercial, and industrial non-demolition engagements."}
              </p>
            </div>
            <p className="text-xs text-[#56685F]">
              {isHindi
                ? "परिणाम भवन के नक्शे व अनुप्रयोग के अनुसार भिन्न हो सकते हैं।"
                : "Outcomes vary by site layout and consistent implementation."}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="editorial-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <blockquote className={`text-sm text-[#13382C] sm:text-base ${bodySpacing}`}>
                  “{isHindi ? review.quoteHi : review.quoteEn}”
                </blockquote>

                <figcaption className="mt-6 flex items-center justify-between border-t border-[#E5DEC9] pt-3.5 text-xs">
                  <span className="font-bold text-[#13382C]">
                    {isHindi ? review.authorHi : review.authorEn}
                  </span>
                  <span className="font-medium text-[#56685F]">
                    {isHindi ? review.contextHi : review.contextEn}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Band 5 (e): Closing Booking CTA */}
      <section data-testid="home-band-cta">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-2xl border border-[#D4A84B] bg-[#13382C] p-7 text-[#FAF7F2] sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2
                  className={`font-display text-2xl font-bold text-[#FAF7F2] sm:text-3xl ${subheadingSpacing}`}
                >
                  {isHindi
                    ? "बिना तोड़फोड़ नक्शा एवं वास्तु परामर्श बुक करें"
                    : "Begin With a Calm, Non-Demolition Floor-Plan Review"}
                </h2>
                <p className={`mt-2.5 text-sm text-[#FAF7F2]/85 sm:text-base ${bodySpacing}`}>
                  {isHindi
                    ? "संपूर्ण भारत में ऑनलाइन वीडियो या जोधपुर स्टूडियो में व्यक्तिगत परामर्श · हिंदी व English · ₹2,100 से प्रारंभ (48–72 घंटे में लिखित रिपोर्ट)।"
                    : "Online video across India or in-person in Jodhpur · English & हिंदी · Consultations from ₹2,100 with a 48–72 hour written report."}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-[#FAF7F2]/90">
                  <span className="rounded-lg border border-[#FAF7F2]/20 bg-[#1E4D3E] px-3 py-1">
                    {isHindi ? "आवासीय व व्यावसायिक: 48 घंटे" : "Residential & Commercial: 48 Hrs"}
                  </span>
                  <span className="rounded-lg border border-[#FAF7F2]/20 bg-[#1E4D3E] px-3 py-1">
                    {isHindi ? "औद्योगिक फैक्ट्री CAD: 48–72 घंटे" : "Industrial Factory CAD: 48–72 Hrs"}
                  </span>
                  <span className="rounded-lg border border-[#FAF7F2]/20 bg-[#1E4D3E] px-3 py-1">
                    {isHindi ? "शून्य तोड़फोड़ नीति" : "Zero Structural Demolition"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/consultation"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-6 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#A6551B]"
                >
                  <span>{isHindi ? "परामर्श पैकेज व बुकिंग" : "Compare Tiers & Book"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#D4A84B]/60 bg-[#1E4D3E] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#265D4B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                    <span>{isHindi ? "WhatsApp संपर्क" : "WhatsApp Desk"}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={triggerInquiryFallback}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#D4A84B]/60 bg-[#1E4D3E] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#265D4B] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                    <span>{isHindi ? "परामर्श विवरण भेजें" : "Send Inquiry Brief"}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
