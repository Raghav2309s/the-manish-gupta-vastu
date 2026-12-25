import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { VASTU_GUIDES } from "@/data/guides";
import { GuideQuiz } from "@/components/GuideQuiz";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return VASTU_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = VASTU_GUIDES.find((g) => g.slug === slug);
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
  const guide = VASTU_GUIDES.find((g) => g.slug === slug);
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
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Link
        href="/guides"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#13382C] hover:text-[#C26D2D]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Knowledge Centre</span>
      </Link>

      <header className="mt-5 border-b border-[#E5DEC9] pb-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#56685F]">
          <span className="rounded-md border border-[#D4A84B] bg-[#FFFFFF] px-2.5 py-0.5 text-[#13382C]">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
            {guide.readTimeMin} min read
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#13382C]" aria-hidden="true" />
            Updated {guide.updatedAt}
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#13382C] sm:text-4xl">
          {guide.titleEn}
        </h1>
        <p className="mt-2 font-display text-lg text-[#C26D2D]">{guide.titleHi}</p>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#3D5248]">
          {guide.summaryEn}
        </p>
      </header>

      <div className="mt-8 space-y-6">
        {guide.sections.map((sec) => (
          <section
            key={sec.headingEn}
            className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6"
          >
            <h2 className="font-display text-xl font-bold text-[#13382C]">{sec.headingEn}</h2>
            <p className="mt-2.5 max-w-[70ch] text-base leading-relaxed text-[#3D5248]">
              {sec.bodyEn}
            </p>
          </section>
        ))}
      </div>

      <GuideQuiz quiz={guide.quiz} />
    </article>
  );
}
