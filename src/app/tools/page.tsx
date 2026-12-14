import type { Metadata } from "next";
import { ToolsPageClient } from "@/components/ToolsPageClient";
import { VASTU_16_ZONES, type VastuZone } from "@/lib/vastu-math";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Free Vastu & Numerology Calculators — Zone Color, Ayadi, Bar Chart & Moolank",
  description:
    "Calculate 16-zone Panch Tatva colors, Ayadi Shadvarga Hasta proportions, 60-Second Home Vastu scores, and Moolank/Bhagyank lucky directions online for free.",
};

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ direction?: string; devta?: string }>;
}) {
  const sp = await searchParams;
  const candidate = (sp.direction ?? "NE").toUpperCase();
  const initialZone: VastuZone = (VASTU_16_ZONES as readonly string[]).includes(candidate)
    ? (candidate as VastuZone)
    : "NE";
  const initialDevtaCode = sp.devta ? sp.devta.toUpperCase() : "N5";

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${siteConfig.brandName} Free Vastu & Numerology Calculators`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "INR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <ToolsPageClient initialZone={initialZone} initialDevtaCode={initialDevtaCode} />
    </>
  );
}
