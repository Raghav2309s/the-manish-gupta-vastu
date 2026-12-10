"use client";

import React from "react";
import { GraduationCap, ShieldCheck } from "lucide-react";
import { ACADEMY_TIERS } from "@/data/catalog";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function AcademyClient() {
  const { locale, openInquiry } = useApp();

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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {locale === "hi"
            ? "वास्तु शास्त्र एवं एस्ट्रो-वास्तु प्रमाणन अकादमी"
            : "Vastu Shastra, Astrology & Astro-Vastu Academy"}
        </h1>
        <p className="mt-3 text-base text-[#3D5248]">
          Structured live online training by {siteConfig.practitionerName} ({siteConfig.city}). Reserve your upcoming cohort seat with a low-friction ₹4,500 deposit.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {ACADEMY_TIERS.map((tier) => (
          <article
            key={tier.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#13382C] px-2.5 py-1 text-xs font-bold text-[#D4A84B]">
                  {tier.partLabel}
                </span>
                <span className="tabular-nums font-display text-2xl font-bold text-[#C26D2D]">
                  ₹{tier.priceInr.toLocaleString("en-IN")}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#13382C]">
                {locale === "hi" ? tier.titleHi : tier.titleEn}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#56685F]">{tier.formatEn}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#3D5248]">
                {(locale === "hi" ? tier.topicsHi : tier.topicsEn).map((topic) => (
                  <li key={topic} className="flex items-start gap-2">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#13382C]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleSeatReserve(`${tier.partLabel}: ${tier.titleEn}`, tier.priceInr)}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#13382C] px-4 text-sm font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E] cursor-pointer"
            >
              Reserve Seat (₹{tier.depositInr.toLocaleString("en-IN")} Deposit)
            </button>
          </article>
        ))}
      </div>

      <section
        id="bundle"
        className="mt-10 rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2] sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A84B] px-3 py-1 text-xs font-bold text-[#D4A84B]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Save ₹16,000 on Complete Track
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Complete Astro-Vastu Practitioner Bundle (Parts 1 + 2 + 3)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#FAF7F2]/85">
              Includes live mentorship across Vastu Shastra, Practical Vedic Astrology, and Industrial/Residential Astro-Vastu blueprint audits.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <div>
              <span className="tabular-nums block text-xs text-[#FAF7F2]/70 line-through">
                Combined MRP ₹1,15,000
              </span>
              <span className="tabular-nums font-display text-4xl font-bold text-[#D4A84B]">
                ₹99,000
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleSeatReserve("Complete Bundle (Parts 1 + 2 + 3)", 99000)}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#C26D2D] px-6 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
            >
              Book Bundle Seat (₹4,500 Deposit)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
