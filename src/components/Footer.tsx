"use client";

import React from "react";
import Link from "next/link";
import { Compass, MapPin, ShieldCheck, Smartphone, Star } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  buildMailtoHref,
  buildPhoneHref,
  buildWhatsAppUrl,
  getPublicContactFallbacks,
  getStudioLocationLabel,
  siteConfig,
} from "@/config/site";
import { PRACTICE_VERTICALS } from "@/data/navigation";

export function Footer() {
  const { locale } = useApp();
  const isHindi = locale === "hi";
  const fallbacks = getPublicContactFallbacks(locale);
  const phoneHref = buildPhoneHref();
  const waHref = buildWhatsAppUrl(
    `Namaste ${siteConfig.practitionerName} (${siteConfig.city}), I would like to inquire about a consultation.`,
  );
  const mailHref = buildMailtoHref(siteConfig.contactEmail);

  const toolLinks = [
    {
      href: "/tools#devta-mandala",
      en: "45-Devta Mandala Chakra",
      hi: "45-देवता मंडल चक्र",
    },
    {
      href: "/tools#zone-color",
      en: "16-Zone Color & Element Tool",
      hi: "16-ज़ोन रंग व तत्व टूल",
    },
    {
      href: "/tools#ayadi",
      en: "Ayadi Shadvarga Hasta Calculator",
      hi: "आयादि षड्वर्ग हस्त गणना",
    },
    {
      href: "/tools#home-scorer",
      en: "60-Second Home Vastu Scorer",
      hi: "60-सेकंड गृह वास्तु स्कोरर",
    },
    {
      href: "/tools#panch-tatva",
      en: "Universal 32-Pada Facing Check",
      hi: "सार्वभौमिक 32-पद मुखी जांच",
    },
  ];

  const knowledgeLinks = [
    {
      href: "/guides",
      en: "Knowledge Centre & Quizzes",
      hi: "ज्ञान केंद्र व क्विज़ (+10 अंक)",
    },
    {
      href: "/about",
      en: "About Manish Gupta",
      hi: "मनीष गुप्ता परिचय व कार्यप्रणाली",
    },
    {
      href: "/guides/vedic-numerology-moolank-house-harmony",
      en: "Vedic Numerology & House Harmony",
      hi: "वैदिक अंक ज्योतिष व मकान सामंजस्य",
    },
    {
      href: "/guides/industrial-commercial-vastu-flow",
      en: "Industrial & Factory Vastu Flow",
      hi: "औद्योगिक व फैक्ट्री वास्तु प्रवाह",
    },
    {
      href: "/guides/bhagavad-gita-ch9-v22-spatial-harmony",
      en: "Bhagavad Gita Ch. 9 V. 22",
      hi: "श्रीमद्भगवद्गीता अध्याय 9 श्लोक 22",
    },
  ];

  return (
    <footer className="border-t border-[#E5DEC9] bg-[#13382C] pb-28 pt-16 text-[#FAF7F2] sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Masthead & Engagement Scope Strip */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#FAF7F2]/12 pb-12 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <Compass className="h-6 w-6 text-[#D4A84B]" aria-hidden="true" />
              <span className="font-display text-xl font-bold tracking-tight">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FAF7F2]/80">
              {isHindi
                ? `${siteConfig.practitionerName} · ${siteConfig.city} आधारित आवासीय, व्यावसायिक और औद्योगिक वास्तु एवं वैदिक अंक ज्योतिष केंद्र। बिना तोड़फोड़ के प्रमाणिक समाधान।`
                : `${siteConfig.practitionerName} · ${siteConfig.city}-anchored Residential, Commercial & Industrial Vastu Shastra and Vedic Numerology practice. Ethical, non-demolition spatial alignment.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-[#D4A84B]/45 bg-[#1E4D3E] px-3.5 py-2 text-xs">
              <Star className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
              <span>
                {isHindi
                  ? "1,000+ परिसर · 48–72 घंटे लिखित रिपोर्ट"
                  : "1,000+ Sites · 48–72 Hr Written Dossier"}
              </span>
            </div>
            <Link
              href="/numerology"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#FAF7F2]/20 px-3.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:border-[#D4A84B]"
            >
              <Smartphone className="h-4 w-4 text-[#D4A84B]" aria-hidden="true" />
              <span>{isHindi ? "अंक ज्योतिष पोर्टल" : "Numerology Workbench"}</span>
            </Link>
          </div>
        </div>

        {/* 4-Column Hairline Sitemap */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="border-b border-[#FAF7F2]/12 pb-2.5 font-display text-sm font-bold text-[#D4A84B]">
              {isHindi ? "5 मुख्य अभ्यास स्तंभ" : "Five Practice Verticals"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/85">
              {PRACTICE_VERTICALS.map((vertical) => (
                <li key={vertical.id}>
                  <Link href={vertical.href} className="transition-colors hover:text-[#D4A84B]">
                    {isHindi ? vertical.labelHi : vertical.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="border-b border-[#FAF7F2]/12 pb-2.5 font-display text-sm font-bold text-[#D4A84B]">
              {isHindi ? "निःशुल्क वास्तु व मुखी टूल" : "Diagnostic Calculators"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/85">
              {toolLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-[#D4A84B]">
                    {isHindi ? link.hi : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="border-b border-[#FAF7F2]/12 pb-2.5 font-display text-sm font-bold text-[#D4A84B]">
              {isHindi ? "ज्ञान केंद्र एवं परिचय" : "Knowledge Centre & Practice"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/85">
              {knowledgeLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-[#D4A84B]">
                    {isHindi ? link.hi : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="border-b border-[#FAF7F2]/12 pb-2.5 font-display text-sm font-bold text-[#D4A84B]">
              {isHindi ? "स्टूडियो व संपर्क" : "Jodhpur Studio & Contact"}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#FAF7F2]/85">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A84B]" aria-hidden="true" />
                <span>
                  {getStudioLocationLabel()}, {isHindi ? "भारत" : "India"}
                </span>
              </p>
              {phoneHref && (
                <p className="text-xs text-[#FAF7F2]/80">
                  {isHindi ? "फ़ोन:" : "Phone:"}{" "}
                  <a href={phoneHref} className="underline underline-offset-2 hover:text-[#D4A84B]">
                    {siteConfig.phoneNumber}
                  </a>
                </p>
              )}
              {waHref && (
                <p className="text-xs text-[#FAF7F2]/80">
                  WhatsApp:{" "}
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-[#D4A84B]"
                  >
                    {siteConfig.whatsappNumber}
                  </a>
                </p>
              )}
              {mailHref && (
                <p className="text-xs text-[#FAF7F2]/80">
                  {isHindi ? "ईमेल:" : "Email:"}{" "}
                  <a href={mailHref} className="underline underline-offset-2 hover:text-[#D4A84B]">
                    {siteConfig.contactEmail}
                  </a>
                </p>
              )}
              {!phoneHref && !waHref && !mailHref && (
                <p className="text-xs leading-relaxed text-[#FAF7F2]/75">
                  {fallbacks.studioAddressNote}
                </p>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#D4A84B]/50 px-3 text-xs font-semibold text-[#D4A84B] transition-colors hover:bg-[#1E4D3E]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isHindi ? "संपर्क व नैतिक नीति" : "Contact & Ethical Charter"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#FAF7F2]/12 pt-6 text-xs text-[#FAF7F2]/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.practitionerName} (
            {siteConfig.city}).{" "}
            {isHindi
              ? "न भय-विक्रय। न किसी दीवार की तोड़फोड़।"
              : "No fear-selling. No structural demolition."}
          </p>
          <p>
            {isHindi
              ? "30-दिन रिटर्न सहायता · ₹4,000+ पर मुफ्त शिपिंग · ऑनलाइन व जोधपुर परामर्श"
              : "30-Day Remedy Returns · Free Shipping above ₹4,000 · Online & Jodhpur Consultations"}
          </p>
        </div>
      </div>
    </footer>
  );
}
