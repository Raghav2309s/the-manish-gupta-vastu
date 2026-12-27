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
      className="editorial-surface flex flex-col justify-between rounded-[4px] p-5 transition-colors hover:border-[#6E1D1B]"
    >
      <div>
        {/* Sacred Geometric Emblem Frame + Badges */}
        <div className="devta-grid-bg relative flex h-36 flex-col justify-between rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3.5">
          <div className="flex items-start justify-between gap-2">
            <span className="rounded-md border border-[#C8A25A]/60 bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-bold text-[#23150F]">
              {locale === "hi" ? product.zoneBadgeHi : product.zoneBadgeEn}
            </span>
            {product.bundleEligible && (
              <span className="rounded-md bg-[#23150F] px-2 py-0.5 text-[11px] font-semibold text-[#C8A25A]">
                10% Bundle
              </span>
            )}
          </div>

          <div className="flex items-end justify-between">
            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="h-11 w-11 text-[#23150F]"
            >
              <rect x="4" y="4" width="40" height="40" rx="4" fill="none" stroke="#C8A25A" strokeWidth="1.5" />
              <polygon points="24,8 40,24 24,40 8,24" fill="none" stroke="#23150F" strokeWidth="1.5" />
              <circle cx="24" cy="24" r="6" fill="#6E1D1B" />
            </svg>
            <span className="tabular-nums rounded-md bg-[#FFFFFF]/95 px-2 py-0.5 text-xs font-semibold text-[#6E1D1B]">
              Save {savingsPct}%
            </span>
          </div>
        </div>

        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#23150F]">
          <Link
            href={`/shop/product/${product.slug}`}
            className="transition-colors hover:text-[#6E1D1B]"
          >
            {locale === "hi" ? product.nameHi : product.nameEn}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-[#55443B]">
          {locale === "hi" ? product.descriptionHi : product.descriptionEn}
        </p>

        <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#23150F]">
          <span className="inline-flex items-center gap-1 rounded-md border border-[#E6DFD3] bg-[#FAF8F5] px-2.5 py-1 font-medium">
            <Shield className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
            {product.puritySpec}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-[#E6DFD3] bg-[#FAF8F5] px-2.5 py-1 font-medium tabular-nums">
            <Scale className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
            {product.weightLabel}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E6DFD3] pt-4">
        <div>
          <span className="tabular-nums block text-xs text-[#6E5B50] line-through">
            MRP ₹{product.mrpInr.toLocaleString("en-IN")}
          </span>
          <span className="tabular-nums font-display text-2xl font-bold text-[#6E1D1B]">
            ₹{product.priceInr.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/shop/product/${product.slug}`}
            data-testid={`view-product-${product.id}`}
            className="inline-flex min-h-11 items-center gap-1 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3 text-xs font-bold text-[#23150F] transition-colors hover:border-[#6E1D1B]"
          >
            <span>{locale === "hi" ? "विवरण" : "View Details"}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => addToCart(product.id, true)}
            data-testid={`add-to-cart-${product.id}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-[#6E1D1B] px-3.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
            <span>{locale === "hi" ? "जोड़ें" : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
