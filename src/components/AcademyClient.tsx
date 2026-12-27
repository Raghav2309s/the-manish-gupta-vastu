"use client";

import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { ACADEMY_TIERS } from "@/data/catalog";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function AcademyClient() {
  const { locale, openInquiry } = useApp();
  const isHindi = locale === "hi";

  const handleSeatReserve = (cohortLabel: string, feeInr: number) => {
    const brief = `Academy Seat Reservation — ${siteConfig.brandName}\nProgram: ${cohortLabel}\nSeat-Booking Deposit: ₹4,500 (Full Fee: ₹${feeInr.toLocaleString("en-IN")})`;
    const url = buildWhatsAppUrl(brief);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      openInquiry(`Seat Deposit Request: ${cohortLabel}`, brief);
    }
  };

  return (
    <div>
      <PageHeroBanner
        isHindi={isHindi}
        eyebrow={
          isHindi
            ? "लाइव ऑनलाइन प्रशिक्षण · मनीष गुप्ता के साथ मेंटरशिप"
            : "Vastu & Numerology Academy · Live Practitioner Cohorts"
        }
        title={
          isHindi
            ? "वास्तु शास्त्र, अंक ज्योतिष एवं एस्ट्रो-वास्तु प्रमाणन अकादमी"
            : "Vastu Shastra, Astrology & Astro-Vastu Academy"
        }
        subtitle={
          isHindi
            ? `${siteConfig.practitionerName} (${siteConfig.city}) द्वारा संरचित लाइव प्रशिक्षण। ₹4,500 सीट-बुकिंग जमा राशि के साथ आगामी बैच में अपना स्थान सुरक्षित करें।`
            : `Structured live online training by ${siteConfig.practitionerName} (${siteConfig.city}). Reserve your upcoming cohort seat with a ₹4,500 deposit.`
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {ACADEMY_TIERS.map((tier) => (
            <article
              key={tier.id}
              className="editorial-surface flex flex-col justify-between rounded-[4px] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#23150F] px-2.5 py-1 text-xs font-bold text-[#C8A25A]">
                    {tier.partLabel}
                  </span>
                  <span className="tabular-nums font-display text-2xl font-bold text-[#6E1D1B]">
                    ₹{tier.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#23150F]">
                  {isHindi ? tier.titleHi : tier.titleEn}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#6E5B50]">{tier.formatEn}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#55443B]">
                  {(isHindi ? tier.topicsHi : tier.topicsEn).map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSeatReserve(`${tier.partLabel}: ${tier.titleEn}`, tier.priceInr)}
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] cursor-pointer"
              >
                {isHindi
                  ? `सीट आरक्षित करें (₹${tier.depositInr.toLocaleString("en-IN")} जमा)`
                  : `Reserve Seat (₹${tier.depositInr.toLocaleString("en-IN")} Deposit)`}
              </button>
            </article>
          ))}
        </div>

        <section
          id="bundle"
          className="mt-10 rounded-[4px] border border-[#C8A25A]/45 bg-[#23150F] p-6 text-[#FAF8F5] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C8A25A]/60 px-3 py-1 text-xs font-bold text-[#C8A25A]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {isHindi ? "संपूर्ण ट्रैक पर ₹16,000 की बचत" : "Save ₹16,000 on Complete Track"}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                {isHindi
                  ? "संपूर्ण एस्ट्रो-वास्तु प्रैक्टिशनर बंडल (भाग 1 + 2 + 3)"
                  : "Complete Astro-Vastu Practitioner Bundle (Parts 1 + 2 + 3)"}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#E5DBC9]">
                {isHindi
                  ? "वास्तु शास्त्र, व्यावहारिक वैदिक ज्योतिष व अंक ज्योतिष तथा आवासीय/औद्योगिक नक्शा विश्लेषण की संपूर्ण लाइव मेंटरशिप।"
                  : "Includes live mentorship across Vastu Shastra, Practical Vedic Astrology & Numerology, and Industrial/Residential Astro-Vastu blueprint audits."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <div>
                <span className="tabular-nums block text-xs text-[#E5DBC9]/75 line-through">
                  {isHindi ? "कुल शुल्क ₹1,15,000" : "Combined MRP ₹1,15,000"}
                </span>
                <span className="tabular-nums font-display text-4xl font-bold text-[#C8A25A]">
                  ₹99,000
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleSeatReserve("Complete Bundle (Parts 1 + 2 + 3)", 99000)}
                className="inline-flex min-h-12 items-center justify-center rounded-[4px] bg-[#C8A25A] px-6 text-sm font-bold text-[#23150F] transition-colors hover:bg-[#D6B36E] cursor-pointer"
              >
                {isHindi ? "बंडल सीट बुक करें (₹4,500 जमा)" : "Book Bundle Seat (₹4,500 Deposit)"}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
