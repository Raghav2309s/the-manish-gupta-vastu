"use client";

import React from "react";
import { CalculatorsSuite } from "@/components/CalculatorsSuite";
import { MandalaChakra45 } from "@/components/MandalaChakra45";
import { useApp } from "@/components/AppProvider";
import type { VastuZone } from "@/lib/vastu-math";

export function ToolsPageClient({
  initialZone,
  initialDevtaCode = "N5",
}: {
  initialZone: VastuZone;
  initialDevtaCode?: string;
}) {
  const { locale } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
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

      {/* Quick Anchor Jump Bar */}
      <nav aria-label="Calculator tools" className="mt-6 flex flex-wrap gap-2">
        {[
          { href: "#devta-mandala", label: locale === "hi" ? "0. 45-देवता मंडल चक्र" : "0. 45-Devta Mandala Chakra" },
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

      <section id="devta-mandala" className="mt-8 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 sm:p-8">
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
      </section>

      <div className="mt-10">
        <CalculatorsSuite initialZone={initialZone} />
      </div>
    </div>
  );
}
