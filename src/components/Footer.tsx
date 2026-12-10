"use client";

import React from "react";
import Link from "next/link";
import { Compass, MapPin, ShieldCheck, Smartphone, Star } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { getStudioLocationLabel, siteConfig } from "@/config/site";

export function Footer() {
  const { locale } = useApp();

  return (
    <footer className="border-t border-[#E5DEC9] bg-[#13382C] pb-24 pt-14 text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Ecosystem Strip */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#FAF7F2]/15 pb-10 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <Compass className="h-6 w-6 text-[#D4A84B]" aria-hidden="true" />
              <span className="font-display text-xl font-bold tracking-tight">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm text-[#FAF7F2]/80">
              {locale === "hi"
                ? `${siteConfig.practitionerName} · ${siteConfig.city} आधारित आवासीय, व्यावसायिक और औद्योगिक वास्तु एवं वैदिक अंक ज्योतिष केंद्र। बिना तोड़फोड़ के प्रमाणिक समाधान।`
                : `${siteConfig.practitionerName} · ${siteConfig.city}-anchored Residential, Commercial & Industrial Vastu Shastra and Vedic Numerology practice. Ethical, non-demolition spatial alignment.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#D4A84B]/50 bg-[#1E4D3E] px-3.5 py-2 text-xs">
              <Star className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
              <span>1,000+ Families Guided · 45-Devta Specialist</span>
            </div>
            <Link
              href="/tools"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#FAF7F2]/25 px-3.5 text-xs font-semibold text-[#FAF7F2] hover:border-[#D4A84B]"
            >
              <Smartphone className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
              <span>Web Kundli & Tools Portal</span>
            </Link>
          </div>
        </div>

        {/* 4-Column Sitemap + Studio Contact Status */}
        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D4A84B]">
              {locale === "hi" ? "वास्तु सेवाएं व उपाय" : "Services & Remedies"}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FAF7F2]/85">
              <li><Link href="/consultation#residential" className="hover:text-[#D4A84B]">Residential Vastu</Link></li>
              <li><Link href="/consultation#commercial" className="hover:text-[#D4A84B]">Commercial & Office Vastu</Link></li>
              <li><Link href="/consultation#industrial" className="hover:text-[#D4A84B]">Industrial & Factory Vastu</Link></li>
              <li><Link href="/shop/idols" className="hover:text-[#D4A84B]">Sacred Brass Idols</Link></li>
              <li><Link href="/shop/yantras" className="hover:text-[#D4A84B]">Energized Yantras & Kits</Link></li>
              <li><Link href="/shop/strips-rods" className="hover:text-[#D4A84B]">Brass / Copper / Aluminium Strips</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D4A84B]">
              {locale === "hi" ? "निःशुल्क वास्तु टूल" : "Free Calculators"}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FAF7F2]/85">
              <li><Link href="/tools#zone-color" className="hover:text-[#D4A84B]">16-Zone Color & Element Tool</Link></li>
              <li><Link href="/tools#ayadi" className="hover:text-[#D4A84B]">Ayadi Shadvarga Hasta Calculator</Link></li>
              <li><Link href="/tools#home-scorer" className="hover:text-[#D4A84B]">60-Second Home Vastu Scorer</Link></li>
              <li><Link href="/tools#numerology" className="hover:text-[#D4A84B]">Moolank & Bhagyank Calculator</Link></li>
              <li><Link href="/tools#panch-tatva" className="hover:text-[#D4A84B]">Panch Tatva Element Map</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D4A84B]">
              {locale === "hi" ? "अकादमी और गाइड" : "Academy & Learning"}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FAF7F2]/85">
              <li><Link href="/academy" className="hover:text-[#D4A84B]">Part 1 · Vastu Shastra (₹22,500)</Link></li>
              <li><Link href="/academy" className="hover:text-[#D4A84B]">Part 2 · Vedic Astrology (₹22,500)</Link></li>
              <li><Link href="/academy" className="hover:text-[#D4A84B]">Part 3 · Astro-Vastu (₹70,000)</Link></li>
              <li><Link href="/guides" className="hover:text-[#D4A84B]">Vastu Guides & Quiz (+10 pts)</Link></li>
              <li><Link href="/guides/bhagavad-gita-ch9-v22-spatial-harmony" className="hover:text-[#D4A84B]">Bhagavad Gita Ch. 9 V. 22</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D4A84B]">
              {locale === "hi" ? "स्टूडियो व संपर्क" : "Studio & Location"}
            </h3>
            <div className="mt-3 space-y-2.5 text-sm text-[#FAF7F2]/85">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A84B]" aria-hidden="true" />
                <span>{getStudioLocationLabel()}, India</span>
              </p>
              <p className="text-xs text-[#FAF7F2]/75">
                Phone: {siteConfig.phoneNumber || "Configure in src/config/site.ts"}
              </p>
              <p className="text-xs text-[#FAF7F2]/75">
                WhatsApp: {siteConfig.whatsappNumber || "Configure in src/config/site.ts"}
              </p>
              <p className="text-xs text-[#FAF7F2]/75">
                Email: {siteConfig.contactEmail || "Configure in src/config/site.ts"}
              </p>
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#D4A84B]/50 px-3 text-xs font-semibold text-[#D4A84B] hover:bg-[#1E4D3E]"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contact & Ethical Policy</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#FAF7F2]/15 pt-6 text-xs text-[#FAF7F2]/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.practitionerName} ({siteConfig.city}).
            No fear-selling. No structural demolition.
          </p>
          <p>30-Day Remedy Returns · Free Shipping above ₹4,000 · Bilingual Online & Jodhpur Consultations</p>
        </div>
      </div>
    </footer>
  );
}
