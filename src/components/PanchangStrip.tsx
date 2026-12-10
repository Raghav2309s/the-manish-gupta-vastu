"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { CalendarDays, Sparkles } from "lucide-react";
import { HINDU_FESTIVALS } from "@/data/guides";
import { useApp } from "@/components/AppProvider";

export function PanchangStrip() {
  const { locale } = useApp();

  const nextFestival = useMemo(() => {
    const now = new Date();
    const sorted = [...HINDU_FESTIVALS]
      .map((f) => {
        const target = new Date(`${f.dateIso}T00:00:00`);
        const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        return { ...f, diffDays };
      })
      .sort((a, b) => a.diffDays - b.diffDays);

    return sorted.find((f) => f.diffDays >= 0) ?? { ...sorted[0], diffDays: Math.abs(sorted[0].diffDays) };
  }, []);

  return (
    <div
      data-testid="panchang-strip"
      className="rounded-2xl border border-[#D4A84B] bg-[#FFFFFF] px-5 py-4 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#13382C] text-[#D4A84B]">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-bold text-[#13382C]">
                {locale === "hi" ? nextFestival.nameHi : nextFestival.nameEn}
              </span>
              <span className="tabular-nums rounded-full border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-xs font-bold text-[#C26D2D]">
                {nextFestival.diffDays === 0
                  ? locale === "hi" ? "आज" : "Today"
                  : locale === "hi"
                    ? `${nextFestival.diffDays} दिन शेष`
                    : `${nextFestival.diffDays} Days Left`}
              </span>
              <span className="text-xs font-semibold text-[#56685F]">
                Focus: {nextFestival.recommendedZone}
              </span>
            </div>
            <p className="mt-1 text-sm text-[#3D5248]">
              {locale === "hi" ? nextFestival.vastuTipHi : nextFestival.vastuTipEn}
            </p>
          </div>
        </div>

        <Link
          href="/tools#zone-color"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-[#13382C] bg-[#FAF7F2] px-4 text-xs font-bold text-[#13382C] hover:bg-[#13382C] hover:text-[#FAF7F2]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
          <span>{locale === "hi" ? "मौसमी उपाय जांचें" : "Seasonal Zone Check"}</span>
        </Link>
      </div>
    </div>
  );
}
