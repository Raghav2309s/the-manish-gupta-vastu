import type { Metadata } from "next";
import { ACADEMY_TIERS } from "@/data/catalog";
import { siteConfig } from "@/config/site";
import { AcademyClient } from "@/components/AcademyClient";

export const metadata: Metadata = {
  title: "Vastu Shastra, Astrology & Astro-Vastu Academy",
  description:
    "3-tier live online certification cohorts: Part 1 Vastu Shastra (₹22,500), Part 2 Vedic Astrology (₹22,500), Part 3 Astro-Vastu (₹70,000), or Complete Bundle (₹99,000) with ₹4,500 seat deposit.",
};

export default function AcademyPage() {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: ACADEMY_TIERS.map((tier, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: `${tier.partLabel}: ${tier.titleEn}`,
        description: tier.topicsEn.join(" · "),
        provider: {
          "@type": "Organization",
          name: siteConfig.brandName,
        },
        offers: {
          "@type": "Offer",
          price: tier.priceInr,
          priceCurrency: "INR",
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <AcademyClient />
    </>
  );
}
