"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  X,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  buildMailtoHref,
  buildPhoneHref,
  getStudioLocationLabel,
  siteConfig,
} from "@/config/site";

interface DropdownSubItem {
  href: string;
  labelEn: string;
  labelHi: string;
  descEn: string;
  descHi: string;
}

const VASTU_DROPDOWN_ITEMS: DropdownSubItem[] = [
  {
    href: "/consultation#residential-review",
    labelEn: "Residential",
    labelHi: "आवासीय वास्तु",
    descEn: "Homes, flats & plots without demolition",
    descHi: "घर, फ्लैट व प्लॉट — बिना तोड़फोड़ संतुलन",
  },
  {
    href: "/consultation#commercial-audit",
    labelEn: "Commercial",
    labelHi: "व्यावसायिक वास्तु",
    descEn: "Offices, retail stores & clinics",
    descHi: "ऑफिस, शोरूम व व्यावसायिक परिसर",
  },
  {
    href: "/consultation#industrial-factory-vastu",
    labelEn: "Industrial",
    labelHi: "औद्योगिक व फैक्ट्री",
    descEn: "Factories, sheds & machinery layouts",
    descHi: "फैक्ट्री, मशीनरी व डिस्पैच लेआउट",
  },
];

const NUMEROLOGY_DROPDOWN_ITEMS: DropdownSubItem[] = [
  {
    href: "/numerology#personal-numerology",
    labelEn: "Personal",
    labelHi: "व्यक्तिगत अंक ज्योतिष",
    descEn: "Moolank, Bhagyank, name & house sync",
    descHi: "मूलांक, भाग्यांक, नाम व मकान सामंजस्य",
  },
  {
    href: "/numerology#business-numerology",
    labelEn: "Business",
    labelHi: "व्यावसायिक अंक ज्योतिष",
    descEn: "Brand naming, partner & unit numbers",
    descHi: "ब्रांड नाम, पार्टनर व ऑफिस अंक मिलान",
  },
];

export function Header() {
  const { locale, toggleLocale, itemCount, setIsCartOpen } = useApp();
  const pathname = usePathname();
  const isHindi = locale === "hi";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"vastu" | "numerology" | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const syncHeaderHeight = () => {
      const height = Math.round(el.getBoundingClientRect().height * 100) / 100;
      if (height > 0) {
        document.documentElement.style.setProperty("--site-header-h", `${height}px`);
      }
    };

    syncHeaderHeight();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncHeaderHeight);
      return () => window.removeEventListener("resize", syncHeaderHeight);
    }

    const observer = new ResizeObserver(() => {
      syncHeaderHeight();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isNavItemActive = (href: string) => {
    if (pathname === href) return true;
    const baseSegment = href.split("/").slice(0, 2).join("/");
    return baseSegment !== "" && baseSegment !== "/" && Boolean(pathname?.startsWith(baseSegment));
  };

  const phoneHref = buildPhoneHref();
  const mailHref = buildMailtoHref();
  const studioLocation = getStudioLocationLabel();

  return (
    <>
      {/* Slim Dark Espresso Top Utility Bar */}
      <div
        data-testid="header-utility-strip"
        className="border-b border-[#C8A25A]/20 bg-[#23150F] text-[#E5DBC9] md:h-10"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-3 py-1.5 text-[11px] font-medium sm:px-6 sm:text-xs lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8A25A]" aria-hidden="true" />
              <span className="hidden truncate md:inline">{studioLocation}</span>
              <span className="truncate md:hidden">
                {isHindi ? "पाल रोड, जोधपुर" : "Pal Road, Jodhpur"}
              </span>
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-[#C8A25A]/30 sm:inline-block" />
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#C8A25A]" aria-hidden="true" />
              <span>{isHindi ? siteConfig.studioHoursHi : siteConfig.studioHoursEn}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {phoneHref && (
              <a
                href={phoneHref}
                className="tabular-nums inline-flex items-center gap-1 text-[#FAF8F5] transition-colors hover:text-[#C8A25A]"
              >
                <Phone className="h-3 w-3 shrink-0 text-[#C8A25A]" aria-hidden="true" />
                <span>{siteConfig.phoneNumber}</span>
              </a>
            )}
            {mailHref && (
              <>
                <span aria-hidden="true" className="hidden h-3 w-px bg-[#C8A25A]/30 lg:inline-block" />
                <a
                  href={mailHref}
                  className="hidden items-center gap-1 text-[#E5DBC9] transition-colors hover:text-[#C8A25A] lg:inline-flex"
                >
                  <Mail className="h-3 w-3 shrink-0 text-[#C8A25A]" aria-hidden="true" />
                  <span>{siteConfig.contactEmail}</span>
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FFFFFF]/98 backdrop-blur-sm"
      >
      {/* Main White Single-Row Navbar */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-6 xl:px-8">
        <div className="flex min-h-16 items-center justify-between gap-1.5 py-2 sm:gap-3 md:h-[4.5rem] md:py-0">
          {/* Left: Mobile Menu Trigger + Brand Wordmark */}
          <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] text-[#23150F] transition-colors hover:border-[#6E1D1B] lg:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link href="/" className="flex min-w-0 flex-col leading-tight">
              <span className="whitespace-nowrap font-display text-[min(13px,3.5vw)] font-bold tracking-tight text-[#23150F] min-[375px]:text-sm sm:text-base xl:text-lg">
                {siteConfig.brandName}
              </span>
              <span className="hidden text-[11px] font-medium text-[#6E5B50] sm:block lg:hidden xl:block">
                {isHindi ? siteConfig.taglineHi : siteConfig.taglineEn} · {siteConfig.city}
              </span>
            </Link>
          </div>

          {/* Center: Single-Row Desktop Navigation (never hidden behind a hamburger on desktop) */}
          <nav
            aria-label="Primary Navigation"
            data-testid="primary-nav"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            <Link
              href="/about"
              className={`whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] ${
                isNavItemActive("/about")
                  ? "bg-[#6E1D1B] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
              }`}
            >
              {isHindi ? "परिचय" : "About"}
            </Link>

            {/* Vastu Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("vastu")}
              onMouseLeave={() => setOpenDropdown((cur) => (cur === "vastu" ? null : cur))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "vastu"}
                aria-haspopup="menu"
                onClick={() => setOpenDropdown((cur) => (cur === "vastu" ? null : "vastu"))}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] cursor-pointer ${
                  isNavItemActive("/consultation")
                    ? "bg-[#6E1D1B] text-[#FAF8F5]"
                    : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
                }`}
              >
                <span>{isHindi ? "वास्तु" : "Vastu"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${openDropdown === "vastu" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "vastu" && (
                <div
                  role="menu"
                  aria-label="Vastu consultations"
                  className="dropdown-menu-reveal absolute left-0 top-full z-50 w-64 pt-1.5"
                >
                  <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-1.5 shadow-lg">
                    {VASTU_DROPDOWN_ITEMS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-[4px] px-3 py-2 transition-colors hover:bg-[#FAF8F5]"
                      >
                        <span className="block text-xs font-bold text-[#23150F]">
                          {isHindi ? sub.labelHi : sub.labelEn}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#6E5B50]">
                          {isHindi ? sub.descHi : sub.descEn}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Numerology Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("numerology")}
              onMouseLeave={() => setOpenDropdown((cur) => (cur === "numerology" ? null : cur))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "numerology"}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((cur) => (cur === "numerology" ? null : "numerology"))
                }
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] cursor-pointer ${
                  isNavItemActive("/numerology")
                    ? "bg-[#6E1D1B] text-[#FAF8F5]"
                    : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
                }`}
              >
                <span>{isHindi ? "अंक ज्योतिष" : "Numerology"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${openDropdown === "numerology" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === "numerology" && (
                <div
                  role="menu"
                  aria-label="Numerology consultations"
                  className="dropdown-menu-reveal absolute left-0 top-full z-50 w-64 pt-1.5"
                >
                  <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-1.5 shadow-lg">
                    {NUMEROLOGY_DROPDOWN_ITEMS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-[4px] px-3 py-2 transition-colors hover:bg-[#FAF8F5]"
                      >
                        <span className="block text-xs font-bold text-[#23150F]">
                          {isHindi ? sub.labelHi : sub.labelEn}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#6E5B50]">
                          {isHindi ? sub.descHi : sub.descEn}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/tools"
              className={`whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] ${
                isNavItemActive("/tools")
                  ? "bg-[#6E1D1B] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
              }`}
            >
              {isHindi ? "निःशुल्क टूल्स" : "Free Tools"}
            </Link>

            <Link
              href="/shop/all"
              className={`whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] ${
                isNavItemActive("/shop/all")
                  ? "bg-[#6E1D1B] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
              }`}
            >
              {isHindi ? "स्टोर" : "Shop"}
            </Link>

            <Link
              href="/academy"
              className={`whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] ${
                isNavItemActive("/academy")
                  ? "bg-[#6E1D1B] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
              }`}
            >
              {isHindi ? "अकादमी" : "Academy"}
            </Link>

            <Link
              href="/guides"
              className={`whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] ${
                isNavItemActive("/guides")
                  ? "bg-[#6E1D1B] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
              }`}
            >
              {isHindi ? "ब्लॉग" : "Blog"}
            </Link>

            <Link
              href="/contact"
              className={`whitespace-nowrap rounded-[4px] px-2 py-2 text-xs font-semibold transition-colors xl:px-2.5 xl:text-[13px] ${
                isNavItemActive("/contact")
                  ? "bg-[#6E1D1B] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FAF8F5] hover:text-[#6E1D1B]"
              }`}
            >
              {isHindi ? "संपर्क" : "Contact"}
            </Link>
          </nav>

          {/* Right: EN|हिंदी Toggle, Cart Icon Badge, Maroon Book Consultation CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "en" ? "Switch language to Hindi" : "Switch language to English"}
              data-testid="locale-toggle"
              className="inline-flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-2 text-xs font-semibold text-[#23150F] transition-colors hover:border-[#6E1D1B] sm:px-2.5 cursor-pointer"
            >
              <span className="sm:hidden">{locale === "en" ? "EN | हिं" : "हिं | EN"}</span>
              <span className="hidden sm:inline">
                {locale === "en" ? "EN | हिंदी" : "हिंदी | EN"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open remedy cart (${itemCount} items)`}
              data-testid="cart-open-button"
              className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-2.5 text-sm font-semibold text-[#23150F] transition-colors hover:border-[#6E1D1B] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#6E1D1B]" aria-hidden="true" />
              <span
                data-testid="cart-count-badge"
                className="tabular-nums absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-[4px] bg-[#6E1D1B] px-1.5 text-[11px] font-bold text-[#FAF8F5] ring-2 ring-[#FFFFFF]"
              >
                {itemCount}
              </span>
            </button>

            <Link
              href="/consultation"
              className="hidden min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[4px] bg-[#6E1D1B] px-3.5 text-xs font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] md:inline-flex xl:px-4 xl:text-[13px]"
            >
              {isHindi ? "परामर्श बुक करें" : "Book Consultation"}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer (<1024px) */}
      </header>
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[var(--site-header-h)] z-30 max-h-[calc(100dvh-var(--site-header-h))] overflow-y-auto border-t border-[#E6DFD3] bg-[#FFFFFF] px-4 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="space-y-4">
            <Link
              href="/consultation"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 w-full items-center justify-center rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-bold text-[#FAF8F5] hover:bg-[#7A1F1D]"
            >
              {isHindi ? "परामर्श बुक करें" : "Book Consultation"}
            </Link>

            <div className="grid gap-1">
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-[4px] px-3 text-sm font-semibold text-[#23150F] hover:bg-[#FAF8F5]"
              >
                {isHindi ? "मनीष गुप्ता परिचय" : "About Manish Gupta"}
              </Link>

              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-2.5">
                <p className="px-1 text-[11px] font-bold text-[#6E1D1B]">
                  {isHindi ? "वास्तु परामर्श" : "Vastu Consultations"}
                </p>
                <div className="mt-1 grid gap-1">
                  {VASTU_DROPDOWN_ITEMS.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-[4px] px-2.5 text-sm font-medium text-[#23150F] hover:bg-[#FFFFFF]"
                    >
                      <span>{isHindi ? sub.labelHi : sub.labelEn}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-2.5">
                <p className="px-1 text-[11px] font-bold text-[#6E1D1B]">
                  {isHindi ? "अंक ज्योतिष" : "Numerology Consultations"}
                </p>
                <div className="mt-1 grid gap-1">
                  {NUMEROLOGY_DROPDOWN_ITEMS.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-[4px] px-2.5 text-sm font-medium text-[#23150F] hover:bg-[#FFFFFF]"
                    >
                      <span>{isHindi ? sub.labelHi : sub.labelEn}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {[
                { href: "/tools", en: "Free Tools & 45-Devta Mandala", hi: "निःशुल्क टूल्स व 45-देवता चक्र" },
                { href: "/shop/all", en: "Sacred Remedies Shop", hi: "वास्तु उपाय स्टोर" },
                { href: "/academy", en: "Vastu & Numerology Academy", hi: "वास्तु एवं अंक अकादमी" },
                { href: "/guides", en: "Blog & Knowledge Centre", hi: "ब्लॉग व ज्ञान केंद्र" },
                { href: "/contact", en: "Contact & Jodhpur Studio", hi: "संपर्क व जोधपुर स्टूडियो" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-11 items-center rounded-[4px] px-3 text-sm font-semibold ${
                    isNavItemActive(item.href)
                      ? "bg-[#6E1D1B] text-[#FAF8F5]"
                      : "text-[#23150F] hover:bg-[#FAF8F5]"
                  }`}
                >
                  {isHindi ? item.hi : item.en}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
