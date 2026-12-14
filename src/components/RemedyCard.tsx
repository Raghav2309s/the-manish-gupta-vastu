"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Plus, Scale, Shield } from "lucide-react";
import type { RemedyProduct } from "@/data/catalog";
import { useApp } from "@/components/AppProvider";

export function RemedyCard({ product }: { product: RemedyProduct }) {
  const { locale, addToCart } = useApp();
  const savingsPct = Math.round(((product.mrpInr - product.priceInr) / product.mrpInr) * 100);

  return (
    <article
      id={product.id}
      data-testid={`remedy-card-${product.id}`}
      className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div>
        {/* Sacred Geometric Emblem Frame + Badges */}
        <div className="devta-grid-bg relative flex h-36 flex-col justify-between rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5">
          <div className="flex items-start justify-between gap-2">
            <span className="rounded-md border border-[#D4A84B] bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-bold text-[#13382C]">
              {locale === "hi" ? product.zoneBadgeHi : product.zoneBadgeEn}
            </span>
            {product.bundleEligible && (
              <span className="rounded-md bg-[#13382C] px-2 py-0.5 text-[11px] font-semibold text-[#D4A84B]">
                10% Bundle
              </span>
            )}
          </div>

          <div className="flex items-end justify-between">
            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="h-11 w-11 text-[#13382C]"
            >
              <rect x="4" y="4" width="40" height="40" rx="4" fill="none" stroke="#D4A84B" strokeWidth="1.5" />
              <polygon points="24,8 40,24 24,40 8,24" fill="none" stroke="#13382C" strokeWidth="1.5" />
              <circle cx="24" cy="24" r="6" fill="#C26D2D" />
            </svg>
            <span className="tabular-nums rounded-md bg-[#FFFFFF]/90 px-2 py-0.5 text-xs font-semibold text-[#C26D2D]">
              Save {savingsPct}%
            </span>
          </div>
        </div>

        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#13382C]">
          <Link
            href={`/shop/product/${product.slug}`}
            className="hover:text-[#C26D2D] transition-colors"
          >
            {locale === "hi" ? product.nameHi : product.nameEn}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-[#3D5248]">
          {locale === "hi" ? product.descriptionHi : product.descriptionEn}
        </p>

        <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#13382C]">
          <span className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FAF7F2] px-2.5 py-1 font-medium">
            <Shield className="h-3.5 w-3.5 text-[#13382C]" aria-hidden="true" />
            {product.puritySpec}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FAF7F2] px-2.5 py-1 font-medium tabular-nums">
            <Scale className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
            {product.weightLabel}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5DEC9] pt-4">
        <div>
          <span className="tabular-nums block text-xs text-[#56685F] line-through">
            MRP ₹{product.mrpInr.toLocaleString("en-IN")}
          </span>
          <span className="tabular-nums font-display text-2xl font-bold text-[#9A4D16]">
            ₹{product.priceInr.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/shop/product/${product.slug}`}
            data-testid={`view-product-${product.id}`}
            className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3 text-xs font-bold text-[#13382C] transition-colors hover:border-[#C26D2D]"
          >
            <span>{locale === "hi" ? "विवरण" : "View Details"}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => addToCart(product.id, true)}
            data-testid={`add-to-cart-${product.id}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#13382C] px-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E] cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
            <span>{locale === "hi" ? "जोड़ें" : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
