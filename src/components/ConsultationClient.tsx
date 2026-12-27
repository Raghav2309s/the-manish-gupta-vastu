"use client";

import React, { useState } from "react";
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Factory,
  FileUp,
  Home,
  Info,
  Sparkles,
} from "lucide-react";
import { CONSULTATION_SERVICES } from "@/data/catalog";
import { BOOKING_PREP_CHECKLIST } from "@/data/disclaimers-checklists";
import { GuidedSelector } from "@/components/GuidedSelector";
import { PageHeroBanner } from "@/components/PageHeroBanner";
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

const CONSULTATION_FAQS: Array<{
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
}> = [
  {
    qEn: "Will I have to break walls, tiles, or relocate bathrooms?",
    qHi: "क्या परामर्श के बाद दीवार, टाइल या बाथरूम तोड़ना पड़ेगा?",
    aEn: "No. Every assessment follows a strict non-demolition approach—using room-function adjustments, elemental color palettes, and flush brass/copper/aluminium barrier strips.",
    aHi: "नहीं। प्रत्येक परामर्श शून्य-तोड़फोड़ नीति पर आधारित है — कक्ष उपयोग समायोजन, पंच तत्व रंग और समतल धातु वास्तु पट्टियों द्वारा संतुलन किया जाता है।",
  },
  {
    qEn: "Is an online floor-plan consultation as accurate as an on-site visit?",
    qHi: "क्या ऑनलाइन नक्शा परामर्श ऑन-साइट विज़िट जितना सटीक होता है?",
    aEn: "Yes, when you provide a scaled architectural floor plan (PDF/CAD/clear drawing) and a verified True-North compass degree from the center of the property. On-site visits are also available from Jodhpur.",
    aHi: "हां, यदि आपके पास माप-आधारित नक्शा (PDF/CAD) और भवन के केंद्र से सटीक उत्तर दिशा (True-North) डिग्री उपलब्ध हो। जोधपुर से ऑन-साइट विज़िट की सुविधा भी उपलब्ध है।",
  },
  {
    qEn: "How quickly do I receive my written report after the session?",
    qHi: "परामर्श सत्र के कितने समय बाद लिखित रिपोर्ट मिलती है?",
    aEn: "Residential, Commercial, and Numerology reports are delivered within 48 hours. Industrial & Factory CAD overlay dossiers are delivered within 48–72 hours.",
    aHi: "आवासीय, व्यावसायिक और अंक ज्योतिष की लिखित रिपोर्ट 48 घंटे में तथा औद्योगिक/फैक्ट्री CAD ओवरले रिपोर्ट 48–72 घंटे में प्रदान की जाती है।",
  },
  {
    qEn: "What documents should I keep ready before booking?",
    qHi: "बुकिंग से पहले कौन-से विवरण तैयार रखने चाहिए?",
    aEn: "Keep your floor plan or plot dimensions, compass North direction, primary concerns, and key family/founder birth dates (for Astro-Vastu & Numerology alignment).",
    aHi: "भवन का नक्शा या प्लॉट माप, उत्तर दिशा डिग्री, मुख्य समस्याएं और परिवार/संस्थापक की जन्मतिथि तैयार रखें।",
  },
];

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
    <div>
      <PageHeroBanner
        isHindi={isHindi}
        eyebrow={
          isHindi
            ? "1-ऑन-1 परामर्श सेवाएं · ऑन-साइट व ऑनलाइन"
            : "1-on-1 Consultations · On-Site & Online"
        }
        title={
          isHindi
            ? "आवासीय, व्यावसायिक और औद्योगिक वास्तु परामर्श"
            : "Residential, Commercial & Industrial Factory Vastu Consultation"
        }
        subtitle={
          isHindi
            ? `${siteConfig.practitionerName} (${siteConfig.city}) द्वारा प्रत्येक ऑडिट में 45-देवता ग्रिड मैपिंग, पंच तत्व ज़ोनिंग और बिना तोड़फोड़ उपाय शामिल हैं — आवासीय, व्यावसायिक व अंक ज्योतिष रिपोर्ट 48 घंटे में (औद्योगिक व फैक्ट्री CAD ओवरले रिपोर्ट 48–72 घंटे में) प्रदान की जाती है।`
            : `Every audit by ${siteConfig.practitionerName} (${siteConfig.city}) combines 45-Devta grid mapping, Panch Tatva zoning, and practical zero-demolition corrections—delivered within 48 hours for Residential, Commercial & Numerology reviews (48–72 hours for Industrial & Factory CAD overlays).`
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* All 5 Service Tiers — unique DOM id={svc.id} preserved ([P1-04]) */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
                className={`editorial-surface scroll-mt-[calc(var(--site-header-h)+1.5rem)] flex flex-col justify-between rounded-[4px] p-6 transition-colors ${
                  active ? "border-[#6E1D1B] ring-1 ring-[#6E1D1B]" : "border-[#E6DFD3]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#C8A25A]/55 bg-[#FAF8F5] text-[#6E1D1B]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums font-display text-2xl font-bold text-[#6E1D1B]">
                      ₹{svc.priceInr.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#23150F]">
                    {isHindi ? svc.titleHi : svc.titleEn}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#6E5B50]">
                    {durationLabel} · {turnaroundLabel}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#55443B]">
                    {(isHindi ? svc.deliverablesHi : svc.deliverablesEn).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(svc.id)}
                  className={`mt-6 min-h-11 w-full rounded-[4px] px-4 text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#6E1D1B] text-[#FAF8F5] hover:bg-[#7A1F1D]"
                      : "border border-[#6E1D1B] bg-[#FAF8F5] text-[#6E1D1B] hover:bg-[#6E1D1B] hover:text-[#FAF8F5]"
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
          <h2 className="mb-4 font-display text-2xl font-bold text-[#23150F]">
            {isHindi
              ? "कौन-सा पैकेज उपयुक्त है? 3-चरणीय चयनकर्ता का उपयोग करें"
              : "Not Sure Which Package Fits? Use the 3-Step Selector"}
          </h2>
          <GuidedSelector />
        </div>

        {/* Pre-Booking Preparation & Deliverable Completeness Checklist */}
        <section
          data-testid="booking-completeness-checklist"
          className="mt-14 rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#23150F]">
                {isHindi
                  ? "परामर्श बुकिंग पूर्व तैयारी चेकलिस्ट"
                  : "Pre-Booking Preparation & Deliverable Checklist"}
              </h2>
              <p className="mt-1 text-sm text-[#55443B]">
                {isHindi
                  ? "सत्र से पहले इन 4 बिंदुओं को जांच लें ताकि 48–72 घंटे में सटीक बिना तोड़फोड़ रिपोर्ट तैयार हो सके।"
                  : "Tick the inputs you have ready—your selection is included in the booking brief so Manish Gupta can review your layout without delays."}
              </p>
            </div>
            <span className="rounded-[4px] border border-[#C8A25A] bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-bold text-[#6E1D1B]">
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
                  className={`flex cursor-pointer items-start gap-3 rounded-[4px] border p-4 transition-colors ${
                    isChecked
                      ? "border-[#6E1D1B] bg-[#FAF4EC]"
                      : "border-[#E6DFD3] bg-[#FAF8F5] hover:border-[#6E1D1B]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => togglePrepItem(item.id)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#6E1D1B]"
                  />
                  <div>
                    <span className="block font-display text-sm font-bold text-[#23150F]">
                      {isHindi ? item.titleHi : item.titleEn}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#55443B]">
                      {isHindi ? item.detailHi : item.detailEn}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </section>

        {/* Booking Brief & Floor-Plan Reference Intake */}
        <div className="editorial-surface mt-14 rounded-[4px] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#23150F]">
            {isHindi
              ? "सत्र शेड्यूल करें एवं बुकिंग विवरण तैयार करें"
              : "Schedule Session & Prepare Booking Brief"}
          </h2>
          <p className="mt-1.5 text-sm text-[#55443B]">
            {isHindi ? "चयनित पैकेज:" : "Selected Tier:"}{" "}
            <strong className="text-[#6E1D1B]">
              {isHindi ? selectedService.titleHi : selectedService.titleEn} (₹
              {selectedService.priceInr.toLocaleString("en-IN")})
            </strong>
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="consult-name" className="block text-sm font-semibold text-[#23150F]">
                {isHindi ? "आपका पूरा नाम *" : "Your Full Name *"}
              </label>
              <input
                id="consult-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isHindi ? "उदाहरण: राजेश शर्मा" : "e.g., Rajesh Sharma"}
                className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3.5 text-sm text-[#23150F]"
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="consult-city" className="block text-sm font-semibold text-[#23150F]">
                {isHindi ? "संपत्ति का शहर व क्षेत्र *" : "Property City & Area *"}
              </label>
              <input
                id="consult-city"
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={isHindi ? "उदाहरण: जोधपुर · पाल रोड" : "e.g., Jodhpur · Pal Road"}
                className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3.5 text-sm text-[#23150F]"
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="consult-mode" className="block text-sm font-semibold text-[#23150F]">
                {isHindi ? "परामर्श माध्यम" : "Preferred Consultation Mode"}
              </label>
              <select
                id="consult-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as "online" | "jodhpur")}
                className="mt-1.5 min-h-11 w-full max-w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3.5 text-sm text-[#23150F]"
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
              <label htmlFor="consult-plan" className="block text-sm font-semibold text-[#23150F]">
                {isHindi
                  ? "नक्शा / साइट स्केच फ़ाइल नाम (PDF, PNG, JPG)"
                  : "Floor Plan / Site Sketch Reference (PDF, PNG, JPG)"}
              </label>
              <label
                htmlFor="consult-plan"
                className="mt-1.5 flex min-h-11 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-[4px] border border-dashed border-[#C8A25A] bg-[#FAF8F5] px-3.5 text-sm text-[#55443B] hover:border-[#6E1D1B]"
              >
                <FileUp className="h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                <span className="truncate">
                  {floorPlanFile ||
                    (isHindi
                      ? "नक्शा फ़ाइल चिह्नित करें (अभी अपलोड नहीं)"
                      : "Tag floor-plan filename (not uploaded yet)")}
                </span>
                <input
                  id="consult-plan"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp"
                  className="sr-only"
                  onChange={(e) => setFloorPlanFile(e.target.files?.[0]?.name ?? "")}
                />
              </label>
              <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-[#6E5B50]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                <span>
                  {isHindi
                    ? "नोट: फ़ाइलें अभी अपलोड नहीं होतीं — केवल फ़ाइल का नाम सारांश में जुड़ता है। PDF/फोटो बुकिंग के बाद WhatsApp या ईमेल द्वारा संलग्न करें।"
                    : "Note: Files are not uploaded yet—only the filename is added to this brief. Attach the PDF/photo on WhatsApp or email after booking."}
                </span>
              </p>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="consult-notes" className="block text-sm font-semibold text-[#23150F]">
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
                className="mt-1.5 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3.5 text-sm text-[#23150F]"
              />
            </div>

            {formError && (
              <p role="alert" className="sm:col-span-2 text-sm font-semibold text-[#6E1D1B]">
                {formError}
              </p>
            )}
            {submittedMsg && (
              <p className="sm:col-span-2 text-sm font-semibold text-[#23150F]">
                {submittedMsg}
              </p>
            )}

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center rounded-[4px] bg-[#6E1D1B] px-6 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] cursor-pointer"
              >
                {isHindi
                  ? `बुकिंग विवरण तैयार करें (₹${selectedService.priceInr.toLocaleString("en-IN")})`
                  : `Prepare Booking Brief (₹${selectedService.priceInr.toLocaleString("en-IN")})`}
              </button>
            </div>
          </form>
        </div>

        {/* Clean Consultation FAQ Accordions (>=44px min-h-11 summary rows) */}
        <section
          aria-label={isHindi ? "परामर्श संबंधी सामान्य प्रश्न" : "Consultation FAQs"}
          className="editorial-surface mt-14 rounded-[4px] p-6 sm:p-8"
        >
          <h2 className="font-display text-2xl font-bold text-[#23150F]">
            {isHindi ? "परामर्श से जुड़े सामान्य प्रश्न" : "Frequently Asked Questions"}
          </h2>
          <p className="mt-1 text-sm text-[#55443B]">
            {isHindi
              ? "ऑन-साइट व ऑनलाइन प्रक्रिया, बिना तोड़फोड़ उपाय और रिपोर्ट समय-सीमा पर स्पष्ट उत्तर।"
              : "Clear answers on non-demolition remedies, online floor-plan accuracy, and report turnaround."}
          </p>

          <div className="mt-5 space-y-3">
            {CONSULTATION_FAQS.map((faq) => (
              <details
                key={faq.qEn}
                className="group rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#23150F]">
                  <span>{isHindi ? faq.qHi : faq.qEn}</span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[#6E1D1B] transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2.5 border-t border-[#E6DFD3] pt-2.5 text-sm leading-relaxed text-[#55443B]">
                  {isHindi ? faq.aHi : faq.aEn}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
