"use client";

import React from "react";
import { Info } from "lucide-react";
import { CalculatorsSuite } from "@/components/CalculatorsSuite";
import { MandalaChakra45 } from "@/components/MandalaChakra45";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { PanchangStrip } from "@/components/PanchangStrip";
import { useApp } from "@/components/AppProvider";
import { CALCULATOR_DISCLAIMERS } from "@/data/disclaimers-checklists";
import type { VastuZone } from "@/lib/vastu-math";

export function ToolsPageClient({
  initialZone,
  initialDevtaCode = "N5",
}: {
  initialZone: VastuZone;
  initialDevtaCode?: string;
}) {
  const { locale } = useApp();
  const isHindi = locale === "hi";
  const generalDisclaimer = CALCULATOR_DISCLAIMERS.general;
  const mandalaDisclaimer = CALCULATOR_DISCLAIMERS["devta-mandala"];

  const jumpItems = [
    {
      href: "#devta-mandala",
      labelEn: "45-Devta Mandala",
      labelHi: "45-देवता मंडल चक्र",
    },
    {
      href: "#zone-color",
      labelEn: "16-Zone Color & Element",
      labelHi: "16-ज़ोन रंग व तत्व",
    },
    {
      href: "#ayadi",
      labelEn: "Ayadi Hasta Calculator",
      labelHi: "आयादि हस्त गणना",
    },
    {
      href: "#home-scorer",
      labelEn: "Home Vastu Score",
      labelHi: "60-सेकंड गृह स्कोरर",
    },
    {
      href: "#numerology",
      labelEn: "Moolank & Bhagyank",
      labelHi: "मूलांक व भाग्यांक",
    },
    {
      href: "#panch-tatva",
      labelEn: "Universal 32-Pada Facing",
      labelHi: "सार्वभौमिक 32-पद मुखी",
    },
  ];

  return (
    <div>
      <PageHeroBanner
        isHindi={isHindi}
        eyebrow={
          isHindi
            ? "निःशुल्क स्व-जांच उपकरण · शून्य लॉगिन"
            : "Free Diagnostic Tools · Zero-Login Spatial Utilities"
        }
        title={
          isHindi
            ? "निःशुल्क वास्तु, 45-देवता चक्र, सार्वभौमिक मुखी व अंक कैलकुलेटर"
            : "Free Vastu, 45-Devta Mandala, Universal Facing & Numerology Tools"
        }
        subtitle={
          isHindi
            ? "45-देवता ऊर्जा मंडल, 16-ज़ोन पंच तत्व रंग, आयादि हस्त सूत्र, 8-बिंदु वास्तु स्कोरिंग और सार्वभौमिक 32-पद प्रवेश मुखी बनाम व्यक्तिगत जन्म-अंक समन्वय।"
            : "Zero-login spatial utilities built on 45-Devta field mapping, 16-zone Panch Tatva colors, Ayadi Shadvarga Hasta formulas, 8-point home scoring, and Universal 32-Pada entrance facing precedence."
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Global Methodology & Scope Limitations Banner */}
        <aside
          data-testid="tools-general-disclaimer"
          aria-label={isHindi ? "गणना पद्धति एवं सीमाएं" : "Methodology and scope limitations"}
          className="rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-5"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
            <div className="space-y-1.5 text-xs leading-relaxed text-[#55443B]">
              <p className="font-display text-sm font-bold text-[#23150F]">
                {isHindi
                  ? "गणना पद्धति एवं व्यावहारिक सीमाएं"
                  : "Classical Methodology & Practical Limitations"}
              </p>
              <p>
                <strong className="text-[#23150F]">
                  {isHindi ? "पद्धति:" : "Methodology:"}
                </strong>{" "}
                {isHindi
                  ? generalDisclaimer.methodologyHi
                  : generalDisclaimer.methodologyEn}
              </p>
              <p>
                <strong className="text-[#6E1D1B]">
                  {isHindi ? "सीमाएं:" : "Limitations:"}
                </strong>{" "}
                {isHindi
                  ? generalDisclaimer.limitationHi
                  : generalDisclaimer.limitationEn}
              </p>
            </div>
          </div>
        </aside>

        {/* Quick Anchor Jump Bar */}
        <nav
          aria-label={isHindi ? "कैलकुलेटर टूल्स नेविगेशन" : "Calculator tools"}
          className="mt-6 flex flex-wrap gap-2"
        >
          {jumpItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3.5 text-xs font-bold text-[#23150F] transition-colors hover:border-[#6E1D1B]"
            >
              {isHindi ? item.labelHi : item.labelEn}
            </a>
          ))}
        </nav>

        <section
          id="devta-mandala"
          className="editorial-surface scroll-mt-[calc(var(--site-header-h)+1.5rem)] mt-8 rounded-[4px] p-5 sm:p-8"
        >
          <div className="mb-5">
            <h2 className="font-display text-2xl font-bold text-[#23150F]">
              {isHindi
                ? "इंटरैक्टिव 45-देवता मंडल (रेडियल चक्र एवं 9×9 ग्रिड)"
                : "Interactive 45-Devta Mandala (Radial Chakra & 9×9 Grid)"}
            </h2>
            <p className="mt-1 text-sm text-[#55443B]">
              {isHindi
                ? "किसी भी पद (ब्रह्मा, 12 आंतरिक देव या 32 बाहरी पद) को चुनें या 30-सेकंड लक्ष्य खोजक चलाएं।"
                : "Inspect every ring and 9×9 Paramasayika cell—with entrance valence, directional rules, and linked non-demolition remedies."}
            </p>
          </div>

          <MandalaChakra45 initialCode={initialDevtaCode} />

          <div
            data-testid="disclaimer-devta-mandala"
            className="mt-5 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4 text-xs leading-relaxed text-[#55443B]"
          >
            <p>
              <strong className="text-[#23150F]">
                {isHindi ? "मंडल पद्धति:" : "Mandala Basis:"}
              </strong>{" "}
              {isHindi
                ? mandalaDisclaimer.methodologyHi
                : mandalaDisclaimer.methodologyEn}
            </p>
            <p className="mt-1">
              <strong className="text-[#6E1D1B]">
                {isHindi ? "सीमा:" : "Limitation:"}
              </strong>{" "}
              {isHindi
                ? mandalaDisclaimer.limitationHi
                : mandalaDisclaimer.limitationEn}
            </p>
          </div>
        </section>

        <div className="mt-10">
          <CalculatorsSuite initialZone={initialZone} />
        </div>

        <div className="mt-10">
          <PanchangStrip />
        </div>
      </div>
    </div>
  );
}
