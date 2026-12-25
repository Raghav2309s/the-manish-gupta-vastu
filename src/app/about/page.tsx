import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About ${siteConfig.practitionerName} — Vastu Shastra & Vedic Numerology (${siteConfig.city})`,
  description: `Learn about ${siteConfig.practitionerName}'s Jodhpur-based ethical, non-demolition 45-Devta Vastu Shastra, Industrial Vastu, Astro-Vastu, and Vedic Numerology practice.`,
};

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.practitionerName,
    jobTitle: "Vastu Shastra, Astro-Vastu & Vedic Numerology Consultant",
    worksFor: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: siteConfig.country,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <AboutClient />
    </>
  );
}
