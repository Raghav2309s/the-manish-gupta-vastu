"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Truck } from "lucide-react";
import { REMEDY_PRODUCTS, type ProductCategorySlug } from "@/data/catalog";
import { PageHeroBanner } from "@/components/PageHeroBanner";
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
  const isHindi = locale === "hi";

  const filtered =
    activeCategory === "all" ||
    !["idols", "yantras", "strips-rods", "remedies"].includes(activeCategory)
      ? REMEDY_PRODUCTS
      : REMEDY_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      <PageHeroBanner
        isHindi={isHindi}
        eyebrow={
          isHindi
            ? "प्रामाणिक वास्तु धातु उपाय · शून्य तोड़फोड़"
            : "Sacred Remedies Shop · Zero-Demolition Metallurgy"
        }
        title={
          isHindi
            ? "प्रामाणिक वास्तु यंत्र, मूर्तियां एवं धातु पट्टियां"
            : "Authentic Brass Idols, Yantras & Non-Demolition Strips"
        }
        subtitle={
          isHindi
            ? "सत्यापित धातु शुद्धता व सटीक वजन। किसी भी 2+ उपायों पर 10% बंडल छूट और ₹4,000+ पर निःशुल्क शिपिंग।"
            : "Verified metallurgical purity and exact weights. Combine any 2+ items for an automatic 10% bundle discount and free shipping at ₹4,000+."
        }
        actions={
          <div className="flex flex-wrap gap-2.5 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#C8A25A]/45 bg-[#311E16] px-3.5 py-2 text-[#FAF8F5]">
              <Truck className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
              {isHindi ? "₹4,000+ पर मुफ्त शिपिंग" : "Free Shipping ₹4,000+"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#C8A25A]/45 bg-[#6E1D1B] px-3.5 py-2 text-[#FAF8F5]">
              <Sparkles className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
              {isHindi ? "2+ उपायों पर 10% बंडल छूट" : "10% Bundle on 2+ Remedies"}
            </span>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Category Filter Tabs */}
        <nav aria-label="Shop categories" className="flex flex-wrap gap-2">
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
                    ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                    : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                }`}
              >
                {isHindi ? tab.labelHi : tab.labelEn}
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
    </div>
  );
}
