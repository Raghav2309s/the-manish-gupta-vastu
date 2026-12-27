"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { CompassWatermark } from "@/components/CompassWatermark";
import {
  buildMailtoHref,
  buildPhoneHref,
  buildWhatsAppUrl,
  getPublicContactFallbacks,
  getStudioLocationLabel,
  siteConfig,
} from "@/config/site";

export function Footer() {
  const { locale, openInquiry } = useApp();
  const isHindi = locale === "hi";
  const fallbacks = getPublicContactFallbacks(locale);
  const phoneHref = buildPhoneHref();
  const waMessage = `Namaste ${siteConfig.practitionerName} (${siteConfig.city}), I would like to book a Vastu / Numerology consultation.`;
  const waHref = buildWhatsAppUrl(waMessage);
  const mailHref = buildMailtoHref(siteConfig.contactEmail);
  const studioLocation = getStudioLocationLabel();

  const headingSpacing = isHindi
    ? "leading-[1.35] tracking-normal"
    : "leading-snug tracking-tight";
  const bodySpacing = isHindi ? "leading-[1.75]" : "leading-relaxed";

  const practiceLinks = [
    { href: "/about", en: "About Manish Gupta", hi: "मनीष गुप्ता परिचय" },
    { href: "/consultation#residential-review", en: "Residential Vastu", hi: "आवासीय वास्तु परामर्श" },
    { href: "/consultation#commercial-audit", en: "Commercial Vastu", hi: "व्यावसायिक वास्तु परामर्श" },
    { href: "/consultation#industrial-factory-vastu", en: "Industrial & Factory Vastu", hi: "औद्योगिक व फैक्ट्री वास्तु" },
    { href: "/numerology#personal-numerology", en: "Personal & Business Numerology", hi: "व्यक्तिगत व व्यावसायिक अंक ज्योतिष" },
    { href: "/tools", en: "Free Vastu & 45-Devta Tools", hi: "निःशुल्क वास्तु व 45-देवता टूल्स" },
  ];

  const resourceLinks = [
    { href: "/shop/all", en: "Sacred Remedies Shop", hi: "प्रामाणिक वास्तु उपाय स्टोर" },
    { href: "/academy", en: "Vastu & Numerology Academy", hi: "वास्तु एवं अंक ज्योतिष अकादमी" },
    { href: "/guides", en: "Blog & Study Monographs", hi: "ब्लॉग व अध्ययन अध्याय" },
  ];

  return (
    <div>
      {/* Deep Maroon Pre-Footer Booking CTA Band */}
      <section
        data-testid="prefooter-booking-cta"
        className="relative overflow-hidden border-t border-[#C8A25A]/30 bg-[#6E1D1B] text-[#FAF8F5]"
      >
        <CompassWatermark className="absolute -left-28 top-1/2 h-96 w-96 -translate-y-1/2 opacity-[0.28] sm:-left-20" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-16 sm:px-6 md:py-20 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className={`font-display text-2xl font-bold text-[#FAF8F5] sm:text-3xl ${headingSpacing}`}>
              {isHindi ? "परामर्श बुक करें" : "Book a consultation"}
            </h2>
            <p className={`mt-2 text-sm text-[#FAF8F5]/88 sm:text-base ${bodySpacing}`}>
              {isHindi
                ? "बिना किसी दीवार की तोड़फोड़ के घर, ऑफिस या फैक्ट्री के लिए व्यावहारिक वास्तु व अंक ज्योतिष मार्गदर्शन — जोधपुर में ऑन-साइट या पूरे भारत में ऑनलाइन।"
                : "Practical, non-demolition Vastu and Numerology guidance for your home, office, or factory — on-site in Jodhpur or online across India."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/consultation"
              className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#C8A25A] px-6 text-sm font-bold text-[#23150F] transition-colors hover:bg-[#D6B36E]"
            >
              <span>{isHindi ? "परामर्श बुक करें" : "Book Consultation"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-[#FAF8F5]/60 px-5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
              >
                <MessageCircle className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  openInquiry(
                    isHindi ? "परामर्श पूछताछ" : "Consultation Inquiry",
                    waMessage,
                  )
                }
                className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-[#FAF8F5]/60 px-5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Dark Espresso Footer with Rotating Compass Watermark */}
      <footer className="relative overflow-hidden border-t border-[#C8A25A]/20 bg-[#23150F] pb-28 pt-14 text-[#FAF8F5] sm:pt-16">
        <CompassWatermark className="absolute -bottom-24 -right-20 h-[34rem] w-[34rem] opacity-[0.15]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
            {/* Column 1: Practice Identity & Credentials */}
            <div>
              <span className="inline-flex rounded-[4px] bg-[#FAF8F5] px-3 py-2 font-display text-lg font-bold tracking-tight text-[#23150F]">
                {siteConfig.brandName}
              </span>
              <p className="mt-2 text-xs font-semibold text-[#C8A25A]">
                {isHindi
                  ? `${siteConfig.taglineHi} · ${siteConfig.city}`
                  : `${siteConfig.taglineEn} · ${siteConfig.city}`}
              </p>
              <p className={`mt-3.5 max-w-sm text-sm text-[#E5DBC9] ${bodySpacing}`}>
                {isHindi
                  ? "सिविल इंजीनियरिंग पृष्ठभूमि, 12+ वर्षों का अभ्यास और प्रमाणित NLP कोचिंग के साथ बिना भय व बिना तोड़फोड़ के व्यावहारिक स्थानिक समाधान।"
                  : "Practical spatial alignment grounded in a Civil Engineering background, 12+ years of consulting practice, and Certified NLP Coaching—with zero structural demolition."}
              </p>
              <Link
                href="/consultation"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#C8A25A] px-4 text-sm font-bold text-[#23150F] transition-colors hover:bg-[#D6B36E]"
              >
                <span>{isHindi ? "परामर्श बुक करें" : "Book Consultation"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-4 inline-block rounded-[4px] border border-[#C8A25A]/30 bg-[#311E16] px-3 py-1.5 text-xs font-medium text-[#E5DBC9]">
                {isHindi
                  ? "न भय-आधारित सलाह · न किसी दीवार की तोड़फोड़"
                  : "No fear-selling · No structural demolition"}
              </p>
            </div>

            {/* Column 2: Vastu & Tools */}
            <div>
              <h3 className="border-b border-[#C8A25A]/25 pb-2.5 font-display text-sm font-bold text-[#C8A25A]">
                {isHindi ? "वास्तु एवं टूल्स" : "Vastu & Tools"}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#E5DBC9]">
                {practiceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[#C8A25A]"
                    >
                      {isHindi ? link.hi : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Shop, Academy & Blog */}
            <div>
              <h3 className="border-b border-[#C8A25A]/25 pb-2.5 font-display text-sm font-bold text-[#C8A25A]">
                {isHindi ? "स्टोर, अकादमी एवं ब्लॉग" : "Shop, Academy & Blog"}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#E5DBC9]">
                {resourceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[#C8A25A]"
                    >
                      {isHindi ? link.hi : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Jodhpur Studio & Direct Contact */}
            <div>
              <h3 className="border-b border-[#C8A25A]/25 pb-2.5 font-display text-sm font-bold text-[#C8A25A]">
                {isHindi ? "जोधपुर स्टूडियो एवं संपर्क" : "Jodhpur Studio & Contact"}
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#E5DBC9]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
                  <span>{studioLocation}</span>
                </p>

                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
                  <span>{isHindi ? siteConfig.studioHoursHi : siteConfig.studioHoursEn}</span>
                </p>

                {phoneHref && (
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
                    <a
                      href={phoneHref}
                      className="tabular-nums underline decoration-[#C8A25A]/45 underline-offset-4 hover:text-[#C8A25A]"
                    >
                      {siteConfig.phoneNumber}
                    </a>
                  </p>
                )}

                {mailHref && (
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
                    <a
                      href={mailHref}
                      className="underline decoration-[#C8A25A]/45 underline-offset-4 hover:text-[#C8A25A]"
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </p>
                )}

                {!phoneHref && !mailHref && (
                  <p className="text-xs text-[#E5DBC9]/80">{fallbacks.studioAddressNote}</p>
                )}

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-[4px] border border-[#C8A25A]/45 px-3.5 text-xs font-semibold text-[#C8A25A] transition-colors hover:bg-[#311E16]"
                  >
                    <span>{isHindi ? "संपर्क पृष्ठ खोलें" : "Visit Contact Desk"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[#C8A25A]/18 pt-6 text-xs text-[#E5DBC9]/75 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.practitionerName} ({siteConfig.city}).
            </p>
            <p>
              {isHindi
                ? "ऑन-साइट व ऑनलाइन परामर्श · 48–72 घंटे लिखित समाधान रिपोर्ट"
                : "On-site & Online Consultations · 48–72 Hr Written Non-Demolition Dossier"}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
