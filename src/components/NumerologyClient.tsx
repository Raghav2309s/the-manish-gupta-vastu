"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Info,
  MessageCircle,
  Plus,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { useClientReferenceDate } from "@/lib/use-client-date";
import {
  NUMEROLOGY_PROFILES,
  VASTU_8_DIRECTIONS,
  calculateNumerology,
  calculateUniversalNumerologyCycle,
  evaluateFacingAlignment,
  evaluatePropertyNumberHarmony,
  type Vastu8Direction,
} from "@/lib/vastu-math";
import { CONSULTATION_SERVICES, REMEDY_PRODUCTS } from "@/data/catalog";
import { CALCULATOR_DISCLAIMERS } from "@/data/disclaimers-checklists";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function NumerologyClient() {
  const { locale, addToCart, openInquiry } = useApp();
  const isHindi = locale === "hi";
  const [dob, setDob] = useState("1985-08-28");
  const [unitInput, setUnitInput] = useState("B-42");
  const [selectedFacing, setSelectedFacing] = useState<Vastu8Direction>("E");
  const [resultConfirmed, setResultConfirmed] = useState(false);
  const resultPanelRef = useRef<HTMLDivElement | null>(null);
  const referenceDate = useClientReferenceDate();

  const parsedDob = useMemo(() => {
    const parts = dob.split("-").map(Number);
    return {
      year: Number.isFinite(parts[0]) && parts[0] > 0 ? parts[0] : 1990,
      month: Number.isFinite(parts[1]) && parts[1] >= 1 && parts[1] <= 12 ? parts[1] : 1,
      day: Number.isFinite(parts[2]) && parts[2] >= 1 && parts[2] <= 31 ? parts[2] : 1,
    };
  }, [dob]);

  const numerologyResult = useMemo(
    () => calculateNumerology(parsedDob.day, parsedDob.month, parsedDob.year),
    [parsedDob],
  );

  const universalCycle = useMemo(
    () => calculateUniversalNumerologyCycle(referenceDate, parsedDob.day, parsedDob.month),
    [referenceDate, parsedDob],
  );

  const facingAlignment = useMemo(
    () =>
      evaluateFacingAlignment(
        selectedFacing,
        numerologyResult.moolank,
        numerologyResult.bhagyank,
      ),
    [selectedFacing, numerologyResult.moolank, numerologyResult.bhagyank],
  );

  const propertyHarmony = useMemo(
    () =>
      evaluatePropertyNumberHarmony(
        unitInput,
        numerologyResult.moolank,
        numerologyResult.bhagyank,
      ),
    [unitInput, numerologyResult.moolank, numerologyResult.bhagyank],
  );

  const numerologyService =
    CONSULTATION_SERVICES.find((s) => s.id === "numerology-alignment") ??
    CONSULTATION_SERVICES[CONSULTATION_SERVICES.length - 1];

  const allProfiles = useMemo(
    () => Object.values(NUMEROLOGY_PROFILES).sort((a, b) => a.number - b.number),
    [],
  );

  const productById = (id: string) => REMEDY_PRODUCTS.find((p) => p.id === id);
  const disclaimer = CALCULATOR_DISCLAIMERS.numerology;

  const inquiryBrief = [
    `Vedic Numerology Inquiry — ${siteConfig.brandName} (${siteConfig.city})`,
    `DOB: ${dob} (Moolank ${numerologyResult.moolank} · Bhagyank ${numerologyResult.bhagyank})`,
    propertyHarmony
      ? `Property / Unit Number: ${propertyHarmony.cleanInput} -> Root ${propertyHarmony.rootNumber} (${propertyHarmony.profile.planetEn})`
      : "",
    `Requested Session: ${numerologyService.titleEn} (₹${numerologyService.priceInr.toLocaleString("en-IN")})`,
  ]
    .filter(Boolean)
    .join("\n");

  const waUrl = buildWhatsAppUrl(inquiryBrief);

  const handleShowResult = () => {
    setResultConfirmed(true);
    resultPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div>
      {/* Dark Espresso Hero with Rotating Compass Watermark */}
      <PageHeroBanner
        isHindi={isHindi}
        eyebrow={
          isHindi
            ? "व्यक्तिगत एवं व्यावसायिक अंक ज्योतिष · जोधपुर व ऑनलाइन"
            : "Personal & Business Numerology · Jodhpur & Online"
        }
        title={
          isHindi
            ? "मूलांक, भाग्यांक और मकान / व्यवसाय अंक सामंजस्य"
            : "Align Birth Numbers With Your Home, Business & Name"
        }
        subtitle={
          isHindi
            ? `${siteConfig.practitionerName} (${siteConfig.city}) द्वारा वैदिक अंक शास्त्र (1 सूर्य से 9 मंगल) और 16-ज़ोन वास्तु का व्यावहारिक समन्वय — बिना किसी भय या अंधविश्वास के।`
            : `Led by ${siteConfig.practitionerName} (${siteConfig.city}). Classical Vedic Ank Jyotish bridges your personal Moolank and Bhagyank with house numbers, brand naming, and 32-Pada entrance rules.`
        }
        actions={
          <>
            <a
              href="#numerology-workbench"
              className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#C8A25A] px-6 text-sm font-bold text-[#23150F] transition-colors hover:bg-[#D6B36E]"
            >
              <span>
                {isHindi
                  ? "निःशुल्क मूलांक व मकान नंबर जांचें"
                  : "Try Numerology Calculator"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/consultation?package=numerology-alignment"
              className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-[#C8A25A]/60 px-5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
            >
              <span>
                {isHindi
                  ? `परामर्श सत्र बुक करें (₹${numerologyService.priceInr.toLocaleString("en-IN")})`
                  : `Book Numerology Session (₹${numerologyService.priceInr.toLocaleString("en-IN")})`}
              </span>
            </Link>
          </>
        }
      />

      {/* Personal vs. Business Numerology Consultations (2-Card Split) */}
      <section className="border-b border-[#E6DFD3] bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Personal Numerology */}
            <article
              id="personal-numerology"
              className="editorial-surface scroll-mt-[calc(var(--site-header-h)+1.5rem)] flex flex-col justify-between rounded-[4px] p-6 sm:p-8"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C8A25A]/60 bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#6E1D1B]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {isHindi ? "व्यक्तिगत मार्गदर्शन" : "Personal"}
                </span>
                <h2 className="mt-3.5 font-display text-2xl font-bold text-[#23150F]">
                  {isHindi ? "व्यक्तिगत अंक ज्योतिष परामर्श" : "Personal Numerology Consultation"}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#55443B]">
                  {isHindi
                    ? "जन्मतिथि के मूलांक व भाग्यांक विश्लेषण, नाम वर्तनी संतुलन, व्यक्तिगत वर्ष चक्र और वर्तमान घर/फ्लैट नंबर के साथ अनुकूलता की विस्तृत समीक्षा।"
                    : "Comprehensive birth-chart Moolank & Bhagyank evaluation, name spelling harmony, personal year timing, and residential flat/plot number alignment."}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#23150F] sm:text-sm">
                  {[
                    {
                      en: "Navagraha ruling planet & supportive color/direction map",
                      hi: "स्वामी ग्रह, अनुकूल दिशा एवं सहायक रंग मानचित्र",
                    },
                    {
                      en: "Non-demolition house number & nameplate tuning",
                      hi: "पता बदले बिना मकान नंबर एवं मुख्य द्वार नेमप्लेट संतुलन",
                    },
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                      <span>{isHindi ? item.hi : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E6DFD3] pt-4">
                <Link
                  href="/consultation?package=numerology-alignment"
                  className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#6E1D1B] px-5 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D]"
                >
                  <span>{isHindi ? "व्यक्तिगत सत्र बुक करें" : "Book Personal Session"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Business Numerology */}
            <article
              id="business-numerology"
              className="editorial-surface scroll-mt-[calc(var(--site-header-h)+1.5rem)] flex flex-col justify-between rounded-[4px] p-6 sm:p-8"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C8A25A]/60 bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#6E1D1B]">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isHindi ? "व्यावसायिक मार्गदर्शन" : "Business"}
                </span>
                <h2 className="mt-3.5 font-display text-2xl font-bold text-[#23150F]">
                  {isHindi ? "व्यावसायिक अंक ज्योतिष परामर्श" : "Business Numerology Consultation"}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#55443B]">
                  {isHindi
                    ? "फर्म या ब्रांड नामकरण, साझेदारों की जन्मतिथि का सामंजस्य, ऑफिस/दुकान नंबर और संस्थापक के कार्य-केबिन दिशा का वास्तु-अंक समन्वय।"
                    : "Venture and brand naming audit, co-founder birth-number synergy, commercial shop/office unit alignment, and founder work-desk orientation."}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#23150F] sm:text-sm">
                  {[
                    {
                      en: "Chaldean brand-name evaluation synced to founder DOB",
                      hi: "संस्थापक जन्मतिथि के अनुरूप ब्रांड व कंपनी नाम परीक्षण",
                    },
                    {
                      en: "Commercial cabin & Universal 32-Pada entrance alignment",
                      hi: "व्यावसायिक केबिन एवं 32-पद मुख्य प्रवेश द्वार समन्वय",
                    },
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                      <span>{isHindi ? item.hi : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E6DFD3] pt-4">
                <Link
                  href="/consultation?package=commercial-audit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[#6E1D1B] bg-[#FFFFFF] px-5 text-sm font-bold text-[#6E1D1B] transition-colors hover:bg-[#6E1D1B] hover:text-[#FAF8F5]"
                >
                  <span>{isHindi ? "व्यावसायिक परामर्श बुक करें" : "Book Business Session"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Interactive Workbench — 2-Column Split Card (Inputs + Maroon Show Result on Left, Live Results on Right) */}
      <section id="numerology-workbench" className="border-b border-[#E6DFD3] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#23150F] sm:text-3xl">
              {isHindi
                ? "इंटरैक्टिव मूलांक, भाग्यांक एवं मकान नंबर कैलकुलेटर"
                : "Interactive Moolank, Bhagyank & Property Number Workbench"}
            </h2>
            <p className="mt-2 text-sm text-[#55443B]">
              {isHindi
                ? "अपनी जन्मतिथि, मकान/ऑफिस नंबर और मुख्य द्वार की दिशा चुनें और तुरंत ग्रह सामंजस्य देखें।"
                : "Enter your Date of Birth, unit number, and main entrance facing to inspect planetary harmony and non-demolition tuning."}
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
            {/* Left Column: Inputs + Maroon Show Result Button */}
            <div className="flex flex-col justify-between space-y-5 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5 sm:p-6">
              <div className="space-y-5">
                <div>
                  <label htmlFor="num-route-dob" className="block text-sm font-bold text-[#23150F]">
                    {isHindi ? "जन्मतिथि (DD / MM / YYYY)" : "Date of Birth (DD / MM / YYYY)"}
                  </label>
                  <input
                    id="num-route-dob"
                    data-testid="num-route-dob"
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="tabular-nums mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#23150F]"
                  />
                </div>

                <div>
                  <label htmlFor="num-route-unit" className="block text-sm font-bold text-[#23150F]">
                    {isHindi
                      ? "मकान / फ्लैट / ऑफिस नंबर (वैकल्पिक)"
                      : "House / Flat / Office Number (Optional)"}
                  </label>
                  <input
                    id="num-route-unit"
                    data-testid="num-route-unit"
                    type="text"
                    value={unitInput}
                    onChange={(e) => setUnitInput(e.target.value)}
                    placeholder="e.g., B-42, 108, A-14"
                    className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#23150F]"
                  />

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {["108", "B-42", "A-15"].map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setUnitInput(sample)}
                        className="min-h-11 rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3.5 text-xs font-semibold text-[#23150F] transition-colors hover:border-[#6E1D1B] cursor-pointer"
                      >
                        {isHindi ? `उदाहरण ${sample}` : `Try ${sample}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Entrance Facing Selector ([P1-03] >= 44x44px min-h-11 min-w-11 preserved) */}
                <div>
                  <span className="block text-sm font-bold text-[#23150F]">
                    {isHindi
                      ? "मुख्य द्वार की मुखी दिशा (32-पद जांच)"
                      : "Main Entrance Facing (32-Pada Check)"}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {VASTU_8_DIRECTIONS.map((dir) => (
                      <button
                        key={`num-face-${dir}`}
                        type="button"
                        onClick={() => setSelectedFacing(dir)}
                        aria-pressed={selectedFacing === dir}
                        className={`min-h-11 min-w-11 rounded-[4px] border px-2.5 text-xs font-bold transition-colors cursor-pointer ${
                          selectedFacing === dir
                            ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                            : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                        }`}
                      >
                        {dir}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD3] pt-4">
                <button
                  type="button"
                  onClick={handleShowResult}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-[#6E1D1B] px-5 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] cursor-pointer"
                >
                  <span>{isHindi ? "परिणाम देखें" : "Show result"}</span>
                  <ArrowRight className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                </button>
                {resultConfirmed && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E1D1B]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isHindi ? "परिणाम अद्यतन" : "Result updated"}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Right Column: Live Computed Result Panel */}
            <div
              ref={resultPanelRef}
              className="space-y-4 rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-5 sm:p-6"
            >
              {/* Moolank & Bhagyank 2-Up */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold text-[#6E5B50]">
                      {isHindi ? "मूलांक (जन्म दिवस मूल)" : "Moolank (Birth Day Root)"}
                    </span>
                    <span className="tabular-nums font-display text-3xl font-bold text-[#6E1D1B]">
                      {numerologyResult.moolank}
                    </span>
                  </div>
                  <p className="mt-1 font-display text-lg font-bold text-[#23150F]">
                    {isHindi
                      ? numerologyResult.moolankProfile.planetHi
                      : numerologyResult.moolankProfile.planetEn}
                  </p>
                  <p className="mt-2 text-xs text-[#55443B]">
                    <strong>{isHindi ? "वास्तु-सम्मत द्वार:" : "Vastu-Safe Entrance:"}</strong>{" "}
                    {numerologyResult.moolankProfile.favorableDirections.join(", ")}
                  </p>
                  <p className="mt-1 text-xs text-[#55443B]">
                    <strong>{isHindi ? "संतुलित रंग:" : "Supportive Colors:"}</strong>{" "}
                    {numerologyResult.moolankProfile.luckyColors.join(", ")}
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-[#6E5B50]">
                        {isHindi ? "भाग्यांक (पूर्ण तिथि योग)" : "Bhagyank (Destiny Sum)"}
                      </span>
                      <span className="tabular-nums font-display text-3xl font-bold text-[#23150F]">
                        {numerologyResult.bhagyank}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-lg font-bold text-[#23150F]">
                      {isHindi
                        ? numerologyResult.bhagyankProfile.planetHi
                        : numerologyResult.bhagyankProfile.planetEn}
                    </p>
                    <p className="mt-2 text-xs text-[#55443B]">
                      <strong>{isHindi ? "अनुकूल दिशा:" : "Favorable Facing:"}</strong>{" "}
                      {numerologyResult.bhagyankProfile.favorableDirections.join(", ")}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {numerologyResult.bhagyankProfile.recommendedProductIds.map((pid) => {
                      const prod = productById(pid);
                      if (!prod) return null;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => addToCart(pid, true)}
                          className="inline-flex min-h-11 items-center gap-1 rounded-[4px] bg-[#23150F] px-3 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#311E16] cursor-pointer"
                        >
                          <Plus className="h-3 w-3 text-[#C8A25A]" aria-hidden="true" />
                          <span>{isHindi ? prod.nameHi : prod.nameEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Property / House Number Harmony Readout */}
              <div
                aria-live="polite"
                data-testid="property-harmony-card"
                className="rounded-[4px] border border-[#C8A25A]/55 bg-[#FAF8F5] p-4 sm:p-5"
              >
                {propertyHarmony ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#6E5B50]">
                        {isHindi ? "मकान / इकाई सामंजस्य" : "Unit Number Sync"}
                      </span>
                      <span
                        className={`rounded-[4px] px-2.5 py-0.5 text-xs font-bold ${
                          propertyHarmony.compatibility === "harmonious"
                            ? "bg-[#23150F] text-[#C8A25A]"
                            : propertyHarmony.compatibility === "needs_tuning"
                              ? "bg-[#6E1D1B] text-[#FAF8F5]"
                              : "bg-[#C8A25A] text-[#23150F]"
                        }`}
                      >
                        {propertyHarmony.compatibility === "harmonious"
                          ? isHindi
                            ? "शुभ सामंजस्य"
                            : "Harmonious"
                          : propertyHarmony.compatibility === "needs_tuning"
                            ? isHindi
                              ? "द्वार संतुलन सुझाया गया"
                              : "Entrance Tuning Advised"
                            : isHindi
                              ? "संतुलित / तटस्थ"
                              : "Balanced Neutral"}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-baseline gap-3">
                      <span className="tabular-nums font-display text-3xl font-bold text-[#23150F]">
                        {propertyHarmony.rootNumber}
                      </span>
                      <span className="text-sm font-bold text-[#6E1D1B]">
                        {isHindi
                          ? propertyHarmony.profile.planetHi
                          : propertyHarmony.profile.planetEn}{" "}
                        (Sum {propertyHarmony.compoundTotal})
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#23150F]">
                      {isHindi ? propertyHarmony.summaryHi : propertyHarmony.summaryEn}
                    </p>
                    <p className="mt-2 rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-3 text-xs leading-relaxed text-[#55443B]">
                      {isHindi ? propertyHarmony.tuningTipHi : propertyHarmony.tuningTipEn}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-[#55443B]">
                    {isHindi
                      ? "सामंजस्य जांचने के लिए बाईं ओर मकान या ऑफिस नंबर दर्ज करें।"
                      : "Enter a house, flat, or office unit number on the left to inspect compatibility."}
                  </p>
                )}
              </div>

              {/* Universal Year + Main Entrance 32-Pada Facing Readout */}
              <div
                data-testid="numerology-universal-facing-panel"
                className="grid gap-4 sm:grid-cols-2"
              >
                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                  <span className="text-xs font-bold text-[#6E1D1B]">
                    {isHindi
                      ? "सार्वभौमिक एवं व्यक्तिगत वर्ष चक्र"
                      : "Universal & Personal Year Cycle"}
                  </span>
                  <div className="mt-2 space-y-1.5">
                    <p className="tabular-nums font-display text-lg font-bold text-[#23150F]">
                      {isHindi
                        ? `सार्वभौमिक ${universalCycle.referenceYear}: ${universalCycle.universalYear}`
                        : `Universal ${universalCycle.referenceYear}: ${universalCycle.universalYear}`}{" "}
                      (
                      {isHindi
                        ? universalCycle.universalYearProfile.planetHi
                        : universalCycle.universalYearProfile.planetEn}
                      )
                    </p>
                    {universalCycle.personalYear !== null && universalCycle.personalYearProfile && (
                      <p className="tabular-nums font-display text-base font-bold text-[#6E1D1B]">
                        {isHindi
                          ? `व्यक्तिगत वर्ष: ${universalCycle.personalYear}`
                          : `Personal Year: ${universalCycle.personalYear}`}{" "}
                        (
                        {isHindi
                          ? universalCycle.personalYearProfile.planetHi
                          : universalCycle.personalYearProfile.planetEn}
                        )
                      </p>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#55443B]">
                    {isHindi
                      ? universalCycle.alignmentNoteHi
                      : universalCycle.alignmentNoteEn}
                  </p>
                </div>

                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                  <span className="text-xs font-bold text-[#23150F]">
                    {isHindi
                      ? `मुख्य द्वार (${selectedFacing}) — 32-पद व मूलांक जांच`
                      : `Main Entrance (${selectedFacing}) — 32-Pada + DOB`}
                  </span>
                  <p className="mt-2 font-display text-sm font-bold text-[#23150F] sm:text-base">
                    {isHindi ? facingAlignment.headlineHi : facingAlignment.headlineEn}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#55443B]">
                    {isHindi ? facingAlignment.guidanceHi : facingAlignment.guidanceEn}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#6E1D1B]">
                    {isHindi ? facingAlignment.remedyHi : facingAlignment.remedyEn}
                  </p>
                </div>
              </div>

              {/* Direct Consultation / WhatsApp Share Action */}
              <div className="pt-1">
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[#6E1D1B] px-4 text-xs font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                    <span>
                      {isHindi
                        ? "WhatsApp पर अंक समीक्षा पूछें"
                        : "Share Numerology Summary on WhatsApp"}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry(
                        isHindi ? "अंक ज्योतिष परामर्श सारांश" : "Vedic Numerology Review Brief",
                        inquiryBrief,
                      )
                    }
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[#6E1D1B] px-4 text-xs font-bold text-[#FAF8F5] cursor-pointer sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                    <span>
                      {isHindi
                        ? "परामर्श सारांश तैयार करें"
                        : "Prepare Personal Numerology Brief"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Methodology & Limitations Disclaimer */}
          <div className="mt-6 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4 text-xs leading-relaxed text-[#55443B]">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
              <div className="space-y-1">
                <p>
                  <strong className="text-[#23150F]">
                    {isHindi ? "पद्धति:" : "Methodology:"}
                  </strong>{" "}
                  {isHindi ? disclaimer.methodologyHi : disclaimer.methodologyEn}
                </p>
                <p>
                  <strong className="text-[#6E1D1B]">
                    {isHindi ? "सीमा:" : "Limitation:"}
                  </strong>{" "}
                  {isHindi ? disclaimer.limitationHi : disclaimer.limitationEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 1–9 Navagraha Reference Grid */}
      <section className="bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#23150F] sm:text-3xl">
                {isHindi
                  ? "1 से 9 वैदिक नवग्रह एवं वास्तु दिशा संदर्भ"
                  : "1–9 Navagraha Ruling Planets & Vastu-Safe Directions"}
              </h2>
              <p className="mt-1.5 text-sm text-[#55443B]">
                {isHindi
                  ? "प्रत्येक मूल अंक का स्वामी ग्रह, वास्तु-सम्मत प्रवेश दिशा और सहायक रंग।"
                  : "Reference matrix linking each root number (1–9) to its planetary ruler, safe main entrance sectors, and supportive tones."}
              </p>
            </div>
            <Link
              href="/guides/vedic-numerology-moolank-house-harmony"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-[#6E1D1B] hover:underline"
            >
              <BookOpen className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
              <span>{isHindi ? "अंक ज्योतिष अध्ययन लेख पढ़ें" : "Read Numerology Study Monograph"}</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allProfiles.map((prof) => (
              <article
                key={prof.number}
                className="editorial-surface rounded-[4px] p-5"
              >
                <div className="flex items-baseline justify-between border-b border-[#E6DFD3] pb-2.5">
                  <span className="font-display text-lg font-bold text-[#23150F]">
                    {isHindi ? prof.planetHi : prof.planetEn}
                  </span>
                  <span className="tabular-nums font-display text-2xl font-bold text-[#6E1D1B]">
                    {prof.number}
                  </span>
                </div>
                <dl className="mt-3 space-y-1.5 text-xs text-[#55443B]">
                  <div>
                    <dt className="inline font-semibold text-[#23150F]">
                      {isHindi ? "वास्तु-सम्मत प्रवेश: " : "Safe Entrance: "}
                    </dt>
                    <dd className="inline">{prof.favorableDirections.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#23150F]">
                      {isHindi ? "व्यक्तिगत कार्य-ज़ोन: " : "Personal Zone: "}
                    </dt>
                    <dd className="inline">
                      {isHindi ? prof.personalZoneFocusHi : prof.personalZoneFocusEn}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#23150F]">
                      {isHindi ? "सहायक रंग: " : "Colors: "}
                    </dt>
                    <dd className="inline">{prof.luckyColors.join(", ")}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
