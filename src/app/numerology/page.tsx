import type { Metadata } from "next";
import { NumerologyClient } from "@/components/NumerologyClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Vedic Numerology — Moolank, Bhagyank & House Number Alignment",
  description: `Calculate Moolank, Bhagyank, and flat/office property number harmony or book a 1-on-1 Vedic Numerology & Astro-Vastu session with ${siteConfig.practitionerName} (${siteConfig.city}).`,
};

export default function NumerologyPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Vedic Numerology & Astro-Vastu Alignment — ${siteConfig.brandName}`,
    provider: {
      "@type": "Person",
      name: siteConfig.practitionerName,
    },
    areaServed: [
      { "@type": "City", name: siteConfig.city },
      { "@type": "Country", name: "India" },
    ],
    offers: {
      "@type": "Offer",
      price: 2100,
      priceCurrency: "INR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <NumerologyClient />
    </>
  );
}
