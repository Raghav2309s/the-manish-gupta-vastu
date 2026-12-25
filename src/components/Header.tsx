"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckCircle2,
  Compass,
  Globe,
  MapPin,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { siteConfig } from "@/config/site";
import { REMEDY_PRODUCTS } from "@/data/catalog";
import { VASTU_GUIDES } from "@/data/guides";
import { COMPASS_DIRECTIONS } from "@/data/compass";
import { PRACTICE_VERTICALS, PRIMARY_NAV_ITEMS } from "@/data/navigation";

interface SearchHit {
  label: string;
  meta: string;
  href: string;
}

export function Header() {
  const { locale, toggleLocale, itemCount, setIsCartOpen } = useApp();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const pillarNavItems = PRIMARY_NAV_ITEMS.filter((item) => item.kind === "pillar");

  const isNavItemActive = (href: string) => {
    if (pathname === href) return true;
    const baseSegment = href.split("/").slice(0, 2).join("/");
    return baseSegment !== "" && baseSegment !== "/" && Boolean(pathname?.startsWith(baseSegment));
  };

  const searchHits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const verticalHits = PRIMARY_NAV_ITEMS.filter(
      (item) =>
        item.labelEn.toLowerCase().includes(q) ||
        item.labelHi.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q),
    ).map((item) => ({
      label: locale === "hi" ? item.labelHi : item.labelEn,
      meta: item.kind === "vertical" ? "Practice Vertical" : "Portal Section",
      href: item.href,
    }));

    const productHits = REMEDY_PRODUCTS.filter(
      (p) =>
        p.nameEn.toLowerCase().includes(q) ||
        p.nameHi.toLowerCase().includes(q) ||
        p.zoneBadgeEn.toLowerCase().includes(q) ||
        p.categoryLabelEn.toLowerCase().includes(q),
    ).map((p) => ({
      label: locale === "hi" ? p.nameHi : p.nameEn,
      meta: `₹${p.priceInr.toLocaleString("en-IN")} · ${p.zoneBadgeEn}`,
      href: `/shop/product/${p.slug}`,
    }));

    const devtaHits = COMPASS_DIRECTIONS.filter(
      (d) =>
        d.labelEn.toLowerCase().includes(q) ||
        d.devtaFocus.toLowerCase().includes(q) ||
        d.element.toLowerCase().includes(q),
    ).map((d) => ({
      label: `${d.labelEn} · ${d.devtaFocus}`,
      meta: `${d.element} Tatva · Vastu & Astro-Vastu`,
      href: `/tools?direction=${d.direction}#zone-color`,
    }));

    const guideHits = VASTU_GUIDES.filter(
      (g) =>
        g.titleEn.toLowerCase().includes(q) ||
        g.summaryEn.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q),
    ).map((g) => ({
      label: locale === "hi" ? g.titleHi : g.titleEn,
      meta: `Knowledge Centre · ${g.readTimeMin} min read`,
      href: `/guides/${g.slug}`,
    }));

    return [...verticalHits, ...productHits, ...devtaHits, ...guideHits].slice(0, 8);
  }, [query, locale]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FAF7F2]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Row 1: Brand + Predictive Search + Bilingual & Cart Controls */}
        <div className="flex min-h-16 items-center justify-between gap-2 py-2.5 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] text-[#13382C] transition-colors hover:border-[#13382C] lg:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link href="/" className="flex min-w-0 items-center gap-2.5 group">
              <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4A84B] bg-[#13382C] text-[#D4A84B] sm:flex sm:h-10 sm:w-10">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="font-display text-xs font-bold tracking-tight text-[#13382C] sm:truncate sm:text-lg">
                  {siteConfig.brandName}
                </span>
                <span className="hidden truncate text-xs font-medium text-[#56685F] sm:block">
                  {locale === "hi" ? siteConfig.taglineHi : siteConfig.taglineEn} · {siteConfig.city}
                </span>
              </span>
            </Link>
          </div>

          {/* Predictive Search Bar (Inline on md+, wrapped row on <md) */}
          <div className="relative hidden flex-1 max-w-xl md:block">
            <label htmlFor="portal-predictive-search" className="sr-only">
              {locale === "hi"
                ? "वास्तु, अंक ज्योतिष, मूर्तियां, 45-देवता या गाइड खोजें"
                : "Search Vastu, Numerology, idols, 45-Devta zones, yantras, or guides"}
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#56685F]"
                aria-hidden="true"
              />
              <input
                id="portal-predictive-search"
                type="search"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "hi"
                    ? "खोजें: मूलांक, कुबेर जी, श्री यंत्र, 45-देवता, फैक्ट्री वास्तु..."
                    : "Search: Numerology, Kuber Ji, Shree Yantra, 45-Devta, Factory Vastu..."
                }
                className="min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] pl-10 pr-4 text-sm text-[#13382C] placeholder:text-[#56685F] focus:border-[#13382C] focus:outline-none"
              />
            </div>

            {searchFocused && query.trim().length > 0 && (
              <div
                role="listbox"
                aria-label="Search suggestions"
                className="absolute left-0 right-0 top-12 z-50 rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-2 shadow-lg"
              >
                {searchHits.length === 0 ? (
                  <p className="px-3 py-2 text-sm text-[#56685F]">
                    {locale === "hi"
                      ? "कोई मेल नहीं मिला। 'Numerology', 'Shree Yantra' या 'North' खोजें।"
                      : "No direct matches. Try 'Numerology', 'Shree Yantra', 'North', or 'Brass'."}
                  </p>
                ) : (
                  <ul className="divide-y divide-[#E5DEC9]">
                    {searchHits.map((hit) => (
                      <li key={`${hit.href}-${hit.label}`}>
                        <Link
                          href={hit.href}
                          onClick={() => setQuery("")}
                          className="flex items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[#FAF7F2]"
                        >
                          <span className="font-semibold text-[#13382C]">{hit.label}</span>
                          <span className="text-xs font-medium text-[#56685F]">{hit.meta}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "en" ? "Switch language to Hindi" : "Switch language to English"}
              data-testid="locale-toggle"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-2.5 text-xs font-semibold text-[#13382C] transition-colors hover:border-[#C26D2D] sm:px-3 sm:text-sm cursor-pointer"
            >
              <Globe className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
              <span className="sm:hidden">{locale === "en" ? "EN / हिं" : "हिं / EN"}</span>
              <span className="hidden sm:inline">
                {locale === "en" ? "English / हिंदी" : "हिंदी / English"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open remedy cart (${itemCount} items)`}
              data-testid="cart-open-button"
              className="relative inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#13382C] bg-[#13382C] px-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E] sm:gap-2 sm:px-3.5 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
              <span className="hidden sm:inline">{locale === "hi" ? "कार्ट" : "Cart"}</span>
              <span
                data-testid="cart-count-badge"
                className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C26D2D] px-1.5 text-xs font-bold text-[#FFFFFF]"
              >
                {itemCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Predictive Search Row (<md) */}
        <div className="relative pb-2.5 md:hidden">
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#56685F]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label={
                locale === "hi"
                  ? "वास्तु, अंक ज्योतिष, मूर्तियां या गाइड खोजें"
                  : "Search Vastu, Numerology, remedies, or guides"
              }
              value={query}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === "hi"
                  ? "खोजें: मूलांक, कुबेर जी, श्री यंत्र, 45-देवता..."
                  : "Search: Numerology, Kuber Ji, Shree Yantra, 45-Devta..."
              }
              className="min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] pl-10 pr-4 text-sm text-[#13382C] placeholder:text-[#56685F] focus:border-[#13382C] focus:outline-none"
            />
          </div>

          {searchFocused && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Mobile search suggestions"
              className="absolute left-0 right-0 top-12 z-50 rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-2 shadow-lg"
            >
              {searchHits.length === 0 ? (
                <p className="px-3 py-2 text-sm text-[#56685F]">
                  {locale === "hi"
                    ? "कोई मेल नहीं मिला। 'Numerology' या 'Shree Yantra' खोजें।"
                    : "No direct matches. Try 'Numerology' or 'Shree Yantra'."}
                </p>
              ) : (
                <ul className="divide-y divide-[#E5DEC9]">
                  {searchHits.map((hit) => (
                    <li key={`m-${hit.href}-${hit.label}`}>
                      <Link
                        href={hit.href}
                        onClick={() => setQuery("")}
                        className="flex items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[#FAF7F2]"
                      >
                        <span className="font-semibold text-[#13382C]">{hit.label}</span>
                        <span className="text-xs font-medium text-[#56685F]">{hit.meta}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Row 2 (Desktop): 5 Practice Verticals + Knowledge Centre + About Manish Gupta */}
        <div className="hidden items-center justify-between gap-3 border-t border-[#E5DEC9]/80 py-1.5 lg:flex">
          <nav
            aria-label="Primary Navigation"
            data-testid="primary-nav"
            className="flex flex-wrap items-center gap-1"
          >
            {PRACTICE_VERTICALS.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#13382C] text-[#FAF7F2]"
                      : "text-[#13382C] hover:bg-[#FFFFFF] hover:text-[#C26D2D]"
                  }`}
                >
                  {locale === "hi" ? item.labelHi : item.labelEn}
                </Link>
              );
            })}

            <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-[#D4A84B]/60" />

            {pillarNavItems.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#13382C] text-[#FAF7F2]"
                      : "text-[#3D5248] hover:bg-[#FFFFFF] hover:text-[#13382C]"
                  }`}
                >
                  {locale === "hi" ? item.labelHi : item.labelEn}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
              pathname === "/contact"
                ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                : "border-[#E5DEC9] bg-[#FFFFFF] text-[#13382C] hover:border-[#C26D2D]"
            }`}
          >
            <MapPin className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
            <span>{locale === "hi" ? "स्टूडियो संपर्क" : "Jodhpur Studio"}</span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E5DEC9] bg-[#FFFFFF] px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="space-y-4">
            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#9A4D16]">
                {locale === "hi" ? "5 मुख्य अभ्यास स्तंभ" : "Five Practice Verticals"}
              </p>
              <div className="mt-1.5 flex flex-col gap-1">
                {PRACTICE_VERTICALS.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-11 items-center rounded-xl px-3 text-base font-semibold ${
                      isNavItemActive(item.href)
                        ? "bg-[#13382C] text-[#FAF7F2]"
                        : "text-[#13382C] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    {locale === "hi" ? item.labelHi : item.labelEn}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E5DEC9] pt-3">
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#56685F]">
                {locale === "hi" ? "ज्ञान केंद्र एवं परिचय" : "Knowledge & Studio"}
              </p>
              <div className="mt-1.5 flex flex-col gap-1">
                {pillarNavItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-11 items-center rounded-xl px-3 text-base font-medium ${
                      isNavItemActive(item.href)
                        ? "bg-[#13382C] text-[#FAF7F2]"
                        : "text-[#13382C] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    {locale === "hi" ? item.labelHi : item.labelEn}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium text-[#13382C] hover:bg-[#FAF7F2]"
                >
                  {locale === "hi" ? "स्टूडियो व संपर्क" : "Contact & Studio Location"}
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}

      {/* 4-Item Emerald Trust Strip */}
      <div className="bg-[#13382C] text-[#FAF7F2]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-1.5 px-4 py-2 text-xs font-medium sm:grid-cols-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#D4A84B]" aria-hidden="true" />
            <span>{locale === "hi" ? "100% प्रमाणित उत्पाद" : "100% Authentic Items"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 shrink-0 text-[#D4A84B]" aria-hidden="true" />
            <span>{locale === "hi" ? "₹4,000+ पर मुफ्त शिपिंग" : "Free Shipping ₹4,000+"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#D4A84B]" aria-hidden="true" />
            <span>{locale === "hi" ? "30-दिन रिटर्न सुविधा" : "30-Day Returns"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D4A84B]" aria-hidden="true" />
            <span>{locale === "hi" ? "1,000+ संतुष्ट परिवार" : "1,000+ Families Guided"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
