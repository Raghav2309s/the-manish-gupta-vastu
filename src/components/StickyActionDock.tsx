"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Compass, MessageCircle } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function StickyActionDock() {
  const { locale, openInquiry, isPdpStickyActive, isCartOpen, inquiry } = useApp();
  const pathname = usePathname();
  const onToolsPage = pathname?.startsWith("/tools");
  const waMessage = `Namaste ${siteConfig.practitionerName}, I would like to book a Vastu consultation (${siteConfig.city}).`;
  const waUrl = buildWhatsAppUrl(waMessage);

  if (isPdpStickyActive || isCartOpen || inquiry.open) {
    return null;
  }

  const openWhatsAppInquiry = () =>
    openInquiry(
      locale === "hi" ? "व्हाट्सएप परामर्श सारांश" : "Direct WhatsApp Inquiry",
      `Namaste ${siteConfig.practitionerName} (${siteConfig.city}),\nI would like to schedule a Vastu / Numerology consultation without structural demolition.`,
    );

  return (
    <>
      <div
        role="group"
        aria-label="Quick action dock"
        data-testid="sticky-action-dock"
        className="fixed bottom-2 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-[380px] -translate-x-1/2 rounded-[4px] border border-[#C8A25A]/55 bg-[#23150F]/95 p-1 shadow-sm backdrop-blur-sm md:hidden"
      >
        <div className="grid grid-cols-3 gap-1.5">
          <Link
            href="/consultation"
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-[4px] bg-[#6E1D1B] px-2 text-center text-xs font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] sm:text-sm"
          >
            <CalendarCheck className="h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
            <span className="sm:hidden">{locale === "hi" ? "परामर्श" : "Consult"}</span>
            <span className="hidden sm:inline">{locale === "hi" ? "परामर्श बुक" : "Book Consult"}</span>
          </Link>

          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-1 rounded-[4px] border border-[#C8A25A]/45 bg-[#311E16] px-1.5 text-center text-[11px] font-semibold text-[#FAF8F5] transition-colors hover:border-[#C8A25A] sm:gap-1.5 sm:px-2 sm:text-sm"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#C8A25A] sm:h-4 sm:w-4" aria-hidden="true" />
              <span className="whitespace-nowrap">WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={openWhatsAppInquiry}
              className="flex min-h-11 items-center justify-center gap-1.5 rounded-[4px] border border-[#C8A25A]/45 bg-[#311E16] px-2 text-center text-xs font-semibold text-[#FAF8F5] transition-colors hover:border-[#C8A25A] sm:text-sm cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
              <span className="sm:hidden">{locale === "hi" ? "पूछताछ" : "Inquire"}</span>
              <span className="hidden sm:inline">{locale === "hi" ? "त्वरित संपर्क" : "Quick Inquiry"}</span>
            </button>
          )}

          {onToolsPage ? (
            <Link
              href="/shop/all"
              className="flex min-h-11 items-center justify-center gap-1.5 rounded-[4px] bg-[#FAF8F5] px-2 text-center text-xs font-bold text-[#23150F] transition-colors hover:bg-[#FFFFFF] sm:text-sm"
            >
              <Compass className="h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
              <span>{locale === "hi" ? "उपाय स्टोर" : "Remedy Shop"}</span>
            </Link>
          ) : (
            <Link
              href="/tools#home-scorer"
              className="flex min-h-11 items-center justify-center gap-1.5 rounded-[4px] bg-[#FAF8F5] px-2 text-center text-xs font-bold text-[#23150F] transition-colors hover:bg-[#FFFFFF] sm:text-sm"
            >
              <Compass className="h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
              <span className="sm:hidden">{locale === "hi" ? "स्कोर" : "Score"}</span>
              <span className="hidden sm:inline">{locale === "hi" ? "मुफ्त स्कोर" : "Free Score"}</span>
            </Link>
          )}
        </div>
      </div>

      {waUrl ? (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={locale === "hi" ? "व्हाट्सएप पर संदेश भेजें" : "Message us on WhatsApp"}
          className="fixed bottom-5 right-5 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-[#6E1D1B] text-[#FAF8F5] shadow-lg transition-transform hover:scale-[1.05] hover:bg-[#7A1F1D] md:flex"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={openWhatsAppInquiry}
          aria-label={locale === "hi" ? "व्हाट्सएप पर पूछताछ करें" : "Open WhatsApp inquiry"}
          className="fixed bottom-5 right-5 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-[#6E1D1B] text-[#FAF8F5] shadow-lg transition-transform hover:scale-[1.05] hover:bg-[#7A1F1D] md:flex"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
