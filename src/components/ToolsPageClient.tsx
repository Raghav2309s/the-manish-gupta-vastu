"use client";

import React from "react";
import { CalculatorsSuite } from "@/components/CalculatorsSuite";
import { useApp } from "@/components/AppProvider";
import type { VastuZone } from "@/lib/vastu-math";

export function ToolsPageClient({ initialZone }: { initialZone: VastuZone }) {
  const { locale } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {locale === "hi"
            ? "निःशुल्क वास्तु और वैदिक अंक ज्योतिष कैलकुलेटर"
            : "Free Vastu & Vedic Numerology Calculators"}
        </h1>
        <p className="mt-3 text-base text-[#3D5248]">
          Zero-login spatial utilities built on exact 16-zone Panch Tatva mapping, Ayadi Shadvarga Hasta formulas, 8-point home scoring, and Moolank/Bhagyank numerology.
        </p>
      </div>

      {/* Quick Anchor Jump Bar */}
      <nav aria-label="Calculator tools" className="mt-6 flex flex-wrap gap-2">
        {[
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

      <div className="mt-8">
        <CalculatorsSuite initialZone={initialZone} />
      </div>
    </div>
  );
}
