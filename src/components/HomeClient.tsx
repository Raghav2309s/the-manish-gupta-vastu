"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Factory,
  GraduationCap,
  Hash,
  Home,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { CompassHero } from "@/components/CompassHero";
import { RemedyCard } from "@/components/RemedyCard";
import { GuidedSelector } from "@/components/GuidedSelector";
import { PanchangStrip } from "@/components/PanchangStrip";
import {
  ACADEMY_TIERS,
  CASE_STUDIES,
  CONSULTATION_SERVICES,
  REMEDY_PRODUCTS,
} from "@/data/catalog";
import { VASTU_GUIDES } from "@/data/guides";
import { PRACTICE_VERTICALS } from "@/data/navigation";
import { NUMEROLOGY_PROFILES } from "@/lib/vastu-math";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function HomeClient() {
  const { locale, openInquiry } = useApp();
  const featuredProducts = REMEDY_PRODUCTS.filter((p) => p.featured);
  const featuredGuides = VASTU_GUIDES.slice(0, 3);
  const numerologyGuide = VASTU_GUIDES.find((g) => g.category === "Vedic Numerology");
  const knowledgePreview = numerologyGuide
    ? [VASTU_GUIDES[0], numerologyGuide, VASTU_GUIDES[2]]
    : featuredGuides;

  const waHeroUrl = buildWhatsAppUrl(
    `Namaste ${siteConfig.practitionerName}, I would like a non-demolition Vastu / Numerology consultation (${siteConfig.city}).`,
  );

  const coreServices = CONSULTATION_SERVICES.filter((s) =>
    ["residential-review", "commercial-audit", "industrial-factory-vastu"].includes(s.id),
  );

  const numerologyProfiles = Object.values(NUMEROLOGY_PROFILES).sort(
    (a, b) => a.number - b.number,
  );

  return (
    <div className="divide-y divide-[#E5DEC9]">
      {/* 1. Hero & Non-Demolition Sanctuary Promise + Interactive Chakra Explorer */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:flex lg:min-h-[calc(100dvh-11rem)] lg:items-center lg:px-8 lg:py-12">
        <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#13382C] sm:text-5xl">
              {locale === "hi"
                ? "बिना एक भी दीवार तोड़े अपने घर, ऑफिस और फैक्ट्री का वास्तु संतुलित करें"
                : "Align Your Home, Office & Factory Without Breaking a Single Wall"}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D5248] sm:text-lg">
              {locale === "hi"
                ? `${siteConfig.practitionerName} (${siteConfig.city}) द्वारा 45-देवता ऊर्जा मंडल, 16-ज़ोन पंच तत्व और वैदिक अंक ज्योतिष पर आधारित व्यावहारिक आवासीय, व्यावसायिक व औद्योगिक समाधान।`
                : `Led by ${siteConfig.practitionerName} (${siteConfig.city}). Practical Residential, Commercial, and Industrial & Factory Vastu integrated with classical 45-Devta geometry and Vedic Numerology.`}
            </p>

            {/* Primary Action CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/consultation"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#A6551B]"
              >
                <span>{locale === "hi" ? "परामर्श बुक करें" : "Book Consultation"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {waHeroUrl ? (
                <a
                  href={waHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                  <span>{locale === "hi" ? "WhatsApp संदेश" : "WhatsApp Inquiry"}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openInquiry(
                      locale === "hi" ? "परामर्श पूछताछ विवरण" : "Consultation Inquiry",
                      `Namaste ${siteConfig.practitionerName} (${siteConfig.city}), I would like a non-demolition Vastu / Numerology assessment.`,
                    )
                  }
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                  <span>{locale === "hi" ? "परामर्श विवरण भेजें" : "Send Inquiry Brief"}</span>
                </button>
              )}

              <Link
                href="/numerology"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#13382C] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#13382C] transition-colors hover:bg-[#13382C] hover:text-[#FAF7F2]"
              >
                <Hash className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
                <span>{locale === "hi" ? "वैदिक अंक ज्योतिष" : "Explore Numerology"}</span>
              </Link>
            </div>

            {/* Verified Practitioner Summary */}
            <div className="mt-7 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A84B] bg-[#13382C] font-display text-lg font-bold text-[#D4A84B] sm:h-14 sm:w-14 sm:text-xl">
                    MG
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href="/about"
                        className="font-display text-lg font-bold text-[#13382C] hover:text-[#C26D2D]"
                      >
                        {siteConfig.practitionerName}
                      </Link>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#13382C]">
                        <ShieldCheck className="h-3 w-3 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                        Verified Practitioner
                      </span>
                    </div>
                    <p className="mt-1 flex items-start gap-1.5 text-xs font-medium text-[#3D5248] sm:items-center">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C26D2D] sm:mt-0"
                        aria-hidden="true"
                      />
                      <span>
                        {siteConfig.city} · 10+ Yrs Practice · 45-Devta & Numerology · Zero Demolition
                      </span>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#C26D2D]">
                  48-Hr Report Turnaround
                </span>
              </div>
            </div>
          </div>

          <CompassHero />
        </div>
      </section>

      {/* 2. Five Practice Verticals Navigator */}
      <section id="verticals" data-testid="five-verticals-nav" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#13382C]">
                {locale === "hi"
                  ? "अभ्यास के 5 मुख्य स्तंभ"
                  : "Five Practice Verticals — Choose Your Path"}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#3D5248]">
                {locale === "hi"
                  ? "निःशुल्क वास्तु निदान, वैदिक अंक ज्योतिष, व्यक्तिगत परामर्श, शुद्ध धातु उपाय और प्रमाणन अकादमी।"
                  : "Navigate directly across Vastu & Astro-Vastu diagnostics, Vedic Numerology, 1-on-1 Consultations, Authentic Remedies, and Live Certification."}
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
            >
              <span>{locale === "hi" ? "ज्ञान केंद्र भी देखें" : "Visit Knowledge Centre"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRACTICE_VERTICALS.map((vertical) => (
              <Link
                key={vertical.id}
                href={vertical.href}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 transition-colors hover:border-[#13382C]"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#9A4D16]">
                    {locale === "hi" ? vertical.badgeHi : vertical.badgeEn}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#13382C]">
                    {locale === "hi" ? vertical.labelHi : vertical.labelEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3D5248]">
                    {locale === "hi" ? vertical.summaryHi : vertical.summaryEn}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#13382C]">
                  <span>{locale === "hi" ? vertical.ctaHi : vertical.ctaEn}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vertical 01: Vastu & Astro-Vastu (Philosophy, Gita Anchor & Spatial Calculators) */}
      <section id="vastu-astro-vastu" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-[#9A4D16]">
              {locale === "hi"
                ? "स्तंभ 01 · वास्तु एवं एस्ट्रो-वास्तु विज्ञान"
                : "Vertical 01 · Vastu & Astro-Vastu"}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "स्थानिक भौतिकी, 45-देवता मंडल एवं निःशुल्क वास्तु टूल्स"
                : "Spatial Physics, 45-Devta Mandala & Diagnostic Calculators"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              {locale === "hi"
                ? "सूर्य-चुंबकीय प्रवाह, 16-ज़ोन पंच तत्व और आयादि षड्वर्ग सूत्रों पर आधारित पारदर्शी स्व-मूल्यांकन।"
                : "Grounded in solar-magnetic zoning, 16-sector Panch Tatva harmony, and classical Ayadi Shadvarga proportions—with zero login required."}
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#13382C] px-4 text-sm font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E]"
          >
            <span>{locale === "hi" ? "सभी वास्तु टूल्स खोलें" : "Open All Vastu Calculators"}</span>
            <ArrowRight className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
          </Link>
        </div>

        {/* Philosophy + Scriptural Anchor Pair */}
        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
            <h3 className="font-display text-xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "स्थानिक भौतिकी के 3 व्यावहारिक आधार"
                : "Three Practical Pillars of Spatial Alignment"}
            </h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5">
                <Sun className="mt-0.5 h-5 w-5 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                <div>
                  <h4 className="font-display text-sm font-bold text-[#13382C]">
                    1. Solar & Thermal Zoning
                  </h4>
                  <p className="mt-0.5 text-xs text-[#3D5248]">
                    Aligning morning East solar intake, thermal Agneya (SE) kitchens/boilers, and grounded South-West mass.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5">
                <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#13382C]" aria-hidden="true" />
                <div>
                  <h4 className="font-display text-sm font-bold text-[#13382C]">
                    2. 16-Zone & 45-Devta Functional Mapping
                  </h4>
                  <p className="mt-0.5 text-xs text-[#3D5248]">
                    Matching human work, machinery, storage, and water utilities across all 16 Panch Tatva sectors and 32 outer Padas.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A84B]" aria-hidden="true" />
                <div>
                  <h4 className="font-display text-sm font-bold text-[#13382C]">
                    3. Non-Invasive Elemental Anchors
                  </h4>
                  <p className="mt-0.5 text-xs text-[#3D5248]">
                    Calibrated virgin brass, copper, aluminium, and color corrections that seal zone clashes without civil demolition.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2]">
            <div>
              <span className="inline-block rounded-md border border-[#D4A84B]/60 px-2.5 py-1 text-xs font-bold text-[#D4A84B]">
                Bhagavad Gita · Chapter 9 · Verse 22
              </span>
              <p className="mt-4 font-display text-xl leading-relaxed text-[#FAF7F2] sm:text-2xl">
                अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।<br />
                तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/85">
                {locale === "hi"
                  ? "निष्ठा, अनुशासन और संतुलित परिवेश के साथ किए गए कर्म जीवन में योग (प्राप्ति) और क्षेम (स्थायित्व) दोनों को पोषित करते हैं।"
                  : "“To those steadfast in devotion and aligned action, I carry what they lack and preserve what they hold.” Spatial discipline supports calm focus without superstition."}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/guides/bhagavad-gita-ch9-v22-spatial-harmony"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#D4A84B] px-3.5 text-xs font-bold text-[#D4A84B] hover:bg-[#1E4D3E]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Read Gita & Spatial Guide</span>
              </Link>
              <Link
                href="/tools#devta-mandala"
                className="inline-flex min-h-10 items-center rounded-xl bg-[#C26D2D] px-3.5 text-xs font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
              >
                Inspect 45-Devta Mandala
              </Link>
            </div>
          </div>
        </div>

        {/* Vastu Calculators Quick Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/tools#devta-mandala",
              title: "45-Devta Mandala Chakra",
              desc: "Radial wheel + 9×9 Paramasayika grid with entrance valence and linked remedies.",
              icon: Compass,
            },
            {
              href: "/tools#zone-color",
              title: "16-Zone Color & Element Tool",
              desc: "Check Bedroom, Kitchen, Toilet, Mandir, or Office placement across 16 zones.",
              icon: Sun,
            },
            {
              href: "/tools#home-scorer",
              title: "60-Second Home Vastu Scorer",
              desc: "8-feature property scan (+12.5 / +6 / 0) with live 5-Element Bar Chart output.",
              icon: BarChart3,
            },
            {
              href: "/tools#ayadi",
              title: "Ayadi Shadvarga Hasta Tool",
              desc: "Aya, Vyaya, Riksh, Yoni, Vara & Tithi proportions from room/plot dimensions.",
              icon: Ruler,
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="flex items-start gap-3 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-4 transition-colors hover:border-[#C26D2D]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] text-[#C26D2D]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#13382C]">{tool.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#3D5248]">{tool.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Vertical 02: Dedicated Vedic Numerology Section */}
      <section
        id="numerology"
        data-testid="home-numerology-section"
        className="bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
            <div>
              <span className="text-xs font-bold text-[#9A4D16]">
                {locale === "hi"
                  ? "स्तंभ 02 · वैदिक अंक ज्योतिष (मूलांक एवं भाग्यांक)"
                  : "Vertical 02 · Vedic Numerology"}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#13382C]">
                {locale === "hi"
                  ? "जन्मतिथि, मकान नंबर और व्यापार नाम का वास्तु समन्वय"
                  : "Moolank, Bhagyank & Property Number Alignment"}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#3D5248]">
                {locale === "hi"
                  ? "एक ही दिशा हर व्यक्ति के लिए समान परिणाम नहीं देती। वैदिक अंक शास्त्र आपके जन्म दिवस (मूलांक) और पूर्ण जन्मतिथि (भाग्यांक) को फ्लैट/फैक्ट्री नंबर, मुख्य प्रवेश पद और कार्य-डेस्क की दिशा से जोड़ता है।"
                  : "A house or office thrives when its directional strengths support the people living or leading inside it. Vedic Ank Jyotish connects your Moolank (Birth Day Root) and Bhagyank (Destiny Sum) with flat/plot numbers, entrance Padas, and brand naming."}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                  <p className="font-display text-base font-bold text-[#13382C]">
                    {locale === "hi" ? "मूलांक व भाग्यांक" : "Birth Root 1–9"}
                  </p>
                  <p className="mt-1 text-xs text-[#3D5248]">
                    {locale === "hi"
                      ? "नवग्रह स्वामी, शुभ मुखी दिशा और सहायक रंग।"
                      : "Navagraha planetary ruler, favorable house facing & supportive shades."}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                  <p className="font-display text-base font-bold text-[#13382C]">
                    {locale === "hi" ? "मकान / ऑफिस अंक" : "House & Unit Sync"}
                  </p>
                  <p className="mt-1 text-xs text-[#3D5248]">
                    {locale === "hi"
                      ? "पता बदले बिना नेमप्लेट और दहलीज संतुलन।"
                      : "Check flat/plot alphanumeric roots (e.g. B-42, 108) with calm doorway tuning."}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                  <p className="font-display text-base font-bold text-[#13382C]">
                    {locale === "hi" ? "व्यापार नाम सामंजस्य" : "Brand & Desk Alignment"}
                  </p>
                  <p className="mt-1 text-xs text-[#3D5248]">
                    {locale === "hi"
                      ? "संस्थापक के भाग्यांक के अनुरूप केबिन व नाम चयन।"
                      : "Synchronize founder desk facing and enterprise naming in a 1-on-1 review."}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/numerology"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-bold text-[#FAF7F2] hover:bg-[#1E4D3E]"
                >
                  <Hash className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                  <span>
                    {locale === "hi"
                      ? "अंक ज्योतिष पोर्टल व कैलकुलेटर खोलें"
                      : "Open Numerology Route & Calculator"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                </Link>
                <Link
                  href="/consultation?package=numerology-alignment"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#C26D2D] bg-[#FFFFFF] px-4 text-sm font-bold text-[#C26D2D] hover:bg-[#C26D2D] hover:text-[#FFFFFF]"
                >
                  <span>
                    {locale === "hi"
                      ? "अंक ज्योतिष परामर्श (₹2,100)"
                      : "Book Numerology Session (₹2,100)"}
                  </span>
                </Link>
              </div>
            </div>

            {/* 1-9 Planetary Quick Matrix Preview */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#13382C]">
                  {locale === "hi" ? "1–9 नवग्रह स्वामी एवं दिशा मानचित्र" : "1–9 Navagraha & Facing Matrix"}
                </h3>
                <Link
                  href="/numerology#numerology-workbench"
                  className="text-xs font-bold text-[#9A4D16] hover:underline"
                >
                  {locale === "hi" ? "अपनी तिथि जांचें →" : "Test Your DOB →"}
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {numerologyProfiles.map((prof) => (
                  <Link
                    key={prof.number}
                    href="/numerology#numerology-workbench"
                    className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-3 transition-colors hover:border-[#C26D2D]"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-xl font-bold text-[#C26D2D]">
                        {prof.number}
                      </span>
                      <span className="text-[10px] font-bold text-[#56685F]">
                        {prof.favorableDirections[0]}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs font-bold text-[#13382C]">
                      {prof.planetEn.split(" ")[0]}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Vertical 03: Consultations (Tiers, Guided Selector, Case Patterns & Flagship Deep Dive) */}
      <section id="consultations" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-[#9A4D16]">
              {locale === "hi" ? "स्तंभ 03 · 1-ऑन-1 परामर्श सेवाएं" : "Vertical 03 · Consultations"}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "आवासीय, व्यावसायिक और औद्योगिक फैक्ट्री वास्तु परामर्श"
                : "Residential, Commercial & Industrial Factory Vastu Audits"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              {locale === "hi"
                ? "घर के नक्शे से लेकर ऑफिस और बड़े फैक्ट्री प्लांट तक 48 घंटे में लिखित बिना तोड़फोड़ समाधान।"
                : "Tailored 45-Devta floor-plan diagnostics and non-demolition corrections across homes, offices, and active manufacturing plants."}
            </p>
          </div>
          <Link
            href="/consultation"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
          >
            <span>Compare All 5 Consultation Packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {coreServices.map((svc) => {
            const Icon =
              svc.category === "industrial"
                ? Factory
                : svc.category === "commercial"
                  ? Building2
                  : Home;
            return (
              <article
                key={svc.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4A84B] bg-[#FAF7F2] text-[#13382C]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums font-display text-2xl font-bold text-[#C26D2D]">
                      ₹{svc.priceInr.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#13382C]">
                    {locale === "hi" ? svc.titleHi : svc.titleEn}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#56685F]">
                    {locale === "hi" ? svc.subtitleHi : svc.subtitleEn}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#3D5248]">
                    {(locale === "hi" ? svc.deliverablesHi : svc.deliverablesEn).map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#13382C]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/consultation?package=${svc.id}`}
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#13382C] px-4 text-sm font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E]"
                >
                  <span>{locale === "hi" ? "सत्र शेड्यूल करें" : "Schedule Audit"}</span>
                  <ArrowRight className="h-4 w-4 text-[#D4A84B]" />
                </Link>
              </article>
            );
          })}
        </div>

        {/* 3-Step Guided Consultation Selector */}
        <div className="mt-8">
          <GuidedSelector />
        </div>

        {/* Directional Case Patterns */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5"
            >
              <div>
                <span className="inline-block rounded-md border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-1 text-xs font-bold text-[#13382C]">
                  {locale === "hi" ? cs.tagHi : cs.tagEn}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-[#13382C]">
                  {locale === "hi" ? cs.headlineHi : cs.headlineEn}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#3D5248]">
                  “{locale === "hi" ? cs.quoteHi : cs.quoteEn}”
                </p>
              </div>
              <div className="mt-3 border-t border-[#E5DEC9] pt-2.5 text-xs font-semibold text-[#9A4D16]">
                Remedy Applied: {cs.remedyApplied}
              </div>
            </article>
          ))}
        </div>

        {/* Flagship 45-Min Deep-Dive Banner */}
        <div className="mt-8 flex flex-col justify-between gap-6 rounded-2xl border border-[#13382C] bg-[#13382C] p-6 text-[#FAF7F2] sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Flagship 45-Min 45-Devta & Family Numerology Deep Dive
            </h3>
            <p className="mt-2 max-w-xl text-sm text-[#FAF7F2]/85">
              Hindi or English · Online Video or Jodhpur In-Person · Complete 45-Devta overlay, Ayadi proportion check, family Moolank sync, and written remedies within 48 hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <span className="block text-xs text-[#D4A84B]">Session Fee</span>
              <span className="tabular-nums font-display text-3xl font-bold text-[#FAF7F2]">
                ₹9,900
              </span>
            </div>
            <Link
              href="/consultation?package=flagship-deep-dive"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#C26D2D] px-6 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
            >
              Book 45-Min Deep Dive
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Vertical 04: Authentic Remedy Shop */}
      <section id="shop" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold text-[#9A4D16]">
                {locale === "hi" ? "स्तंभ 04 · प्रमाणिक उपाय एवं यंत्र स्टोर" : "Vertical 04 · Remedy Shop"}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#13382C]">
                {locale === "hi"
                  ? "सिद्ध वास्तु मूर्तियां, मेरू श्री यंत्र और धातु पट्टियां"
                  : "Authentic Virgin Brass Idols, Yantras & Barrier Strips"}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
                100% Virgin Brass & Solid Panchdhatu remedies with exact weights, zone placement badges, 10% multi-item bundle savings, and free shipping above ₹4,000.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/shop/all"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "hi" ? "संपूर्ण स्टोर देखें (9 आइटम)" : "Browse Full Remedy Store (9 Items)"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <RemedyCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Vertical 05: Certification Academy */}
      <section id="academy" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-[#9A4D16]">
              {locale === "hi" ? "स्तंभ 05 · लाइव प्रशिक्षण अकादमी" : "Vertical 05 · Academy"}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "वास्तु, ज्योतिष एवं एस्ट्रो-वास्तु प्रमाणन अकादमी"
                : "Vastu, Astrology & Master Astro-Vastu Academy"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              Three progressive live-online cohorts teaching 16-zone Vastu Shastra, Practical Vedic Astrology & Numerology, and Industrial/Residential Astro-Vastu practice.
            </p>
          </div>
          <Link
            href="/academy"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
          >
            <span>Full Curriculum & Seat Deposit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {ACADEMY_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#13382C] px-2.5 py-1 text-xs font-bold text-[#D4A84B]">
                    {tier.partLabel}
                  </span>
                  <span className="tabular-nums font-display text-2xl font-bold text-[#13382C]">
                    ₹{tier.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#13382C]">
                  {locale === "hi" ? tier.titleHi : tier.titleEn}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#56685F]">{tier.formatEn}</p>
                <ul className="mt-4 space-y-2 text-sm text-[#3D5248]">
                  {(locale === "hi" ? tier.topicsHi : tier.topicsEn).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#C26D2D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/academy"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl border border-[#13382C] bg-[#FAF7F2] px-4 text-sm font-semibold text-[#13382C] hover:bg-[#13382C] hover:text-[#FAF7F2]"
              >
                Reserve Seat · ₹{tier.depositInr.toLocaleString("en-IN")} Deposit
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2] sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-bold text-[#D4A84B]">
              Complete Mastery Bundle (Parts 1 + 2 + 3)
            </h3>
            <p className="mt-1 text-sm text-[#FAF7F2]/85">
              Enroll across all three cohorts together (Save ₹16,000) and reserve your seat with a ₹4,500 deposit.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="text-right">
              <span className="tabular-nums block text-xs text-[#FAF7F2]/70 line-through">
                ₹1,15,000
              </span>
              <span className="tabular-nums font-display text-3xl font-bold text-[#FAF7F2]">
                ₹99,000
              </span>
            </div>
            <Link
              href="/academy#bundle"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
            >
              Book Seat (₹4,500)
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Knowledge Centre & Seasonal Panchang */}
      <section id="knowledge-centre" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold text-[#9A4D16]">
                {locale === "hi" ? "ज्ञान केंद्र एवं अध्ययन गाइड" : "Knowledge Centre"}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#13382C]">
                {locale === "hi"
                  ? "शास्त्रीय गाइड, केस अध्ययन एवं इंटरैक्टिव क्विज़"
                  : "Study Guides, Scriptural Notes & Knowledge Quizzes"}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
                {locale === "hi"
                  ? "45-देवता मंडल, वैदिक अंक ज्योतिष, औद्योगिक लेआउट और पंच तत्व विज्ञान पर संक्षिप्त अध्याय (+10 अंक प्रति प्रश्न)।"
                  : "Clear bilingual explainers covering 45-Devta geometry, Vedic Numerology, Factory Vastu layouts, and Panch Tatva science—each paired with a +10 pt check."}
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
            >
              <span>
                {locale === "hi"
                  ? `सभी ${VASTU_GUIDES.length} गाइड पढ़ें`
                  : `Explore All ${VASTU_GUIDES.length} Guides`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {knowledgePreview.map((guide) => (
              <article
                key={guide.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#56685F]">
                    <span className="rounded-md border border-[#D4A84B] bg-[#FFFFFF] px-2.5 py-0.5 text-[#13382C]">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                      {guide.readTimeMin} min
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                    {locale === "hi" ? guide.titleHi : guide.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3D5248]">
                    {locale === "hi" ? guide.summaryHi : guide.summaryEn}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E5DEC9] pt-3">
                  <span className="text-xs font-bold text-[#13382C]">
                    +{guide.quiz.length * 10} quiz pts
                  </span>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#C26D2D] hover:underline"
                  >
                    <span>{locale === "hi" ? "पढ़ें व क्विज़ खेलें" : "Read & Take Quiz"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <PanchangStrip />
          </div>
        </div>
      </section>

      {/* 9. About Manish Gupta (Practitioner Authority & Jodhpur Studio) */}
      <section id="about-manish-gupta" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <span className="text-xs font-bold text-[#9A4D16]">
              {locale === "hi"
                ? `मनीष गुप्ता परिचय · ${siteConfig.city}`
                : `About ${siteConfig.practitionerName} · ${siteConfig.city}`}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#13382C]">
              “No fear-selling. No structural demolition.”
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3D5248]">
              {locale === "hi"
                ? `${siteConfig.practitionerName} (${siteConfig.city}, ${siteConfig.region}) आवासीय परिवारों, शोरूम, क्लिनिक और औद्योगिक प्लांट संचालकों के साथ काम करते हुए 45-देवता वास्तु और वैदिक अंक ज्योतिष को सरल, बजट-अनुकूल और बिना तोड़फोड़ के उपायों में बदलते हैं।`
                : `Practicing from ${siteConfig.city}, ${siteConfig.region}, ${siteConfig.practitionerName} works with homeowners, clinics, commercial offices, and industrial factory operators across India—translating 45-Devta geometry and Vedic Numerology into clear, written, non-demolition adjustments.`}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#13382C] px-4 text-sm font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E]"
              >
                <span>
                  {locale === "hi" ? "कार्यप्रणाली व परिचय पढ़ें" : "Read Full Profile & Methodology"}
                </span>
                <ArrowRight className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-4 text-sm font-semibold text-[#13382C] hover:border-[#C26D2D]"
              >
                <span>{locale === "hi" ? "जोधपुर स्टूडियो संपर्क" : "Contact Jodhpur Studio"}</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {[
              { val: "1,000+", label: "Families & Sites Guided" },
              { val: "10+ Yrs", label: "Practice Tenure" },
              { val: "45-Devta", label: "Mandala & Astro-Vastu" },
              { val: "48 Hrs", label: "Written Report Turnaround" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4 text-center"
              >
                <p className="tabular-nums font-display text-2xl font-bold text-[#13382C]">
                  {stat.val}
                </p>
                <p className="mt-1 text-xs font-medium text-[#56685F]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
