"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Factory, Home, Sparkles } from "lucide-react";
import { CONSULTATION_SERVICES } from "@/data/catalog";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

type PropertyCategory = "residential" | "commercial" | "industrial" | "numerology";
type ConcernKey = "peace" | "cashflow" | "deep_audit" | "dispatch";

const PROPERTY_OPTIONS: Array<{
  id: PropertyCategory;
  labelEn: string;
  labelHi: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "residential", labelEn: "Residential Home / Plot", labelHi: "आवासीय घर / प्लॉट", icon: Home },
  { id: "commercial", labelEn: "Commercial / Office", labelHi: "व्यावसायिक / कार्यालय", icon: Building2 },
  { id: "industrial", labelEn: "Industrial & Factory", labelHi: "औद्योगिक व फैक्ट्री", icon: Factory },
  { id: "numerology", labelEn: "Personal Numerology", labelHi: "वैदिक अंक ज्योतिष", icon: Sparkles },
];

const CONCERN_OPTIONS: Array<{
  id: ConcernKey;
  labelEn: string;
  labelHi: string;
}> = [
  { id: "peace", labelEn: "Specific room or NE/SW defect check", labelHi: "किसी विशेष कमरे या ईशान/नैऋत्य दोष की जांच" },
  { id: "cashflow", labelEn: "Growth, cashflow & leadership desk flow", labelHi: "व्यापार वृद्धि, नकदी प्रवाह व कार्यक्षमता" },
  { id: "deep_audit", labelEn: "Complete 45-Devta + family chart mapping", labelHi: "संपूर्ण 45-देवता और परिवार कुंडली समन्वय" },
  { id: "dispatch", labelEn: "Machinery load, boiler & dispatch layout", labelHi: "फैक्ट्री मशीनरी, बॉयलर व माल प्रेषण लेआउट" },
];

export function GuidedSelector() {
  const { locale, openInquiry } = useApp();
  const isHindi = locale === "hi";
  const [property, setProperty] = useState<PropertyCategory>("residential");
  const [concern, setConcern] = useState<ConcernKey>("deep_audit");

  const recommended = useMemo(() => {
    if (property === "industrial" || concern === "dispatch") {
      return CONSULTATION_SERVICES.find((s) => s.id === "industrial-factory-vastu")!;
    }
    if (property === "numerology") {
      return CONSULTATION_SERVICES.find((s) => s.id === "numerology-alignment")!;
    }
    if (concern === "deep_audit") {
      return CONSULTATION_SERVICES.find((s) => s.id === "flagship-deep-dive")!;
    }
    if (property === "commercial" || concern === "cashflow") {
      return CONSULTATION_SERVICES.find((s) => s.id === "commercial-audit")!;
    }
    return CONSULTATION_SERVICES.find((s) => s.id === "residential-review")!;
  }, [property, concern]);

  const brief = `Recommended Consultation — ${siteConfig.brandName}\nTier: ${recommended.titleEn} (₹${recommended.priceInr.toLocaleString("en-IN")})\nProperty: ${property}\nFocus: ${concern}`;
  const waUrl = buildWhatsAppUrl(brief);

  return (
    <div
      data-testid="guided-selector"
      className="editorial-surface rounded-[4px] p-6 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Step 1 */}
        <div>
          <span className="inline-block rounded-md border border-[#C8A25A]/60 bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-bold text-[#6E1D1B]">
            {isHindi ? "चरण 01" : "Step 01"}
          </span>
          <h3 className="mt-2 font-display text-lg font-bold text-[#23150F]">
            {isHindi ? "संपत्ति का प्रकार चुनें" : "Select Property Type"}
          </h3>
          <div className="mt-3 space-y-2">
            {PROPERTY_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = property === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setProperty(opt.id)}
                  data-testid={`selector-prop-${opt.id}`}
                  aria-pressed={active}
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-[4px] border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                      : "border-[#E6DFD3] bg-[#FAF8F5] text-[#23150F] hover:border-[#6E1D1B]"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#C8A25A]" : "text-[#6E1D1B]"}`} />
                  <span>{isHindi ? opt.labelHi : opt.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 */}
        <div>
          <span className="inline-block rounded-md border border-[#C8A25A]/60 bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-bold text-[#6E1D1B]">
            {isHindi ? "चरण 02" : "Step 02"}
          </span>
          <h3 className="mt-2 font-display text-lg font-bold text-[#23150F]">
            {isHindi ? "मुख्य उद्देश्य या चिंता" : "Primary Goal or Concern"}
          </h3>
          <div className="mt-3 space-y-2">
            {CONCERN_OPTIONS.map((opt) => {
              const active = concern === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setConcern(opt.id)}
                  data-testid={`selector-concern-${opt.id}`}
                  aria-pressed={active}
                  className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-[4px] border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-[#6E1D1B] bg-[#FAF4EC] font-semibold text-[#23150F]"
                      : "border-[#E6DFD3] bg-[#FFFFFF] text-[#55443B] hover:border-[#6E1D1B]"
                  }`}
                >
                  <span>{isHindi ? opt.labelHi : opt.labelEn}</span>
                  {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6E1D1B]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col justify-between rounded-[4px] border border-[#C8A25A]/55 bg-[#FAF8F5] p-5">
          <div>
            <span className="inline-block rounded-md bg-[#23150F] px-2.5 py-0.5 text-xs font-bold text-[#C8A25A]">
              {isHindi ? "चरण 03 · अनुशंसित पैकेज" : "Step 03 · Recommended Package"}
            </span>
            <h3
              data-testid="selector-recommendation-title"
              className="mt-3 font-display text-xl font-bold text-[#23150F]"
            >
              {isHindi ? recommended.titleHi : recommended.titleEn}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#6E5B50]">
              {recommended.durationEn} · {recommended.turnaroundEn}
            </p>
            <p className="tabular-nums mt-3 font-display text-3xl font-bold text-[#6E1D1B]">
              ₹{recommended.priceInr.toLocaleString("en-IN")}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-[#55443B]">
              {(isHindi ? recommended.deliverablesHi : recommended.deliverablesEn).map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6E1D1B]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <Link
              href={`/consultation?package=${recommended.id}`}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D]"
            >
              <span>{isHindi ? "यह पैकेज चुनें" : "Book Recommended Session"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-[4px] border border-[#6E1D1B] bg-[#FFFFFF] px-4 text-xs font-bold text-[#6E1D1B] transition-colors hover:bg-[#FAF8F5]"
              >
                {isHindi ? "WhatsApp पर पूछें" : "Inquire on WhatsApp"}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openInquiry(recommended.titleEn, brief)}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-[4px] border border-[#6E1D1B] bg-[#FFFFFF] px-4 text-xs font-bold text-[#6E1D1B] cursor-pointer"
              >
                {isHindi ? "परामर्श सारांश तैयार करें" : "Prepare Inquiry Summary"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
