"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { CalendarDays, Sparkles } from "lucide-react";
import { HINDU_FESTIVALS } from "@/data/guides";
import { useApp } from "@/components/AppProvider";
import { useClientReferenceDate } from "@/lib/use-client-date";

export function PanchangStrip() {
  const { locale } = useApp();
  const now = useClientReferenceDate();

  const nextFestival = useMemo(() => {
    const sorted = [...HINDU_FESTIVALS]
      .map((f) => {
        const target = new Date(`${f.dateIso}T00:00:00+05:30`);
        const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        return { ...f, diffDays };
      })
      .sort((a, b) => a.diffDays - b.diffDays);

    return sorted.find((f) => f.diffDays >= 0) ?? { ...sorted[0], diffDays: Math.abs(sorted[0].diffDays) };
  }, [now]);

  return (
    <div
      data-testid="panchang-strip"
      className="rounded-2xl border border-[#C8A25A]/55 bg-[#FFFFFF] px-5 py-4 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#23150F] text-[#C8A25A]">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-bold text-[#23150F]">
                {locale === "hi" ? nextFestival.nameHi : nextFestival.nameEn}
              </span>
              <span className="tabular-nums rounded-full border border-[#C8A25A]/60 bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-bold text-[#6E1D1B]">
                {nextFestival.diffDays === 0
                  ? locale === "hi"
                    ? "आज"
                    : "Today"
                  : locale === "hi"
                    ? `${nextFestival.diffDays} दिन शेष`
                    : `${nextFestival.diffDays} Days Left`}
              </span>
              <span className="text-xs font-semibold text-[#6E5B50]">
                Focus: {nextFestival.recommendedZone}
              </span>
            </div>
            <p className="mt-1 text-sm text-[#55443B]">
              {locale === "hi" ? nextFestival.vastuTipHi : nextFestival.vastuTipEn}
            </p>
          </div>
        </div>

        <Link
          href="/tools#zone-color"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-[#6E1D1B] bg-[#FAF8F5] px-4 text-xs font-bold text-[#6E1D1B] transition-colors hover:bg-[#6E1D1B] hover:text-[#FAF8F5]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
          <span>{locale === "hi" ? "मौसमी उपाय जांचें" : "Seasonal Zone Check"}</span>
        </Link>
      </div>
    </div>
  );
}
