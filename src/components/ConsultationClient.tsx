"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, Factory, FileUp, Home, Info, Sparkles } from "lucide-react";
import { CONSULTATION_SERVICES } from "@/data/catalog";
import { BOOKING_PREP_CHECKLIST } from "@/data/disclaimers-checklists";
import { GuidedSelector } from "@/components/GuidedSelector";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

const TIER_META_HI: Record<string, { durationHi: string; turnaroundHi: string }> = {
  "residential-review": {
    durationHi: "25-मिनट निदान सत्र",
    turnaroundHi: "48-घंटे लिखित रिपोर्ट",
  },
  "commercial-audit": {
    durationHi: "35-मिनट रणनीति सत्र",
    turnaroundHi: "48-घंटे कार्य योजना",
  },
  "flagship-deep-dive": {
    durationHi: "45-मिनट 1-ऑन-1 (हिंदी / English)",
    turnaroundHi: "48-घंटे विस्तृत डॉसियर",
  },
  "industrial-factory-vastu": {
    durationHi: "60-मिनट औद्योगिक लेआउट सत्र",
    turnaroundHi: "48–72 घंटे CAD ओवरले रिपोर्ट",
  },
  "numerology-alignment": {
    durationHi: "25-मिनट व्यक्तिगत सत्र",
    turnaroundHi: "48-घंटे PDF अंक रिपोर्ट",
  },
};

export function ConsultationClient({ initialPackage }: { initialPackage?: string }) {
  const { locale, openInquiry } = useApp();
  const isHindi = locale === "hi";
  const [selectedId, setSelectedId] = useState(
    CONSULTATION_SERVICES.some((s) => s.id === initialPackage)
      ? initialPackage!
      : "flagship-deep-dive",
  );
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [mode, setMode] = useState<"online" | "jodhpur">("online");
  const [floorPlanFile, setFloorPlanFile] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [checkedPrepIds, setCheckedPrepIds] = useState<string[]>([
    "scaled-floor-plan",
    "scope-and-turnaround",
  ]);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const togglePrepItem = (id: string) => {
    setCheckedPrepIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedService =
    CONSULTATION_SERVICES.find((s) => s.id === selectedId) ?? CONSULTATION_SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      setFormError(
        isHindi
          ? "आगे बढ़ने से पहले कृपया अपना नाम और संपत्ति का शहर दर्ज करें।"
          : "Please enter both your name and property city before continuing.",
      );
      return;
    }
    setFormError(null);
    const readyLabels = BOOKING_PREP_CHECKLIST.filter((item) =>
      checkedPrepIds.includes(item.id),
    ).map((item) => item.titleEn.replace(/^\d+\.\s*/, ""));

    const brief = [
      `Consultation Request — ${siteConfig.brandName}`,
      `Package: ${selectedService.titleEn} (₹${selectedService.priceInr.toLocaleString("en-IN")})`,
      `Client: ${name.trim()}`,
      `Property City: ${city.trim()}`,
      `Session Mode: ${mode === "online" ? "Online Video (Hindi/English)" : `In-Person (${siteConfig.city})`}`,
      floorPlanFile
        ? `Floor Plan Filename: ${floorPlanFile} (share PDF/image file directly during session confirmation)`
        : "Floor Plan: To be shared during session confirmation",
      readyLabels.length > 0
        ? `Checklist Ready (${readyLabels.length}/${BOOKING_PREP_CHECKLIST.length}): ${readyLabels.join("; ")}`
        : "",
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = buildWhatsAppUrl(brief);
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } else {
      openInquiry(
        isHindi
          ? `बुकिंग विवरण: ${selectedService.titleHi}`
          : `Booking Brief: ${selectedService.titleEn}`,
        brief,
      );
    }
    setSubmittedMsg(
      isHindi
        ? "मनीष गुप्ता के लिए आपका संरचित बुकिंग विवरण तैयार हो गया है।"
        : "Structured booking brief prepared for Manish Gupta.",
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
          {isHindi ? "स्तंभ 03 · 1-ऑन-1 परामर्श सेवाएं" : "Vertical 03 · 1-on-1 Consultations"}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {isHindi
            ? "आवासीय, व्यावसायिक और औद्योगिक वास्तु परामर्श"
            : "Residential, Commercial & Industrial Factory Vastu Consultation"}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#3D5248]">
          {isHindi
            ? `${siteConfig.practitionerName} (${siteConfig.city}) द्वारा प्रत्येक ऑडिट में 45-देवता ग्रिड मैपिंग, पंच तत्व ज़ोनिंग और बिना तोड़फोड़ उपाय शामिल हैं — आवासीय, व्यावसायिक व अंक ज्योतिष रिपोर्ट 48 घंटे में (औद्योगिक व फैक्ट्री CAD ओवरले रिपोर्ट 48–72 घंटे में) प्रदान की जाती है।`
            : `Every audit by ${siteConfig.practitionerName} (${siteConfig.city}) combines 45-Devta grid mapping, Panch Tatva zoning, and practical zero-demolition corrections—delivered within 48 hours for Residential, Commercial & Numerology reviews (48–72 hours for Industrial & Factory CAD overlays).`}
        </p>
      </div>

      {/* All 5 Service Tiers */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CONSULTATION_SERVICES.map((svc) => {
          const Icon =
            svc.category === "industrial"
              ? Factory
              : svc.category === "commercial"
                ? Building2
                : svc.category === "numerology"
                  ? Sparkles
                  : Home;
          const active = selectedId === svc.id;
          const hiMeta = TIER_META_HI[svc.id];
          const durationLabel = isHindi && hiMeta ? hiMeta.durationHi : svc.durationEn;
          const turnaroundLabel = isHindi && hiMeta ? hiMeta.turnaroundHi : svc.turnaroundEn;

          return (
            <article
              key={svc.id}
              id={svc.id}
              className={`editorial-surface flex flex-col justify-between rounded-2xl p-6 transition-colors ${
                active ? "border-[#13382C]" : "border-[#E5DEC9]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A84B] bg-[#FAF7F2] text-[#13382C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums font-display text-2xl font-bold text-[#C26D2D]">
                    ₹{svc.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#13382C]">
                  {isHindi ? svc.titleHi : svc.titleEn}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#56685F]">
                  {durationLabel} · {turnaroundLabel}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#3D5248]">
                  {(isHindi ? svc.deliverablesHi : svc.deliverablesEn).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#13382C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(svc.id)}
                className={`mt-6 min-h-11 w-full rounded-xl px-4 text-sm font-bold cursor-pointer ${
                  active
                    ? "bg-[#C26D2D] text-[#FFFFFF]"
                    : "border border-[#13382C] bg-[#FAF7F2] text-[#13382C] hover:bg-[#13382C] hover:text-[#FAF7F2]"
                }`}
              >
                {active
                  ? isHindi
                    ? "बुकिंग हेतु चयनित"
                    : "Selected for Booking"
                  : isHindi
                    ? "यह पैकेज चुनें"
                    : "Select This Tier"}
              </button>
            </article>
          );
        })}
      </div>

      {/* Guided Selector */}
      <div className="mt-14">
        <h2 className="mb-4 font-display text-2xl font-bold text-[#13382C]">
          {isHindi
            ? "कौन-सा पैकेज उपयुक्त है? 3-चरणीय चयनकर्ता का उपयोग करें"
            : "Not Sure Which Package Fits? Use the 3-Step Selector"}
        </h2>
        <GuidedSelector />
      </div>

      {/* Pre-Booking Preparation & Deliverable Completeness Checklist */}
      <section
        data-testid="booking-completeness-checklist"
        className="mt-14 rounded-2xl border border-[#D4A84B] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#13382C]">
              {isHindi
                ? "परामर्श बुकिंग पूर्व तैयारी चेकलिस्ट"
                : "Pre-Booking Preparation & Deliverable Checklist"}
            </h2>
            <p className="mt-1 text-sm text-[#3D5248]">
              {isHindi
                ? "सत्र से पहले इन 4 बिंदुओं को जांच लें ताकि 48–72 घंटे में सटीक बिना तोड़फोड़ रिपोर्ट तैयार हो सके।"
                : "Tick the inputs you have ready—your selection is included in the booking brief so Manish Gupta can review your layout without back-and-forth delays."}
            </p>
          </div>
          <span className="rounded-full border border-[#D4A84B] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-bold text-[#13382C]">
            {isHindi
              ? `${checkedPrepIds.length} / ${BOOKING_PREP_CHECKLIST.length} तैयार`
              : `${checkedPrepIds.length} of ${BOOKING_PREP_CHECKLIST.length} ready`}
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {BOOKING_PREP_CHECKLIST.map((item) => {
            const isChecked = checkedPrepIds.includes(item.id);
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
                  onChange={() => togglePrepItem(item.id)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#13382C]"
                />
                <div>
                  <span className="block font-display text-sm font-bold text-[#13382C]">
                    {isHindi ? item.titleHi : item.titleEn}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#3D5248]">
                    {isHindi ? item.detailHi : item.detailEn}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Booking Brief & Floor-Plan Reference Intake */}
      <div className="editorial-surface mt-14 rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#13382C]">
          {isHindi
            ? "सत्र शेड्यूल करें एवं बुकिंग विवरण तैयार करें"
            : "Schedule Session & Prepare Booking Brief"}
        </h2>
        <p className="mt-1.5 text-sm text-[#3D5248]">
          {isHindi ? "चयनित पैकेज:" : "Selected Tier:"}{" "}
          <strong className="text-[#13382C]">
            {isHindi ? selectedService.titleHi : selectedService.titleEn} (₹
            {selectedService.priceInr.toLocaleString("en-IN")})
          </strong>
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="consult-name" className="block text-sm font-semibold text-[#13382C]">
              {isHindi ? "आपका पूरा नाम *" : "Your Full Name *"}
            </label>
            <input
              id="consult-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isHindi ? "उदाहरण: राजेश शर्मा" : "e.g., Rajesh Sharma"}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
            />
          </div>

          <div className="min-w-0">
            <label htmlFor="consult-city" className="block text-sm font-semibold text-[#13382C]">
              {isHindi ? "संपत्ति का शहर व क्षेत्र *" : "Property City & Area *"}
            </label>
            <input
              id="consult-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={isHindi ? "उदाहरण: जोधपुर · सरदारपुरा" : "e.g., Jodhpur · Sardarpura"}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
            />
          </div>

          <div className="min-w-0">
            <label htmlFor="consult-mode" className="block text-sm font-semibold text-[#13382C]">
              {isHindi ? "परामर्श माध्यम" : "Preferred Consultation Mode"}
            </label>
            <select
              id="consult-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as "online" | "jodhpur")}
              className="mt-1.5 min-h-11 w-full max-w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
            >
              <option value="online">
                {isHindi
                  ? "ऑनलाइन वीडियो कॉल (हिंदी / English)"
                  : "Online Video Call (Hindi / English)"}
              </option>
              <option value="jodhpur">
                {isHindi
                  ? `व्यक्तिगत स्टूडियो / साइट विज़िट (${siteConfig.city})`
                  : `In-Person Studio / Site Visit (${siteConfig.city})`}
              </option>
            </select>
          </div>

          <div className="min-w-0">
            <label htmlFor="consult-plan" className="block text-sm font-semibold text-[#13382C]">
              {isHindi
                ? "नक्शा / साइट स्केच फ़ाइल नाम (PDF, PNG, JPG)"
                : "Floor Plan / Site Sketch Reference (PDF, PNG, JPG)"}
            </label>
            <label
              htmlFor="consult-plan"
              className="mt-1.5 flex min-h-11 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl border border-dashed border-[#D4A84B] bg-[#FAF7F2] px-3.5 text-sm text-[#3D5248] hover:border-[#13382C]"
            >
              <FileUp className="h-4 w-4 shrink-0 text-[#C26D2D]" aria-hidden="true" />
              <span className="truncate">
                {floorPlanFile ||
                  (isHindi
                    ? "नक्शा फ़ाइल चिह्नित करें (वैकल्पिक)"
                    : "Tag floor-plan filename (optional now)")}
              </span>
              <input
                id="consult-plan"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp"
                className="sr-only"
                onChange={(e) => setFloorPlanFile(e.target.files?.[0]?.name ?? "")}
              />
            </label>
            <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-[#56685F]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A4D16]" aria-hidden="true" />
              <span>
                {isHindi
                  ? "नोट: क्लाउड फ़ाइल अपलोड अभी सक्रिय नहीं है — यहां केवल फ़ाइल का नाम बुकिंग सारांश में जुड़ता है; कृपया सत्र पुष्टि के समय PDF/फोटो सीधे साझा करें।"
                  : "Note: Cloud binary upload awaits storage activation—selecting a file records its filename in your brief so you can share the PDF/sketch directly during confirmation."}
              </span>
            </p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="consult-notes" className="block text-sm font-semibold text-[#13382C]">
              {isHindi ? "मुख्य वास्तु उद्देश्य या समस्याएं" : "Key Property Goals or Concerns"}
            </label>
            <textarea
              id="consult-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isHindi
                  ? "मुख्य द्वार की दिशा, ईशान शौचालय/रसोई समस्या, फैक्ट्री मशीनरी लेआउट या जन्मतिथि साझा करें।"
                  : "Share facing direction, North-East toilet/kitchen issues, factory machinery layout, or birth dates for numerology sync."
              }
              className="mt-1.5 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5 text-sm text-[#13382C]"
            />
          </div>

          {formError && (
            <p role="alert" className="sm:col-span-2 text-sm font-semibold text-[#C26D2D]">
              {formError}
            </p>
          )}
          {submittedMsg && (
            <p className="sm:col-span-2 text-sm font-semibold text-[#13382C]">
              {submittedMsg}
            </p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#C26D2D] px-6 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
            >
              {isHindi
                ? `बुकिंग विवरण तैयार करें (₹${selectedService.priceInr.toLocaleString("en-IN")})`
                : `Prepare Booking Brief (₹${selectedService.priceInr.toLocaleString("en-IN")})`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
