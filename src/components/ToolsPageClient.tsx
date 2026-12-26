"use client";

import React from "react";
import { Info } from "lucide-react";
import { CalculatorsSuite } from "@/components/CalculatorsSuite";
import { MandalaChakra45 } from "@/components/MandalaChakra45";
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
      labelEn: "0. 45-Devta Mandala Chakra",
      labelHi: "0. 45-देवता मंडल चक्र",
    },
    {
      href: "#zone-color",
      labelEn: "1. Zone Color & Element Tool",
      labelHi: "1. 16-ज़ोन रंग व तत्व",
    },
    {
      href: "#ayadi",
      labelEn: "2. Ayadi Hasta Calculator",
      labelHi: "2. आयादि हस्त गणना",
    },
    {
      href: "#home-scorer",
      labelEn: "3. 60-Second Home Bar Chart",
      labelHi: "3. 60-सेकंड गृह स्कोरर",
    },
    {
      href: "#numerology",
      labelEn: "4. Moolank & Bhagyank",
      labelHi: "4. मूलांक व भाग्यांक",
    },
    {
      href: "#panch-tatva",
      labelEn: "5 & 6. Universal Facing & Panch Tatva",
      labelHi: "5 व 6. सार्वभौमिक मुखी व पंच तत्व",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
          {isHindi
            ? "स्तंभ 01 · वास्तु एवं एस्ट्रो-वास्तु निदान"
            : "Vertical 01 · Vastu & Astro-Vastu Diagnostics"}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {isHindi
            ? "निःशुल्क वास्तु, 45-देवता चक्र, सार्वभौमिक मुखी व अंक कैलकुलेटर"
            : "Free Vastu, 45-Devta Mandala, Universal Facing & Numerology Tools"}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#3D5248]">
          {isHindi
            ? "45-देवता ऊर्जा मंडल, 16-ज़ोन पंच तत्व रंग, आयादि हस्त सूत्र, 8-बिंदु वास्तु स्कोरिंग और सार्वभौमिक 32-पद प्रवेश मुखी बनाम व्यक्तिगत जन्म-अंक समन्वय।"
            : "Zero-login spatial utilities built on 45-Devta field mapping, 16-zone Panch Tatva colors, Ayadi Shadvarga Hasta formulas, 8-point home scoring, and Universal 32-Pada entrance facing precedence."}
        </p>
      </div>

      {/* Global Methodology & Scope Limitations Banner */}
      <aside
        data-testid="tools-general-disclaimer"
        aria-label={isHindi ? "गणना पद्धति एवं सीमाएं" : "Methodology and scope limitations"}
        className="mt-6 rounded-2xl border border-[#D4A84B] bg-[#FFFFFF] p-5"
      >
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9A4D16]" aria-hidden="true" />
          <div className="space-y-1.5 text-xs leading-relaxed text-[#3D5248]">
            <p className="font-display text-sm font-bold text-[#13382C]">
              {isHindi
                ? "गणना पद्धति एवं व्यावहारिक सीमाएं (Methodology & Advisory Scope)"
                : "Classical Methodology & Practical Limitations"}
            </p>
            <p>
              <strong className="text-[#13382C]">
                {isHindi ? "पद्धति:" : "Methodology:"}
              </strong>{" "}
              {isHindi
                ? generalDisclaimer.methodologyHi
                : generalDisclaimer.methodologyEn}
            </p>
            <p>
              <strong className="text-[#9A4D16]">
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
      <nav aria-label={isHindi ? "कैलकुलेटर टूल्स नेविगेशन" : "Calculator tools"} className="mt-6 flex flex-wrap gap-2">
        {jumpItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-10 items-center rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 text-xs font-bold text-[#13382C] transition-colors hover:border-[#C26D2D]"
          >
            {isHindi ? item.labelHi : item.labelEn}
          </a>
        ))}
      </nav>

      <section
        id="devta-mandala"
        className="mt-8 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 sm:p-8"
      >
        <div className="mb-5">
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {isHindi
              ? "0. इंटरैक्टिव 45-देवता मंडल (रेडियल चक्र एवं 9×9 ग्रिड)"
              : "0. Interactive 45-Devta Mandala (Radial Chakra & 9×9 Grid)"}
          </h2>
          <p className="mt-1 text-sm text-[#3D5248]">
            {isHindi
              ? "किसी भी पद (ब्रह्मा, 12 आंतरिक देव या 32 बाहरी पद) को चुनें या 30-सेकंड लक्ष्य खोजक चलाएं।"
              : "Inspect every ring and 9×9 Paramasayika cell—with entrance valence, directional rules, and linked non-demolition remedies."}
          </p>
        </div>

        <MandalaChakra45 initialCode={initialDevtaCode} />

        <div
          data-testid="disclaimer-devta-mandala"
          className="mt-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4 text-xs leading-relaxed text-[#3D5248]"
        >
          <p>
            <strong className="text-[#13382C]">
              {isHindi ? "मंडल पद्धति:" : "Mandala Basis:"}
            </strong>{" "}
            {isHindi
              ? mandalaDisclaimer.methodologyHi
              : mandalaDisclaimer.methodologyEn}
          </p>
          <p className="mt-1">
            <strong className="text-[#9A4D16]">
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
  );
}
