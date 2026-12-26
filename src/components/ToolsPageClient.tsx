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
  const generalDisclaimer = CALCULATOR_DISCLAIMERS.general;
  const mandalaDisclaimer = CALCULATOR_DISCLAIMERS["devta-mandala"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
          {locale === "hi"
            ? "स्तंभ 01 · वास्तु एवं एस्ट्रो-वास्तु निदान"
            : "Vertical 01 · Vastu & Astro-Vastu Diagnostics"}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {locale === "hi"
            ? "निःशुल्क वास्तु, 45-देवता चक्र और वैदिक अंक ज्योतिष कैलकुलेटर"
            : "Free Vastu, 45-Devta Mandala & Vedic Numerology Tools"}
        </h1>
        <p className="mt-3 text-base text-[#3D5248]">
          {locale === "hi"
            ? "16-ज़ोन पंच तत्व मानचित्र, 45-देवता ऊर्जा मंडल, आयादि हस्त सूत्र, 8-बिंदु वास्तु स्कोरिंग और मूलांक/भाग्यांक कैलकुलेटर।"
            : "Zero-login spatial utilities built on exact 45-Devta field mapping, 16-zone Panch Tatva colors, Ayadi Shadvarga Hasta formulas, 8-point home scoring, and Moolank/Bhagyank numerology."}
        </p>
      </div>

      {/* Global Methodology & Scope Limitations Banner */}
      <aside
        data-testid="tools-general-disclaimer"
        aria-label={locale === "hi" ? "गणना पद्धति एवं सीमाएं" : "Methodology and scope limitations"}
        className="mt-6 rounded-2xl border border-[#D4A84B] bg-[#FFFFFF] p-5"
      >
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9A4D16]" aria-hidden="true" />
          <div className="space-y-1.5 text-xs leading-relaxed text-[#3D5248]">
            <p className="font-display text-sm font-bold text-[#13382C]">
              {locale === "hi"
                ? "गणना पद्धति एवं व्यावहारिक सीमाएं (Methodology & Advisory Scope)"
                : "Classical Methodology & Practical Limitations"}
            </p>
            <p>
              <strong className="text-[#13382C]">
                {locale === "hi" ? "पद्धति:" : "Methodology:"}
              </strong>{" "}
              {locale === "hi"
                ? generalDisclaimer.methodologyHi
                : generalDisclaimer.methodologyEn}
            </p>
            <p>
              <strong className="text-[#9A4D16]">
                {locale === "hi" ? "सीमाएं:" : "Limitations:"}
              </strong>{" "}
              {locale === "hi"
                ? generalDisclaimer.limitationHi
                : generalDisclaimer.limitationEn}
            </p>
          </div>
        </div>
      </aside>

      {/* Quick Anchor Jump Bar */}
      <nav aria-label="Calculator tools" className="mt-6 flex flex-wrap gap-2">
        {[
          {
            href: "#devta-mandala",
            label: locale === "hi" ? "0. 45-देवता मंडल चक्र" : "0. 45-Devta Mandala Chakra",
          },
          { href: "#zone-color", label: "1. Zone Color Tool" },
          { href: "#ayadi", label: "2. Ayadi Hasta Calculator" },
          { href: "#home-scorer", label: "3. 60-Second Home Bar Chart" },
          { href: "#numerology", label: "4. Moolank & Bhagyank" },
          { href: "#panch-tatva", label: "5 & 6. Panch Tatva Matrix" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-10 items-center rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 text-xs font-bold text-[#13382C] hover:border-[#C26D2D]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <section
        id="devta-mandala"
        className="mt-8 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 sm:p-8"
      >
        <div className="mb-5">
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi"
              ? "0. इंटरैक्टिव 45-देवता मंडल (रेडियल चक्र एवं 9×9 ग्रिड)"
              : "0. Interactive 45-Devta Mandala (Radial Chakra & 9×9 Grid)"}
          </h2>
          <p className="mt-1 text-sm text-[#3D5248]">
            {locale === "hi"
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
              {locale === "hi" ? "मंडल पद्धति:" : "Mandala Basis:"}
            </strong>{" "}
            {locale === "hi"
              ? mandalaDisclaimer.methodologyHi
              : mandalaDisclaimer.methodologyEn}
          </p>
          <p className="mt-1">
            <strong className="text-[#9A4D16]">
              {locale === "hi" ? "सीमा:" : "Limitation:"}
            </strong>{" "}
            {locale === "hi"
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
