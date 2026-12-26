"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck, Compass, MessageCircle } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function StickyActionDock() {
  const { locale, openInquiry, isPdpStickyActive } = useApp();
  const waUrl = buildWhatsAppUrl(
    `Namaste ${siteConfig.practitionerName}, I would like to book a Vastu consultation (${siteConfig.city}).`,
  );

  // Hide global dock while a PDP's scroll-activated sticky purchase bar is active
  if (isPdpStickyActive) {
    return null;
  }

  return (
    <div
      aria-label="Quick action dock"
      data-testid="sticky-action-dock"
      className="fixed bottom-3 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-[#D4A84B] bg-[#13382C]/95 p-1.5 shadow-lg backdrop-blur-sm md:bottom-5 md:left-auto md:right-5 md:w-auto md:min-w-[380px] md:translate-x-0"
    >
      <div className="grid grid-cols-3 gap-1.5">
        <Link
          href="/consultation"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#C26D2D] px-2 text-center text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#A6551B] sm:text-sm"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="sm:hidden">{locale === "hi" ? "परामर्श" : "Consult"}</span>
          <span className="hidden sm:inline">{locale === "hi" ? "परामर्श बुक" : "Book Consult"}</span>
        </Link>

        {waUrl ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#D4A84B]/50 bg-[#1E4D3E] px-2 text-center text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#265D4B] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#D4A84B]" aria-hidden="true" />
            <span className="truncate">WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              openInquiry(
                locale === "hi" ? "व्हाट्सएप परामर्श सारांश" : "Direct WhatsApp Inquiry",
                `Namaste ${siteConfig.practitionerName} (${siteConfig.city}),\nI would like to schedule a Vastu / Numerology consultation without structural demolition.`,
              )
            }
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#D4A84B]/50 bg-[#1E4D3E] px-2 text-center text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#265D4B] sm:text-sm cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#D4A84B]" aria-hidden="true" />
            <span className="sm:hidden">{locale === "hi" ? "पूछताछ" : "Inquire"}</span>
            <span className="hidden sm:inline">{locale === "hi" ? "त्वरित संपर्क" : "Quick Inquiry"}</span>
          </button>
        )}

        <Link
          href="/tools#home-scorer"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#FAF7F2] px-2 text-center text-xs font-bold text-[#13382C] transition-colors hover:bg-[#FFFFFF] sm:text-sm"
        >
          <Compass className="h-4 w-4 shrink-0 text-[#C26D2D]" aria-hidden="true" />
          <span className="sm:hidden">{locale === "hi" ? "स्कोर" : "Score"}</span>
          <span className="hidden sm:inline">{locale === "hi" ? "मुफ्त स्कोर" : "Free Score"}</span>
        </Link>
      </div>
    </div>
  );
}
