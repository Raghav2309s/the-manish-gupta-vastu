"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Truck } from "lucide-react";
import { REMEDY_PRODUCTS, type ProductCategorySlug } from "@/data/catalog";
import { RemedyCard } from "@/components/RemedyCard";
import { useApp } from "@/components/AppProvider";

const CATEGORY_TABS: Array<{
  slug: "all" | ProductCategorySlug;
  labelEn: string;
  labelHi: string;
}> = [
  { slug: "all", labelEn: "All Remedies", labelHi: "सभी उपाय" },
  { slug: "idols", labelEn: "Brass Idols", labelHi: "पीतल मूर्तियां" },
  { slug: "yantras", labelEn: "Energized Yantras", labelHi: "सिद्ध यंत्र" },
  { slug: "strips-rods", labelEn: "Metal Strips & Rods", labelHi: "धातु पट्टियां व रॉड" },
  { slug: "remedies", labelEn: "Energy Kits", labelHi: "ऊर्जा किट" },
];

export function ShopCategoryClient({ activeCategory }: { activeCategory: string }) {
  const { locale } = useApp();

  const filtered =
    activeCategory === "all" ||
    !["idols", "yantras", "strips-rods", "remedies"].includes(activeCategory)
      ? REMEDY_PRODUCTS
      : REMEDY_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
            {locale === "hi"
              ? "प्रामाणिक वास्तु यंत्र, मूर्तियां एवं उपाय"
              : "Authentic Brass Idols, Yantras & Non-Demolition Strips"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
            Verified purity & exact weights. Combine any 2+ items for an automatic 10% bundle discount and free shipping at ₹4,000+.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4A84B] bg-[#FFFFFF] px-3 py-2 text-[#13382C]">
            <Truck className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
            Free Shipping ₹4,000+
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#13382C] px-3 py-2 text-[#D4A84B]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            10% Bundle on 2+ Remedies
          </span>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <nav aria-label="Shop categories" className="mt-7 flex flex-wrap gap-2">
        {CATEGORY_TABS.map((tab) => {
          const isCurrent =
            activeCategory === tab.slug ||
            (tab.slug === "all" &&
              !["idols", "yantras", "strips-rods", "remedies"].includes(activeCategory));
          return (
            <Link
              key={tab.slug}
              href={`/shop/${tab.slug}`}
              className={`inline-flex min-h-11 items-center rounded-xl border px-4 text-sm font-semibold transition-colors ${
                isCurrent
                  ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                  : "border-[#E5DEC9] bg-[#FFFFFF] text-[#13382C] hover:border-[#C26D2D]"
              }`}
            >
              {locale === "hi" ? tab.labelHi : tab.labelEn}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <RemedyCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
