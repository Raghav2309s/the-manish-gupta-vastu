"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Hash,
  Info,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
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
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function NumerologyClient() {
  const { locale, addToCart, openInquiry } = useApp();
  const [dob, setDob] = useState("1985-08-28");
  const [unitInput, setUnitInput] = useState("B-42");
  const [selectedFacing, setSelectedFacing] = useState<Vastu8Direction>("E");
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

  return (
    <div className="divide-y divide-[#E5DEC9]">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
              <Hash className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              {locale === "hi"
                ? "स्तंभ 02 · वैदिक अंक ज्योतिष एवं एस्ट्रो-वास्तु"
                : "Vertical 02 · Vedic Numerology & Spatial Sync"}
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#13382C] sm:text-5xl">
              {locale === "hi"
                ? "मूलांक, भाग्यांक और मकान / व्यवसाय अंक सामंजस्य"
                : "Align Birth Numbers With Your Home, Office & Name"}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D5248]">
              {locale === "hi"
                ? `${siteConfig.practitionerName} (${siteConfig.city}) द्वारा वैदिक अंक शास्त्र (1 सूर्य से 9 मंगल) और 16-ज़ोन वास्तु का व्यावहारिक समन्वय — बिना किसी भय या अंधविश्वास के।`
                : `Led by ${siteConfig.practitionerName} (${siteConfig.city}). Classical Vedic Ank Jyotish bridges your personal Moolank and Bhagyank with house numbers, entrance Padas, and brand naming—without fear-selling.`}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#numerology-workbench"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
              >
                <span>
                  {locale === "hi"
                    ? "निःशुल्क मूलांक व मकान नंबर जांचें"
                    : "Calculate Moolank & House Sync"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/consultation?package=numerology-alignment"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#13382C] px-5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E]"
              >
                <span>
                  {locale === "hi"
                    ? `व्यक्तिगत सत्र बुक करें (₹${numerologyService.priceInr.toLocaleString("en-IN")})`
                    : `Book Numerology Session (₹${numerologyService.priceInr.toLocaleString("en-IN")})`}
                </span>
              </Link>
            </div>
          </div>

          {/* 3 Core Applications Card */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
            <h2 className="font-display text-xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "अंक ज्योतिष के 3 व्यावहारिक अनुप्रयोग"
                : "Three Practical Pillars of Vedic Numerology"}
            </h2>
            <div className="mt-4 space-y-3.5">
              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <div className="flex items-center gap-2 font-display text-base font-bold text-[#13382C]">
                  <Sparkles className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
                  <span>
                    {locale === "hi"
                      ? "1. मूलांक व भाग्यांक संतुलन"
                      : "1. Moolank (Driver) & Bhagyank (Destiny)"}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3D5248]">
                  {locale === "hi"
                    ? "जन्म दिवस और पूर्ण जन्मतिथि से स्वामी ग्रह, अनुकूल दिशा और संतुलित रंगों की पहचान।"
                    : "Maps your birth day and full DOB to Navagraha rulers (1 Sun through 9 Mars), favorable compass directions, and supportive palettes."}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <div className="flex items-center gap-2 font-display text-base font-bold text-[#13382C]">
                  <Building2 className="h-4 w-4 text-[#13382C]" aria-hidden="true" />
                  <span>
                    {locale === "hi"
                      ? "2. फ्लैट, प्लॉट व फैक्ट्री नंबर समन्वय"
                      : "2. House, Office & Plot Number Harmony"}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3D5248]">
                  {locale === "hi"
                    ? "यदि मकान नंबर से ग्रह विरोधाभास हो, तो पता बदले बिना नेमप्लेट, रंग और द्वार दिशा से संतुलन।"
                    : "Checks whether your flat, villa, or commercial unit number supports your birth chart—and tunes contrast via threshold & nameplate design."}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <div className="flex items-center gap-2 font-display text-base font-bold text-[#13382C]">
                  <Compass className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
                  <span>
                    {locale === "hi"
                      ? "3. व्यापार नाम व प्रवेश पद (45-देवता) मिलान"
                      : "3. Business Naming & Entrance Pada Sync"}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3D5248]">
                  {locale === "hi"
                    ? "ब्रांड नाम, हस्ताक्षर और मुख्य कार्य डेस्क की दिशा को आपके भाग्यांक के अनुरूप करना।"
                    : "Aligns founder work-desk orientation, company title phonetics, and 45-Devta entrance zones for steady execution."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Workbench */}
      <section id="numerology-workbench" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "इंटरैक्टिव मूलांक, भाग्यांक एवं मकान नंबर कैलकुलेटर"
                : "Interactive Moolank, Bhagyank & Property Number Workbench"}
            </h2>
            <p className="mt-2 text-sm text-[#3D5248]">
              {locale === "hi"
                ? "अपनी जन्मतिथि और वर्तमान मकान/फ्लैट/ऑफिस नंबर दर्ज करें और तुरंत ग्रह सामंजस्य देखें।"
                : "Enter your Date of Birth and optional flat, plot, or office number to inspect planetary alignment and non-demolition tuning."}
            </p>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-3">
            {/* Inputs */}
            <div className="space-y-4 rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5">
              <div>
                <label htmlFor="num-route-dob" className="block text-sm font-bold text-[#13382C]">
                  {locale === "hi" ? "जन्मतिथि (DD / MM / YYYY)" : "Date of Birth (DD / MM / YYYY)"}
                </label>
                <input
                  id="num-route-dob"
                  data-testid="num-route-dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="tabular-nums mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#13382C]"
                />
              </div>

              <div>
                <label htmlFor="num-route-unit" className="block text-sm font-bold text-[#13382C]">
                  {locale === "hi"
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
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#13382C]"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {["108", "B-42", "A-15"].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => setUnitInput(sample)}
                    className="min-h-9 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#13382C] hover:border-[#C26D2D] cursor-pointer"
                  >
                    {locale === "hi" ? `उदाहरण ${sample}` : `Try ${sample}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Moolank & Bhagyank Cards */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#56685F]">
                    {locale === "hi" ? "मूलांक (जन्म दिवस मूल)" : "Moolank (Birth Day Root)"}
                  </span>
                  <span className="tabular-nums font-display text-3xl font-bold text-[#C26D2D]">
                    {numerologyResult.moolank}
                  </span>
                </div>
                <p className="mt-1 font-display text-lg font-bold text-[#13382C]">
                  {locale === "hi"
                    ? numerologyResult.moolankProfile.planetHi
                    : numerologyResult.moolankProfile.planetEn}
                </p>
                <p className="mt-2 text-xs text-[#3D5248]">
                  <strong>{locale === "hi" ? "वास्तु-सम्मत मुख्य द्वार:" : "Vastu-Safe Entrance:"}</strong>{" "}
                  {numerologyResult.moolankProfile.favorableDirections.join(", ")}
                </p>
                <p className="mt-1 text-xs text-[#3D5248]">
                  <strong>{locale === "hi" ? "व्यक्तिगत केबिन/ज़ोन:" : "Personal Cabin/Zone:"}</strong>{" "}
                  {locale === "hi"
                    ? numerologyResult.moolankProfile.personalZoneFocusHi
                    : numerologyResult.moolankProfile.personalZoneFocusEn}
                </p>
                <p className="mt-1 text-xs text-[#3D5248]">
                  <strong>{locale === "hi" ? "संतुलित रंग:" : "Supportive Colors:"}</strong>{" "}
                  {numerologyResult.moolankProfile.luckyColors.join(", ")}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#56685F]">
                    {locale === "hi" ? "भाग्यांक (पूर्ण तिथि योग)" : "Bhagyank (Full DOB Destiny)"}
                  </span>
                  <span className="tabular-nums font-display text-3xl font-bold text-[#13382C]">
                    {numerologyResult.bhagyank}
                  </span>
                </div>
                <p className="mt-1 font-display text-lg font-bold text-[#13382C]">
                  {locale === "hi"
                    ? numerologyResult.bhagyankProfile.planetHi
                    : numerologyResult.bhagyankProfile.planetEn}
                </p>
                <p className="mt-2 text-xs text-[#3D5248]">
                  <strong>{locale === "hi" ? "अनुकूल दिशा:" : "Favorable Facing:"}</strong>{" "}
                  {numerologyResult.bhagyankProfile.favorableDirections.join(", ")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {numerologyResult.bhagyankProfile.recommendedProductIds.map((pid) => {
                    const prod = productById(pid);
                    if (!prod) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => addToCart(pid, true)}
                        className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-[#13382C] px-3 text-xs font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E] cursor-pointer"
                      >
                        <Plus className="h-3 w-3 text-[#D4A84B]" aria-hidden="true" />
                        <span>{locale === "hi" ? prod.nameHi : prod.nameEn}</span>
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
              className="flex flex-col justify-between rounded-2xl border border-[#D4A84B] bg-[#FAF7F2] p-5"
            >
              {propertyHarmony ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#56685F]">
                      {locale === "hi" ? "मकान / इकाई सामंजस्य" : "Unit Number Sync"}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        propertyHarmony.compatibility === "harmonious"
                          ? "bg-[#13382C] text-[#FAF7F2]"
                          : propertyHarmony.compatibility === "needs_tuning"
                            ? "bg-[#C26D2D] text-[#FFFFFF]"
                            : "bg-[#D4A84B] text-[#13382C]"
                      }`}
                    >
                      {propertyHarmony.compatibility === "harmonious"
                        ? locale === "hi"
                          ? "शुभ सामंजस्य"
                          : "Harmonious"
                        : propertyHarmony.compatibility === "needs_tuning"
                          ? locale === "hi"
                            ? "द्वार संतुलन सुझाया गया"
                            : "Entrance Tuning Advised"
                          : locale === "hi"
                            ? "संतुलित / तटस्थ"
                            : "Balanced Neutral"}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="tabular-nums font-display text-4xl font-bold text-[#13382C]">
                      {propertyHarmony.rootNumber}
                    </span>
                    <span className="text-sm font-bold text-[#9A4D16]">
                      {locale === "hi"
                        ? propertyHarmony.profile.planetHi
                        : propertyHarmony.profile.planetEn}{" "}
                      (Sum {propertyHarmony.compoundTotal})
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#13382C]">
                    {locale === "hi" ? propertyHarmony.summaryHi : propertyHarmony.summaryEn}
                  </p>
                  <p className="mt-2.5 rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-3 text-xs leading-relaxed text-[#3D5248]">
                    {locale === "hi" ? propertyHarmony.tuningTipHi : propertyHarmony.tuningTipEn}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-[#3D5248]">
                  {locale === "hi"
                    ? "सामंजस्य जांचने के लिए ऊपर मकान या फ्लैट नंबर दर्ज करें।"
                    : "Enter a house, flat, or office unit number above to inspect compatibility."}
                </p>
              )}

              <div className="mt-5 border-t border-[#E5DEC9] pt-4">
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-4 text-xs font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {locale === "hi"
                        ? "WhatsApp पर अंक समीक्षा पूछें"
                        : "Share Numerology Summary on WhatsApp"}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry(
                        locale === "hi" ? "अंक ज्योतिष परामर्श सारांश" : "Vedic Numerology Review Brief",
                        inquiryBrief,
                      )
                    }
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-4 text-xs font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {locale === "hi"
                        ? "परामर्श सारांश तैयार करें"
                        : "Prepare Personal Numerology Brief"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Universal Year Cycle + Universal 32-Pada Entrance vs Personal Facing Check */}
          <div
            data-testid="numerology-universal-facing-panel"
            className="mt-6 grid gap-5 rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
          >
            <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-4">
              <span className="text-xs font-bold text-[#9A4D16]">
                {locale === "hi"
                  ? "सार्वभौमिक एवं व्यक्तिगत वर्ष चक्र"
                  : "Universal & Personal Year Cycle"}
              </span>
              <div className="mt-2 flex flex-wrap items-baseline gap-4">
                <div>
                  <span className="block text-[11px] font-semibold text-[#56685F]">
                    {locale === "hi"
                      ? `सार्वभौमिक वर्ष (${universalCycle.referenceYear})`
                      : `Universal Year (${universalCycle.referenceYear})`}
                  </span>
                  <span className="tabular-nums font-display text-2xl font-bold text-[#13382C]">
                    {universalCycle.universalYear} ·{" "}
                    {locale === "hi"
                      ? universalCycle.universalYearProfile.planetHi
                      : universalCycle.universalYearProfile.planetEn}
                  </span>
                </div>
                {universalCycle.personalYear !== null && universalCycle.personalYearProfile && (
                  <div>
                    <span className="block text-[11px] font-semibold text-[#56685F]">
                      {locale === "hi" ? "आपका व्यक्तिगत वर्ष" : "Your Personal Year"}
                    </span>
                    <span className="tabular-nums font-display text-2xl font-bold text-[#C26D2D]">
                      {universalCycle.personalYear} ·{" "}
                      {locale === "hi"
                        ? universalCycle.personalYearProfile.planetHi
                        : universalCycle.personalYearProfile.planetEn}
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#3D5248]">
                {locale === "hi"
                  ? universalCycle.alignmentNoteHi
                  : universalCycle.alignmentNoteEn}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#13382C]">
                  {locale === "hi"
                    ? "मुख्य द्वार मुखी जांच (32-पद सार्वभौमिक नियम + मूलांक)"
                    : "Main Entrance Facing Check (Universal 32-Pada + DOB)"}
                </span>
                <div className="flex flex-wrap gap-1">
                  {VASTU_8_DIRECTIONS.map((dir) => (
                    <button
                      key={`num-face-${dir}`}
                      type="button"
                      onClick={() => setSelectedFacing(dir)}
                      aria-pressed={selectedFacing === dir}
                      className={`min-h-11 min-w-11 rounded-lg border px-2.5 text-xs font-bold cursor-pointer ${
                        selectedFacing === dir
                          ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                          : "border-[#E5DEC9] bg-[#FAF7F2] text-[#13382C] hover:border-[#C26D2D]"
                      }`}
                    >
                      {dir}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-2.5 font-display text-sm font-bold text-[#13382C] sm:text-base">
                {locale === "hi" ? facingAlignment.headlineHi : facingAlignment.headlineEn}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#3D5248]">
                {locale === "hi" ? facingAlignment.guidanceHi : facingAlignment.guidanceEn}
              </p>
              <p className="mt-2 text-xs font-medium text-[#9A4D16]">
                {locale === "hi" ? facingAlignment.remedyHi : facingAlignment.remedyEn}
              </p>
            </div>
          </div>

          {/* Methodology & Limitations Disclaimer */}
          <div
            data-testid="numerology-methodology-disclaimer"
            className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9A4D16]" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#3D5248]">
                <p className="font-bold text-[#13382C]">
                  {locale === "hi"
                    ? "पद्धति एवं सीमाएं (Methodology & Scope Disclaimer)"
                    : "Methodology & Practical Limitations"}
                </p>
                <p className="mt-1">
                  {locale === "hi"
                    ? "यह टूल शास्त्रीय वैदिक अंक ज्योतिष (1–9 नवग्रह मूल) और चाल्डियन अक्षर-अंक योग पर आधारित प्रारंभिक मार्गदर्शन देता है। एकल-अंक गणना में पूर्ण जन्म-कुंडली (लग्न, नक्षत्र चरण, महादशा), परिवार के अन्य सदस्यों के संयुक्त प्रभाव या भवन के वास्तविक कम्पास डिग्री शामिल नहीं होते। यह शैक्षिक एवं सांस्कृतिक मार्गदर्शन है — कानूनी, वित्तीय या चिकित्सकीय निर्णय का विकल्प नहीं।"
                    : "This utility applies classical Vedic base-9 digital root reduction (Moolank & Bhagyank) and Chaldean alphanumeric unit reduction for preliminary orientation. Single-digit roots do not capture full Vedic birth-chart planetary periods (Lagna, Nakshatra Pada, Mahadasha), multi-member family occupancy, or true-North floor-plan geometry. Provided as advisory cultural guidance, never as fear-based prediction or legal, financial, or medical advice."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1-9 Navagraha Planetary Matrix */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "1 से 9 नवग्रह अंक एवं वास्तु दिशा संदर्भ"
                : "1–9 Navagraha Rulers & Directional Reference"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              {locale === "hi"
                ? "प्रत्येक मूलांक का स्वामी ग्रह, अनुकूल प्रवेश दिशा, संतुलित रंग और पारंपरिक वास्तु आधार।"
                : "Classical mapping between root numbers 1–9, governing planets, favorable house facing directions, and supportive spatial anchors."}
            </p>
          </div>
          <Link
            href="/guides/vedic-numerology-moolank-house-harmony"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>
              {locale === "hi" ? "अंक ज्योतिष गाइड व क्विज़ पढ़ें" : "Read Numerology Guide & Quiz"}
            </span>
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allProfiles.map((prof) => (
            <article
              key={prof.number}
              className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#13382C] font-display text-lg font-bold text-[#D4A84B]">
                  {prof.number}
                </span>
                <span className="text-xs font-bold text-[#9A4D16]">
                  {prof.favorableDirections.join(" · ")}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
                {locale === "hi" ? prof.planetHi : prof.planetEn}
              </h3>
              <p className="mt-1.5 text-xs text-[#3D5248]">
                <strong>{locale === "hi" ? "रंग:" : "Palette:"}</strong>{" "}
                {prof.luckyColors.join(", ")}
              </p>
              <p className="mt-1 text-xs text-[#56685F]">
                <strong>{locale === "hi" ? "आधार उपाय:" : "Anchor:"}</strong> {prof.remedyItem}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Dedicated Numerology Consultation CTA */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2] sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A84B] px-3 py-1 text-xs font-bold text-[#D4A84B]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {numerologyService.durationEn} · {numerologyService.turnaroundEn}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  {locale === "hi" ? numerologyService.titleHi : numerologyService.titleEn}
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[#FAF7F2]/90">
                  {(locale === "hi"
                    ? numerologyService.deliverablesHi
                    : numerologyService.deliverablesEn
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A84B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#FAF7F2]/15 bg-[#1E4D3E] p-5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                <div>
                  <span className="block text-xs font-semibold text-[#D4A84B]">
                    {locale === "hi" ? "परामर्श शुल्क" : "1-on-1 Consultation Fee"}
                  </span>
                  <span className="tabular-nums font-display text-3xl font-bold text-[#FAF7F2]">
                    ₹{numerologyService.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <Link
                  href="/consultation?package=numerology-alignment"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
                >
                  <span>
                    {locale === "hi" ? "अंक ज्योतिष सत्र बुक करें" : "Book Personal Session"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
