import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import { CompassWatermark } from "@/components/CompassWatermark";
import { GuideLanguageNotice } from "@/components/GuideLanguageNotice";
import { GuideQuiz } from "@/components/GuideQuiz";
import { siteConfig } from "@/config/site";
import { getPublishedGuideBySlug, listPublishedGuides } from "@/lib/daily-blog-service";

export async function generateStaticParams() {
  return listPublishedGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getPublishedGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }
  return {
    title: guide.titleEn,
    description: guide.summaryEn,
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getPublishedGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.titleEn,
    description: guide.summaryEn,
    datePublished: guide.updatedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Person",
      name: siteConfig.practitionerName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Dark Espresso Hero Banner with Rotating Compass Watermark */}
      <header className="relative overflow-hidden border-b border-[#C8A25A]/25 bg-[#23150F] text-[#FAF8F5]">
        <CompassWatermark className="absolute -right-20 -top-16 h-[300px] w-[300px] opacity-[0.13] sm:h-[400px] sm:w-[400px]" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#E5DBC9]">
            <span className="rounded-md border border-[#C8A25A]/55 bg-[#311E16] px-2.5 py-0.5 text-[#C8A25A]">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
              {guide.readTimeMin} min read
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
              Updated {guide.updatedAt}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#FAF8F5] sm:text-4xl">
            {guide.titleEn}
          </h1>
          <p className="mt-2 font-display text-lg leading-[1.38] text-[#C8A25A]">{guide.titleHi}</p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#E5DBC9]">
            {guide.summaryEn}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <GuideLanguageNotice summaryHi={guide.summaryHi} />

        <div className="mt-8 space-y-6">
          {guide.sections.map((sec) => (
            <section
              key={sec.headingEn}
              className="editorial-surface rounded-[4px] p-6"
            >
              <h2 className="font-display text-xl font-bold text-[#23150F]">{sec.headingEn}</h2>
              <p className="mt-2.5 max-w-[70ch] text-base leading-relaxed text-[#55443B]">
                {sec.bodyEn}
              </p>
            </section>
          ))}
        </div>

        <GuideQuiz quiz={guide.quiz} />
      </div>
    </article>
  );
}
