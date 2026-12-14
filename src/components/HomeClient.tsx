"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Building2,
  Calculator,
  CheckCircle2,
  Compass,
  Factory,
  GraduationCap,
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
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function HomeClient() {
  const { locale, openInquiry } = useApp();
  const featuredProducts = REMEDY_PRODUCTS.filter((p) => p.featured);
  const waHeroUrl = buildWhatsAppUrl(
    `Namaste ${siteConfig.practitionerName}, I would like a non-demolition Vastu consultation (${siteConfig.city}).`,
  );

  const coreServices = CONSULTATION_SERVICES.filter((s) =>
    ["residential-review", "commercial-audit", "industrial-factory-vastu"].includes(s.id),
  );

  return (
    <div className="divide-y divide-[#E5DEC9]">
      {/* Section 1-2: Hero & Consultant Proof + Interactive 8-Direction SVG Compass */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:flex lg:min-h-[calc(100dvh-10rem)] lg:items-center lg:px-8 lg:py-12">
        <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <div>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#13382C] sm:text-5xl">
              {locale === "hi"
                ? "बिना एक भी दीवार तोड़े अपने घर, ऑफिस और फैक्ट्री का वास्तु संतुलित करें"
                : "Align Your Home, Office & Factory Without Breaking a Single Wall"}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D5248] sm:text-lg">
              {locale === "hi"
                ? `${siteConfig.practitionerName} द्वारा 45-देवता ऊर्जा मंडल, पंच तत्व और वैदिक अंक ज्योतिष पर आधारित व्यावहारिक आवासीय, व्यावसायिक व औद्योगिक वास्तु समाधान।`
                : `Led by ${siteConfig.practitionerName} (${siteConfig.city}). Practical Residential, Commercial, and Industrial & Factory Vastu powered by the classical 45-Devta system and Vedic Numerology.`}
            </p>

            {/* 3 Revenue-Path CTAs */}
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
                      "Consultation Inquiry",
                      `Namaste ${siteConfig.practitionerName} (${siteConfig.city}), I would like a non-demolition Vastu assessment.`,
                    )
                  }
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                  <span>{locale === "hi" ? "WhatsApp सारांश भेजें" : "WhatsApp Brief"}</span>
                </button>
              )}

              <Link
                href="/shop/all"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#13382C] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#13382C] transition-colors hover:bg-[#13382C] hover:text-[#FAF7F2]"
              >
                <ShoppingBag className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
                <span>{locale === "hi" ? "उपाय और यंत्र स्टोर" : "Shop Remedies"}</span>
              </Link>
            </div>

            {/* Verified Practitioner Card */}
            <div className="mt-7 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A84B] bg-[#13382C] font-display text-lg font-bold text-[#D4A84B] sm:h-14 sm:w-14 sm:text-xl">
                    MG
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg font-bold text-[#13382C]">
                        {siteConfig.practitionerName}
                      </h2>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#13382C]">
                        <ShieldCheck className="h-3 w-3 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                        Verified Practitioner
                      </span>
                    </div>
                    <p className="mt-1 flex items-start gap-1.5 text-xs font-medium text-[#3D5248] sm:items-center">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C26D2D] sm:mt-0" aria-hidden="true" />
                      <span>
                        {siteConfig.city} · 10+ Yrs Practice · 45-Devta · No fear-selling. No demolition.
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

      {/* Core Services: Residential, Commercial, Industrial & Factory Vastu */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "आवासीय, व्यावसायिक और औद्योगिक वास्तु सेवाएं"
                : "Residential, Commercial & Industrial Factory Vastu"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              {locale === "hi"
                ? "घर के नक्शे से लेकर ऑफिस और बड़े फैक्ट्री प्लांट तक बिना तोड़फोड़ सटीक ऊर्जा संतुलन।"
                : "Tailored 45-Devta floor-plan audits and non-demolition corrections across homes, offices, and active industrial facilities."}
            </p>
          </div>
          <Link
            href="/consultation"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
          >
            <span>Compare All Consultation Tiers</span>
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
      </section>

      {/* Section 3: Academy & Courses */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#13382C]">
                {locale === "hi"
                  ? "वास्तु एवं एस्ट्रो-वास्तु अकादमी पाठ्यक्रम"
                  : "Vastu & Astro-Vastu Certification Academy"}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
                Three progressive live-online tiers teaching scientific 16-zone Vastu, Vedic Astrology, and integrated Astro-Vastu practice.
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
                className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-6"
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
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl border border-[#13382C] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#13382C] hover:bg-[#13382C] hover:text-[#FAF7F2]"
                >
                  Reserve Seat · ₹{tier.depositInr.toLocaleString("en-IN")} Deposit
                </Link>
              </div>
            ))}
          </div>

          {/* Complete Bundle Banner */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2] sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[#D4A84B]">
                Complete Mastery Bundle (Parts 1 + 2 + 3)
              </h3>
              <p className="mt-1 text-sm text-[#FAF7F2]/85">
                Enroll in all three cohorts together and lock your seat today with a ₹4,500 refundable deposit.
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
        </div>
      </section>

      {/* Section 4: Remedy Storefront */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "सिद्ध वास्तु मूर्तियां, यंत्र और बिना तोड़फोड़ उपाय"
                : "Authentic Brass Idols, Yantras & Remedies"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              100% Virgin Brass & Solid Panchdhatu remedies with exact weights, zone placement badges, 10% multi-item bundle savings, and free shipping above ₹4,000.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/tools#devta-mandala"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#13382C] hover:underline"
            >
              <span>{locale === "hi" ? "45-देवता मंडल देखें" : "Explore 45-Devta Mandala"}</span>
              <ArrowRight className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
            </Link>
            <Link
              href="/shop/all"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
            >
              <span>{locale === "hi" ? "सभी उपाय देखें (9+)" : "Browse Full Remedy Store (9+ Items)"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <RemedyCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 5: Client Case Studies */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#13382C]">
            {locale === "hi"
              ? "दिशा और उपाय आधारित केस पैटर्न"
              : "Directional Case Patterns & Applied Remedies"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
            Representative non-demolition adjustments across Residential, Commercial, and Industrial layouts.
          </p>

          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-6"
              >
                <div>
                  <span className="inline-block rounded-md border border-[#D4A84B] bg-[#FFFFFF] px-2.5 py-1 text-xs font-bold text-[#13382C]">
                    {locale === "hi" ? cs.tagHi : cs.tagEn}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                    {locale === "hi" ? cs.headlineHi : cs.headlineEn}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3D5248]">
                    “{locale === "hi" ? cs.quoteHi : cs.quoteEn}”
                  </p>
                </div>

                <div className="mt-4 border-t border-[#E5DEC9] pt-3 text-xs font-semibold text-[#C26D2D]">
                  Remedy Applied: {cs.remedyApplied}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 & 7: Scriptural Anchor + Spatial Physics Philosophy */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* Scriptural Anchor */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2] sm:p-8">
            <div>
              <span className="inline-block rounded-md border border-[#D4A84B]/60 px-2.5 py-1 text-xs font-bold text-[#D4A84B]">
                Bhagavad Gita · Chapter 9 · Verse 22
              </span>
              <p className="mt-4 font-display text-2xl leading-relaxed text-[#FAF7F2]">
                अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।<br />
                तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85">
                {locale === "hi"
                  ? "निष्ठा, अनुशासन और संतुलित परिवेश के साथ किए गए कर्म जीवन में योग (प्राप्ति) और क्षेम (स्थायित्व) दोनों को पोषित करते हैं।"
                  : "“To those steadfast in devotion and aligned action, I carry what they lack and preserve what they hold.” Spatial discipline complements dharmic focus without superstition."}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/guides/bhagavad-gita-ch9-v22-spatial-harmony"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#D4A84B] px-4 text-xs font-bold text-[#D4A84B] hover:bg-[#1E4D3E]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Gita & Spatial Alignment</span>
              </Link>
              <Link
                href="/consultation"
                className="inline-flex min-h-11 items-center rounded-xl bg-[#C26D2D] px-4 text-xs font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
              >
                Book Guidance Session
              </Link>
            </div>
          </div>

          {/* Spatial Physics Philosophy (3 Pillars) */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "स्थानिक भौतिकी के 3 व्यावहारिक स्तंभ"
                : "Spatial Physics: Three Practical Pillars"}
            </h2>
            <p className="mt-1.5 text-sm text-[#3D5248]">
              Vastu framed as environmental engineering and behavioral clarity rather than fear-driven ritualism.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <Sun className="mt-0.5 h-5 w-5 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#13382C]">
                    1. Earth Magnetic & Solar Patterns
                  </h3>
                  <p className="mt-1 text-sm text-[#3D5248]">
                    Aligning morning East solar intake, thermal Agneya (SE) kitchens/boilers, and restful South-West mass.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#13382C]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#13382C]">
                    2. Directional Functional Zoning
                  </h3>
                  <p className="mt-1 text-sm text-[#3D5248]">
                    Matching human work, machinery, storage, and water utilities to the 16 Panch Tatva sectors.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A84B]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#13382C]">
                    3. Daily Behavioral Anchors
                  </h3>
                  <p className="mt-1 text-sm text-[#3D5248]">
                    Subtle material, color, and copper/brass markers that reinforce calm habits and clear decision-making.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Four Ways to Start Intent Router */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#13382C]">
            {locale === "hi" ? "शुरुआत करने के चार सरल रास्ते" : "Four Ways to Start"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/consultation"
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 transition-colors hover:border-[#13382C]"
            >
              <div>
                <Award className="h-6 w-6 text-[#C26D2D]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                  1-on-1 Consultation
                </h3>
                <p className="mt-1 text-sm text-[#3D5248]">
                  Residential, Commercial & Industrial plan audits starting from ₹2,100.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#C26D2D]">Book Session →</span>
            </Link>

            <Link
              href="/shop/all"
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 transition-colors hover:border-[#13382C]"
            >
              <div>
                <ShoppingBag className="h-6 w-6 text-[#13382C]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                  Remedy Shop
                </h3>
                <p className="mt-1 text-sm text-[#3D5248]">
                  Virgin brass idols, Shree Yantra, and zero-demolition metal strips.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#13382C]">Explore Catalog →</span>
            </Link>

            <Link
              href="/guides"
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 transition-colors hover:border-[#13382C]"
            >
              <div>
                <BookOpen className="h-6 w-6 text-[#C26D2D]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                  Learning Hub & Quiz
                </h3>
                <p className="mt-1 text-sm text-[#3D5248]">
                  Curated Vastu study guides with interactive knowledge quizzes (+10 pts/question).
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#C26D2D]">Read & Play Quiz →</span>
            </Link>

            <Link
              href="/tools"
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 transition-colors hover:border-[#13382C]"
            >
              <div>
                <Calculator className="h-6 w-6 text-[#13382C]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                  Free Vastu Tools
                </h3>
                <p className="mt-1 text-sm text-[#3D5248]">
                  Zero-login Zone Color, Ayadi Hasta, Home Bar Chart, and Moolank tools.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#13382C]">Launch Calculators →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 9: 6 Interactive Calculators Launchpad */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "निःशुल्क वास्तु और अंक ज्योतिष कैलकुलेटर"
                : "Six Zero-Login Interactive Calculators"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              Instant browser computation powered by classical Ayadi Shadvarga, 16-zone Panch Tatva, and Moolank/Bhagyank formulas.
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#13382C] px-4 text-sm font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E]"
          >
            <span>Open All Tools</span>
            <ArrowRight className="h-4 w-4 text-[#D4A84B]" />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: "/tools#zone-color",
              title: "16-Zone Color & Element Tool",
              desc: "Check Bedroom, Kitchen, Toilet, Mandir, or Office placement across all 16 zones.",
              icon: Compass,
            },
            {
              href: "/tools#home-scorer",
              title: "60-Second Home Vastu Bar Chart",
              desc: "8-point home scoring (+12.5 / +6 / 0) with live 5-Element Bar Chart output.",
              icon: BarChart3,
            },
            {
              href: "/tools#ayadi",
              title: "Ayadi Shadvarga Hasta Calculator",
              desc: "Exact Aya, Vyaya, Riksh, Yoni, Vara & Tithi resonance from room/plot dimensions.",
              icon: Ruler,
            },
            {
              href: "/tools#numerology",
              title: "Moolank & Bhagyank Calculator",
              desc: "Discover ruling planets, lucky directions, colors, and Rudraksha pairings from DOB.",
              icon: Sparkles,
            },
            {
              href: "/tools#panch-tatva",
              title: "Panch Tatva Balance Matrix",
              desc: "Inspect governing colors and anti-element rules for Water, Air, Fire, Earth & Space.",
              icon: Sun,
            },
            {
              href: "/consultation?package=numerology-alignment",
              title: "Vedic Kundli & House Number Sync",
              desc: "Pair your birth chart with entrance Pada and name vibration in a personal review.",
              icon: BookOpen,
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="flex items-start gap-3.5 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 transition-colors hover:border-[#C26D2D]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF7F2] text-[#C26D2D] border border-[#E5DEC9]">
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

      {/* Section 10: Authority, Metrics & Guided Consultation Selector */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#13382C]">
                “No fear-selling. No demolition.”
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3D5248]">
                {siteConfig.practitionerName} works from {siteConfig.city} with homeowners, clinics, showrooms, and factory operators across India—translating 45-Devta principles into practical, budget-respectful changes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { val: "1,000+", label: "Families Guided" },
                { val: "10+ Yrs", label: "Practice Tenure" },
                { val: "45-Devta", label: "Field Mapping" },
                { val: "48 Hrs", label: "Report Turnaround" },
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

          <div className="mt-8">
            <GuidedSelector />
          </div>
        </div>
      </section>

      {/* Section 11: Final Flagship CTA & Panchang Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#13382C] bg-[#13382C] p-6 text-[#FAF7F2] sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Flagship 45-Min Deep-Dive Consultation
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#FAF7F2]/85">
                Hindi or English · Online Video or Jodhpur In-Person · Complete 45-Devta overlay, Ayadi proportion review, and non-demolition remedies delivered within 48 hours.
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

          <PanchangStrip />
        </div>
      </section>
    </div>
  );
}
