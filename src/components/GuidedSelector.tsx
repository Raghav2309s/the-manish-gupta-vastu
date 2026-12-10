"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Factory, Home, Sparkles } from "lucide-react";
import { CONSULTATION_SERVICES } from "@/data/catalog";
import { useApp } from "@/components/AppProvider";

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

  return (
    <div
      data-testid="guided-selector"
      className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Step 1 */}
        <div>
          <span className="inline-block rounded-md border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-xs font-bold text-[#13382C]">
            Step 1
          </span>
          <h3 className="mt-2 font-display text-lg font-bold text-[#13382C]">
            {locale === "hi" ? "संपत्ति का प्रकार चुनें" : "Select Property Type"}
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
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                      : "border-[#E5DEC9] bg-[#FAF7F2] text-[#13382C] hover:border-[#C26D2D]"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#D4A84B]" : "text-[#C26D2D]"}`} />
                  <span>{locale === "hi" ? opt.labelHi : opt.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 */}
        <div>
          <span className="inline-block rounded-md border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-xs font-bold text-[#13382C]">
            Step 2
          </span>
          <h3 className="mt-2 font-display text-lg font-bold text-[#13382C]">
            {locale === "hi" ? "मुख्य उद्देश्य या चिंता" : "Primary Goal or Concern"}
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
                  className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-[#C26D2D] bg-[#FAF7F2] font-semibold text-[#13382C]"
                      : "border-[#E5DEC9] bg-[#FFFFFF] text-[#3D5248] hover:border-[#13382C]"
                  }`}
                >
                  <span>{locale === "hi" ? opt.labelHi : opt.labelEn}</span>
                  {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C26D2D]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col justify-between rounded-xl border border-[#D4A84B] bg-[#FAF7F2] p-5">
          <div>
            <span className="inline-block rounded-md bg-[#13382C] px-2.5 py-0.5 text-xs font-bold text-[#D4A84B]">
              Step 3 · Recommended Package
            </span>
            <h3
              data-testid="selector-recommendation-title"
              className="mt-3 font-display text-xl font-bold text-[#13382C]"
            >
              {locale === "hi" ? recommended.titleHi : recommended.titleEn}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#56685F]">
              {recommended.durationEn} · {recommended.turnaroundEn}
            </p>
            <p className="tabular-nums mt-3 font-display text-3xl font-bold text-[#C26D2D]">
              ₹{recommended.priceInr.toLocaleString("en-IN")}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-[#3D5248]">
              {(locale === "hi" ? recommended.deliverablesHi : recommended.deliverablesEn).map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#13382C]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <Link
              href={`/consultation?package=${recommended.id}`}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-4 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
            >
              <span>{locale === "hi" ? "यह पैकेज बुक करें" : "Book Recommended Session"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() =>
                openInquiry(
                  `Consultation Inquiry: ${recommended.titleEn}`,
                  `Property Type: ${property}\nPrimary Focus: ${concern}\nRecommended Package: ${recommended.titleEn} (₹${recommended.priceInr.toLocaleString("en-IN")})`,
                )
              }
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#13382C] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#13382C] hover:bg-[#13382C] hover:text-[#FAF7F2] cursor-pointer"
            >
              {locale === "hi" ? "त्वरित WhatsApp सारांश भेजें" : "Generate Quick WhatsApp Brief"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
