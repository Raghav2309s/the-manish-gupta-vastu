import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { VASTU_GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Knowledge Centre — Vastu, 45-Devta & Vedic Numerology Guides",
  description:
    "Explore practical Vastu Shastra, 45-Devta Mandala, Vedic Numerology, Panch Tatva, Industrial Vastu, and Bhagavad Gita study guides with +10 pt knowledge quizzes.",
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
          Knowledge Centre · ज्ञान केंद्र
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          Knowledge Centre & Interactive Vastu Quizzes
        </h1>
        <p className="mt-3 text-base text-[#3D5248]">
          Deep-dive study notes across 45-Devta zoning, Vedic Numerology, Panch Tatva color rules, Industrial & Factory layouts, Ayadi geometry, and Bhagavad Gita alignment.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {VASTU_GUIDES.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#56685F]">
                <span className="rounded-md border border-[#D4A84B] bg-[#FAF7F2] px-2.5 py-0.5 text-[#13382C]">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                  {guide.readTimeMin} min read
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-[#13382C]">
                {guide.titleEn}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5248]">{guide.summaryEn}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#E5DEC9] pt-4">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#13382C]">
                <BookOpen className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
                {guide.quiz.length * 10} quiz pts
              </span>
              <Link
                href={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-1 text-sm font-bold text-[#C26D2D] hover:underline"
              >
                <span>Read & Take Quiz</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
