"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Info } from "lucide-react";
import type { VastuGuide } from "@/data/guides";
import { getDailyBlogFeedStatus } from "@/lib/daily-blog-service";
import { useApp } from "@/components/AppProvider";

const CATEGORY_LABELS_HI: Record<string, string> = {
  "Core Architecture": "मूल वास्तु स्थापत्य",
  "Spatial Physics": "स्थानिक भौतिकी",
  "Commercial & Industrial": "व्यावसायिक व औद्योगिक",
  "Sacred Geometry": "पवित्र ज्यामिति",
  "Scriptural Anchor": "शास्त्रीय आधार",
  "Vedic Numerology": "वैदिक अंक ज्योतिष",
};

export function GuidesIndexClient({ guides }: { guides: VastuGuide[] }) {
  const { locale } = useApp();
  const isHindi = locale === "hi";
  const feedStatus = getDailyBlogFeedStatus(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
          {isHindi ? "ज्ञान केंद्र · अध्ययन अध्याय" : "Knowledge Centre · Study Monographs"}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {isHindi
            ? "वास्तु एवं अंक ज्योतिष ज्ञान केंद्र व इंटरैक्टिव क्विज़"
            : "Knowledge Centre & Interactive Vastu Quizzes"}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#3D5248]">
          {isHindi
            ? "45-देवता ऊर्जा मंडल, वैदिक अंक ज्योतिष, पंच तत्व रंग विज्ञान, औद्योगिक लेआउट, आयादि ज्यामिति और भगवद्गीता समन्वय पर अध्ययन अध्याय।"
            : "Deep-dive study notes across 45-Devta zoning, Vedic Numerology, Panch Tatva color rules, Industrial & Factory layouts, Ayadi geometry, and Bhagavad Gita alignment."}
        </p>
      </div>

      <aside className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#3D5248]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9A4D16]" aria-hidden="true" />
        <p>{feedStatus.publicNote}</p>
      </aside>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="editorial-surface flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#56685F]">
                <span className="rounded-md border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-[#13382C]">
                  {isHindi
                    ? CATEGORY_LABELS_HI[guide.category] ?? guide.category
                    : guide.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                  {isHindi ? `${guide.readTimeMin} मिनट पठन` : `${guide.readTimeMin} min read`}
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-[#13382C]">
                {isHindi ? guide.titleHi : guide.titleEn}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5248]">
                {isHindi ? guide.summaryHi : guide.summaryEn}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#E5DEC9] pt-4">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#13382C]">
                <BookOpen className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
                {isHindi
                  ? `+${guide.quiz.length * 10} क्विज़ अंक`
                  : `+${guide.quiz.length * 10} quiz pts`}
              </span>
              <Link
                href={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-1 text-sm font-bold text-[#C26D2D] hover:underline"
              >
                <span>{isHindi ? "पढ़ें व क्विज़ खेलें" : "Read & Take Quiz"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
