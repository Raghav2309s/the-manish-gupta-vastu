"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Layers,
  MessageCircle,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { RemedyCard } from "@/components/RemedyCard";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import {
  CASE_STUDIES,
  REMEDY_PRODUCTS,
  getPairedProduct,
  type RemedyProduct,
} from "@/data/catalog";
import { getPdpOrderChecklist } from "@/data/disclaimers-checklists";
import { getDevtasForProduct } from "@/data/devtas";

export function ProductDetailClient({ product }: { product: RemedyProduct }) {
  const { locale, addToCart, openInquiry, setIsPdpStickyActive } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [checkedSymptoms, setCheckedSymptoms] = useState<number[]>([]);
  const [checkedReadiness, setCheckedReadiness] = useState<string[]>([]);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const orderChecklist = getPdpOrderChecklist(product, locale);

  const pairedProduct = getPairedProduct(product);
  const linkedDevtas = getDevtasForProduct(product.id);
  const relatedProducts = REMEDY_PRODUCTS.filter(
    (p) => p.id !== product.id && p.id !== pairedProduct?.id,
  ).slice(0, 3);

  const savingsAmount = Math.max(0, product.mrpInr - product.priceInr);
  const savingsPct = product.mrpInr > 0 ? Math.round((savingsAmount / product.mrpInr) * 100) : 0;

  const symptoms = locale === "hi" ? product.symptomsHi : product.symptomsEn;
  const installSteps = locale === "hi" ? product.installStepsHi : product.installStepsEn;

  const pairCombinedMrp = pairedProduct ? product.mrpInr + pairedProduct.mrpInr : product.mrpInr;
  const pairBundlePrice = pairedProduct
    ? Math.round((product.priceInr + pairedProduct.priceInr) * 0.9)
    : product.priceInr;
  const pairSavings = Math.max(0, pairCombinedMrp - pairBundlePrice);

  useEffect(() => {
    const onScroll = () => {
      const active = window.scrollY > 520;
      setShowStickyBar(active);
      setIsPdpStickyActive(active);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      setIsPdpStickyActive(false);
    };
  }, [setIsPdpStickyActive]);

  const toggleSymptom = (idx: number) => {
    setCheckedSymptoms((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const toggleReadinessItem = (id: string) => {
    setCheckedReadiness((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddQuantityToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product.id, i === quantity - 1);
    }
  };

  const handleAddPairToCart = () => {
    addToCart(product.id, false);
    if (pairedProduct) {
      addToCart(pairedProduct.id, true);
    }
  };

  const waProductMessage = `Namaste ${siteConfig.practitionerName} (${siteConfig.city}), I would like guidance on ${product.nameEn} (₹${product.priceInr.toLocaleString("en-IN")}) for ${product.zoneBadgeEn}.`;
  const waProductUrl = buildWhatsAppUrl(waProductMessage);

  const anchorTabs = [
    { href: "#why", en: "Why This", hi: "क्यों चुनें" },
    { href: "#placement", en: "Placement & Gita", hi: "दिशा व शास्त्र" },
    { href: "#install", en: "Installation", hi: "स्थापना विधि" },
    { href: "#checklist", en: "Order Checklist", hi: "ऑर्डर चेकलिस्ट" },
    { href: "#bundle", en: "Smart Bundle", hi: "स्मार्ट बंडल" },
    { href: "#outcomes", en: "Outcomes", hi: "परिणाम पैटर्न" },
    { href: "#compare", en: "Compare", hi: "तुलना" },
    { href: "#faq", en: "FAQ", hi: "प्रश्न-उत्तर" },
  ];

  return (
    <div className="pb-24 md:pb-16">
      {/* 1. Breadcrumb + Above-the-Fold 2-Column Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#56685F]">
          <Link href="/" className="hover:text-[#13382C]">
            {locale === "hi" ? "होम" : "Home"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href={`/shop/${product.category}`} className="hover:text-[#13382C]">
            {locale === "hi" ? product.categoryLabelHi : product.categoryLabelEn}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#13382C]">
            {locale === "hi" ? product.nameHi : product.nameEn}
          </span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
          {/* Left: Sacred Geometric Visual Frame & Linked 45-Devta Cells */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 sm:p-6">
            <div className="devta-grid-bg relative flex min-h-[280px] flex-col justify-between rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 sm:min-h-[360px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
                  <Compass className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                  {locale === "hi" ? product.zoneBadgeHi : product.zoneBadgeEn}
                </span>
                {savingsPct > 0 && (
                  <span className="rounded-full bg-[#13382C] px-3 py-1 text-xs font-bold text-[#D4A84B]">
                    {locale === "hi" ? `${savingsPct}% बचत` : `Save ${savingsPct}%`}
                  </span>
                )}
              </div>

              <div className="my-6 flex flex-col items-center justify-center">
                <svg viewBox="0 0 180 180" aria-hidden="true" className="h-44 w-44 sm:h-52 sm:w-52">
                  <circle cx="90" cy="90" r="82" fill="#FFFFFF" stroke="#D4A84B" strokeWidth="1.8" />
                  <circle cx="90" cy="90" r="64" fill="#FAF7F2" stroke="#E5DEC9" strokeWidth="1.2" />
                  <rect x="44" y="44" width="92" height="92" rx="6" fill="none" stroke="#13382C" strokeWidth="1.8" />
                  <polygon points="90,26 154,90 90,154 26,90" fill="none" stroke="#D4A84B" strokeWidth="1.8" />
                  <circle cx="90" cy="90" r="24" fill="#13382C" />
                  <circle cx="90" cy="90" r="9" fill="#C26D2D" />
                </svg>
                <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wider text-[#56685F]">
                  {product.puritySpec} · {product.dimensions}
                </p>
              </div>

              {/* Linked 45-Devta Chips */}
              {linkedDevtas.length > 0 && (
                <div className="border-t border-[#E5DEC9] pt-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#56685F]">
                    {locale === "hi" ? "संबद्ध 45-देवता पद:" : "Aligned 45-Devta Energy Cells:"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {linkedDevtas.slice(0, 5).map((cell) => (
                      <Link
                        key={cell.code}
                        href={`/tools?direction=${cell.direction === "C" ? "NE" : cell.direction}&devta=${cell.code}#devta-mandala`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#13382C] hover:border-[#C26D2D]"
                      >
                        <span className="font-bold text-[#9A4D16]">{cell.code}</span>
                        <span>{locale === "hi" ? cell.nameHi : cell.nameEn}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Specs, Pricing, Practitioner Card, CTAs & Trust Strip */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#D4A84B] bg-[#FAF7F2] px-3 py-1 text-xs font-bold text-[#13382C]">
                {locale === "hi" ? product.categoryLabelHi : product.categoryLabelEn}
              </span>
              {product.bundleEligible && (
                <span className="rounded-full bg-[#ECF5F0] px-3 py-1 text-xs font-bold text-[#13382C]">
                  {locale === "hi" ? "10% बंडल योग्य" : "10% Multi-Item Bundle Eligible"}
                </span>
              )}
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-[#13382C] sm:text-4xl">
              {locale === "hi" ? product.nameHi : product.nameEn}
            </h1>

            <p className="mt-2 text-base font-medium text-[#3D5248]">
              {locale === "hi" ? product.outcomeSubtitleHi : product.outcomeSubtitleEn}
            </p>

            {/* Bordered Price Box */}
            <div className="mt-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <span
                  data-testid="pdp-price"
                  className="tabular-nums font-display text-3xl font-bold text-[#13382C]"
                >
                  ₹{product.priceInr.toLocaleString("en-IN")}
                </span>
                <span className="tabular-nums text-sm text-[#56685F] line-through">
                  MRP ₹{product.mrpInr.toLocaleString("en-IN")}
                </span>
                {savingsAmount > 0 && (
                  <span className="tabular-nums rounded-md bg-[#FDF2EC] px-2.5 py-0.5 text-xs font-bold text-[#9A4D16]">
                    {locale === "hi"
                      ? `₹${savingsAmount.toLocaleString("en-IN")} की बचत (${savingsPct}%)`
                      : `Save ₹${savingsAmount.toLocaleString("en-IN")} (${savingsPct}% off)`}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#3D5248]">
                {locale === "hi" ? product.dispatchNoteHi : product.dispatchNoteEn}
              </p>
            </div>

            {/* 3 Spec Pills */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3 py-2.5">
                <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#56685F]">
                  <Shield className="h-3.5 w-3.5 text-[#13382C]" aria-hidden="true" />
                  {locale === "hi" ? "शुद्धता" : "Material"}
                </span>
                <p className="mt-0.5 text-xs font-bold text-[#13382C]">{product.puritySpec}</p>
              </div>
              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3 py-2.5">
                <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#56685F]">
                  <Layers className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                  {locale === "hi" ? "आयाम" : "Dimensions"}
                </span>
                <p className="mt-0.5 text-xs font-bold text-[#13382C]">{product.dimensions}</p>
              </div>
              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3 py-2.5">
                <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#56685F]">
                  <Scale className="h-3.5 w-3.5 text-[#13382C]" aria-hidden="true" />
                  {locale === "hi" ? "वज़न / सेट" : "Weight / Set"}
                </span>
                <p className="mt-0.5 text-xs font-bold text-[#13382C] tabular-nums">{product.weightLabel}</p>
              </div>
            </div>

            {/* Practitioner Authority Card */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#D4A84B]/60 bg-[#FAF7F2] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#13382C] font-display text-sm font-bold text-[#D4A84B]">
                  MG
                </div>
                <div>
                  <p className="text-sm font-bold text-[#13382C]">
                    {siteConfig.practitionerName} · {siteConfig.city}
                  </p>
                  <p className="text-xs text-[#3D5248]">
                    {locale === "hi"
                      ? "16-ज़ोन और 45-देवता प्रमाणित बिना तोड़फोड़ चयन"
                      : "Verified under 16-Zone & 45-Devta non-demolition protocol"}
                  </p>
                </div>
              </div>
              <Award className="h-5 w-5 shrink-0 text-[#C26D2D]" aria-hidden="true" />
            </div>

            {/* Quantity Stepper + Primary CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex min-h-12 items-center rounded-xl border border-[#E5DEC9] bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex min-h-12 min-w-11 items-center justify-center text-[#13382C] hover:bg-[#FFFFFF] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span data-testid="pdp-qty" className="tabular-nums px-4 text-sm font-bold text-[#13382C]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex min-h-12 min-w-11 items-center justify-center text-[#13382C] hover:bg-[#FFFFFF] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                data-testid="pdp-add-to-cart"
                onClick={handleAddQuantityToCart}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-bold text-[#FAF7F2] hover:bg-[#1E4D3E] cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                <span>{locale === "hi" ? "कार्ट में जोड़ें" : "Add to Cart"}</span>
              </button>

              {waProductUrl ? (
                <a
                  href={waProductUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{locale === "hi" ? "WhatsApp पूछें" : "Ask Expert"}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openInquiry(
                      locale === "hi" ? `${product.nameHi} — परामर्श` : `${product.nameEn} — Placement Inquiry`,
                      waProductMessage,
                    )
                  }
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{locale === "hi" ? "विशेषज्ञ से पूछें" : "Ask Expert"}</span>
                </button>
              )}
            </div>

            {/* 4-Icon Micro-Trust Strip */}
            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#E5DEC9] pt-4 text-xs text-[#3D5248] sm:grid-cols-4">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#13382C]" aria-hidden="true" />
                <span>{locale === "hi" ? "शुद्ध धातु" : "Authentic Spec"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="h-4 w-4 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                <span>
                  {locale === "hi"
                    ? `₹${siteConfig.freeShippingThresholdInr.toLocaleString("en-IN")}+ मुफ्त शिप`
                    : `Free Ship ₹${siteConfig.freeShippingThresholdInr.toLocaleString("en-IN")}+`}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <RotateCcw className="h-4 w-4 shrink-0 text-[#13382C]" aria-hidden="true" />
                <span>{locale === "hi" ? "30-दिन सहायता" : "30-Day Support"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                <span>{locale === "hi" ? "बिना तोड़फोड़" : "Zero Demolition"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Section Anchor Tabs */}
      <div className="sticky top-[var(--site-header-h)] z-20 border-y border-[#E5DEC9] bg-[#FAF7F2]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {anchorTabs.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 text-xs font-bold text-[#13382C] hover:border-[#C26D2D]"
            >
              {locale === "hi" ? tab.hi : tab.en}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* 3. Interactive Symptom Self-Check (#why) */}
        <section id="why" className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#13382C]">
                {locale === "hi"
                  ? "यदि इनमें से 2 या अधिक संकेत आपके स्थान पर लागू होते हैं"
                  : "If 2 or More of These Apply to Your Space"}
              </h2>
              <p className="mt-1 text-sm text-[#3D5248]">
                {locale === "hi"
                  ? product.descriptionHi
                  : product.descriptionEn}
              </p>
            </div>
            <span
              data-testid="symptom-match-count"
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                checkedSymptoms.length >= 2
                  ? "bg-[#13382C] text-[#D4A84B]"
                  : "border border-[#E5DEC9] bg-[#FAF7F2] text-[#13382C]"
              }`}
            >
              {locale === "hi"
                ? `${checkedSymptoms.length} / ${symptoms.length} चयनित`
                : `${checkedSymptoms.length} of ${symptoms.length} match your concern`}
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {symptoms.map((symptom, idx) => {
              const checked = checkedSymptoms.includes(idx);
              return (
                <label
                  key={symptom}
                  className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    checked
                      ? "border-[#13382C] bg-[#ECF5F0]"
                      : "border-[#E5DEC9] bg-[#FAF7F2] hover:border-[#C26D2D]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleSymptom(idx)}
                    data-testid={`pdp-symptom-${idx}`}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#13382C]"
                  />
                  <span className="text-sm font-medium text-[#13382C]">{symptom}</span>
                </label>
              );
            })}
          </div>
        </section>

        {/* 4. Placement, Astrology Kosht & Scriptural Anchor Triad (#placement) */}
        <section id="placement" className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
            <Compass className="h-5 w-5 text-[#C26D2D]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#13382C]">
              {locale === "hi" ? "ज्योतिषीय और दिशा कोष्ठ" : "Astrology & Zone Alignment"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3D5248]">
              {locale === "hi" ? product.planetGuidanceHi : product.planetGuidanceEn}
            </p>
            <Link
              href="/tools#numerology"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#9A4D16] hover:underline"
            >
              <span>{locale === "hi" ? "अपना मूलांक / भाग्यांक जांचें" : "Check Your Moolank & Zone"}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
            <BookOpen className="h-5 w-5 text-[#13382C]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#13382C]">
              {locale === "hi" ? "शास्त्रीय और वैदिक आधार" : "Classical Scriptural Anchor"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3D5248]">
              {locale === "hi" ? product.scripturalNoteHi : product.scripturalNoteEn}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D4A84B] bg-[#FAF7F2] p-6">
            <Sparkles className="h-5 w-5 text-[#C26D2D]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#13382C]">
              {locale === "hi" ? "पूर्ण 45-देवता या नक्शा सलाह" : "Need CAD / Blueprint Check?"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3D5248]">
              {locale === "hi"
                ? `${siteConfig.practitionerName} (${siteConfig.city}) आपके नक्शे के 16-ज़ोन और दशा के आधार पर सटीक स्थान तय करते हैं।`
                : `${siteConfig.practitionerName} (${siteConfig.city}) verifies exact degree placement on your floor plan before installation.`}
            </p>
            <Link
              href="/consultation"
              className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#13382C] px-4 text-xs font-bold text-[#FAF7F2] hover:bg-[#1E4D3E]"
            >
              <span>{locale === "hi" ? "परामर्श देखें" : "Explore Consultations"}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 5. 5-Step Installation Protocol (#install) */}
        <section id="install" className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi" ? "5-चरणीय स्थापना और शुद्धि विधि" : "5-Step Installation & Placement Protocol"}
          </h2>
          <p className="mt-1 text-sm text-[#3D5248]">
            {locale === "hi"
              ? "बिना किसी तोड़फोड़ के स्पष्ट, व्यावहारिक और दोहराने योग्य क्रम।"
              : "Clear, non-demolition steps you can complete in minutes with calm consistency."}
          </p>

          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {installSteps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#13382C] text-xs font-bold text-[#D4A84B]">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-[#13382C]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3D5248]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 5B. Pre-Order Placement & Policy Completeness Checklist (#checklist) */}
        <section
          id="checklist"
          data-testid="pdp-completeness-checklist"
          className="rounded-2xl border border-[#D4A84B] bg-[#FFFFFF] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#13382C]">
                {locale === "hi"
                  ? "ऑर्डर व स्थापना पूर्णता चेकलिस्ट"
                  : "Before You Order — Placement & Policy Checklist"}
              </h2>
              <p className="mt-1 text-sm text-[#3D5248]">
                {locale === "hi"
                  ? "सही दिशा, धातु माप और डिस्पैच/रिटर्न विवरण की पुष्टि करें ताकि उपाय बिना किसी संदेह के स्थापित हो।"
                  : "Verify directional degree readiness, physical clearances, and included guidelines before ordering."}
              </p>
            </div>
            <span className="rounded-full border border-[#D4A84B] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-bold text-[#13382C]">
              {locale === "hi"
                ? `${checkedReadiness.length} / ${orderChecklist.length} जांचा गया`
                : `${checkedReadiness.length} of ${orderChecklist.length} verified`}
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {orderChecklist.map((item) => {
              const isChecked = checkedReadiness.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    isChecked
                      ? "border-[#13382C] bg-[#ECF5F0]"
                      : "border-[#E5DEC9] bg-[#FAF7F2] hover:border-[#C26D2D]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleReadinessItem(item.id)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#13382C]"
                  />
                  <div>
                    <span className="block font-display text-sm font-bold text-[#13382C]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#3D5248]">
                      {item.detail}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </section>

        {/* 6. Smart Pair Bundle Box (#bundle) */}
        {pairedProduct && (
          <section
            id="bundle"
            data-testid="pdp-smart-bundle"
            className="rounded-2xl border border-[#D4A84B] bg-[#FAF7F2] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#13382C] px-3 py-1 text-xs font-bold text-[#D4A84B]">
                  <Package className="h-3.5 w-3.5" aria-hidden="true" />
                  {locale === "hi" ? "स्मार्ट पेयर बंडल (10% अतिरिक्त बचत)" : "Smart Pair Bundle (10% Extra Off)"}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#13382C]">
                  {locale === "hi"
                    ? "पूरक दिशा के साथ पूर्ण संतुलन जोड़ें"
                    : "Pair With Its Complementary Zone Remedy"}
                </h2>
              </div>
              <div className="text-right">
                <span className="tabular-nums block text-xs text-[#56685F] line-through">
                  ₹{pairCombinedMrp.toLocaleString("en-IN")}
                </span>
                <span className="tabular-nums font-display text-2xl font-bold text-[#13382C]">
                  ₹{pairBundlePrice.toLocaleString("en-IN")}
                </span>
                <span className="ml-2 rounded-md bg-[#FDF2EC] px-2 py-0.5 text-xs font-bold text-[#9A4D16]">
                  Save ₹{pairSavings.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] md:items-center">
              <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-4">
                <p className="text-xs font-bold text-[#9A4D16]">
                  {locale === "hi" ? product.zoneBadgeHi : product.zoneBadgeEn}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#13382C]">
                  {locale === "hi" ? product.nameHi : product.nameEn}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3D5248] tabular-nums">
                  ₹{product.priceInr.toLocaleString("en-IN")} · {product.weightLabel}
                </p>
              </div>

              <div className="flex justify-center text-lg font-bold text-[#C26D2D]" aria-hidden="true">
                +
              </div>

              <Link
                href={`/shop/product/${pairedProduct.slug}`}
                className="block rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-4 transition-colors hover:border-[#C26D2D]"
              >
                <p className="text-xs font-bold text-[#9A4D16]">
                  {locale === "hi" ? pairedProduct.zoneBadgeHi : pairedProduct.zoneBadgeEn}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#13382C]">
                  {locale === "hi" ? pairedProduct.nameHi : pairedProduct.nameEn}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3D5248] tabular-nums">
                  ₹{pairedProduct.priceInr.toLocaleString("en-IN")} · {pairedProduct.weightLabel}
                </p>
              </Link>

              <button
                type="button"
                data-testid="pdp-add-pair"
                onClick={handleAddPairToCart}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{locale === "hi" ? "दोनों कार्ट में जोड़ें" : "Add Pair to Cart"}</span>
              </button>
            </div>
          </section>
        )}

        {/* 7. Illustrative Outcome Patterns (#outcomes) */}
        <section id="outcomes">
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi" ? "अभ्यास में देखे गए परिणाम पैटर्न" : "Illustrative Practice Outcomes"}
          </h2>
          <p className="mt-1 text-xs text-[#56685F]">
            {locale === "hi"
              ? "अस्वीकरण: वास्तु उपाय स्थान के लेआउट, प्रवेश और नियमित अनुप्रयोग के अनुसार अलग-अलग परिणाम देते हैं।"
              : "Note: Representative case patterns from practice; individual results vary based on site layout, entrance alignment, and occupant actions."}
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article key={cs.id} className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5">
                <span className="inline-block rounded-md border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#13382C]">
                  {locale === "hi" ? cs.tagHi : cs.tagEn}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                  {locale === "hi" ? cs.headlineHi : cs.headlineEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D5248]">
                  &ldquo;{locale === "hi" ? cs.quoteHi : cs.quoteEn}&rdquo;
                </p>
                <p className="mt-3 border-t border-[#E5DEC9] pt-2.5 text-xs font-semibold text-[#9A4D16]">
                  {cs.remedyApplied}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 8. Comparison Table (#compare) */}
        <section id="compare" className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi" ? "लक्षित वास्तु उपाय बनाम सामान्य विकल्प" : "Targeted Sanctuary Remedy vs. Generic Items"}
          </h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#E5DEC9] text-xs font-bold uppercase tracking-wider text-[#56685F]">
                  <th className="py-3 pr-4">{locale === "hi" ? "मापदंड" : "Criterion"}</th>
                  <th className="py-3 px-4 text-[#13382C]">
                    {locale === "hi" ? product.nameHi : product.nameEn}
                  </th>
                  <th className="py-3 pl-4">{locale === "hi" ? "सामान्य बाजार विकल्प" : "Generic Alternative"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DEC9]">
                {product.comparisonRows.map((row) => (
                  <tr key={row.criterionEn}>
                    <td className="py-3.5 pr-4 font-bold text-[#13382C]">
                      {locale === "hi" ? row.criterionHi : row.criterionEn}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#13382C] bg-[#ECF5F0]/50">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#13382C]" aria-hidden="true" />
                        <span>{locale === "hi" ? row.targetedHi : row.targetedEn}</span>
                      </span>
                    </td>
                    <td className="py-3.5 pl-4 text-[#56685F]">
                      {locale === "hi" ? row.genericHi : row.genericEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 9. FAQ Accordion (#faq) */}
        <section id="faq" className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
          </h2>
          <div className="mt-5 space-y-3">
            {product.faqs.map((faq) => (
              <details
                key={faq.questionEn}
                className="group rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#13382C]">
                  <span>{locale === "hi" ? faq.questionHi : faq.questionEn}</span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[#C26D2D] transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2.5 border-t border-[#E5DEC9] pt-2.5 text-sm leading-relaxed text-[#3D5248]">
                  {locale === "hi" ? faq.answerHi : faq.answerEn}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Other Modular Remedies */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-[#13382C]">
              {locale === "hi" ? "अन्य प्रमुख वास्तु उपाय" : "Explore More Remedies"}
            </h2>
            <Link href="/shop/all" className="text-sm font-bold text-[#9A4D16] hover:underline">
              {locale === "hi" ? "सभी उत्पाद देखें →" : "View All Products →"}
            </Link>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {relatedProducts.map((rel) => (
              <RemedyCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* 10. Scroll-Activated Sticky Purchase Bar (global StickyActionDock auto-hides while active) */}
      {showStickyBar && (
        <div
          data-testid="pdp-sticky-bar"
          className="fixed bottom-4 left-3 right-3 z-30 flex items-center justify-between gap-3 rounded-2xl border border-[#D4A84B] bg-[#FFFFFF]/95 px-4 py-3 shadow-lg backdrop-blur-sm md:bottom-5 md:left-auto md:right-5 md:w-full md:max-w-md"
        >
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-[#13382C]">
              {locale === "hi" ? product.nameHi : product.nameEn}
            </p>
            <p className="tabular-nums text-xs font-bold text-[#9A4D16]">
              ₹{product.priceInr.toLocaleString("en-IN")}{" "}
              <span className="font-normal text-[#56685F] line-through">
                ₹{product.mrpInr.toLocaleString("en-IN")}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddQuantityToCart}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[#13382C] px-4 text-xs font-bold text-[#FAF7F2] hover:bg-[#1E4D3E] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
            <span>{locale === "hi" ? "खरीदें" : "Add to Cart"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
