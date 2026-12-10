import type { Metadata } from "next";
import { ShopCategoryClient } from "@/components/ShopCategoryClient";
import { REMEDY_PRODUCTS } from "@/data/catalog";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return [
    { category: "all" },
    { category: "idols" },
    { category: "yantras" },
    { category: "strips-rods" },
    { category: "remedies" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const label = category === "all" ? "All Vastu Remedies" : `${category.replace("-", " ")} Remedies`;
  return {
    title: `${label} — Authentic Brass Idols, Yantras & Strips`,
    description:
      "Shop verified virgin brass idols, energized Shree Yantras, and non-demolition Vastu barrier strips with 30-day returns and free shipping above ₹4,000.",
  };
}

export default async function ShopCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  const productListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: REMEDY_PRODUCTS.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: p.nameEn,
        description: p.descriptionEn,
        material: p.puritySpec,
        offers: {
          "@type": "Offer",
          price: p.priceInr,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${siteConfig.siteUrl}/shop/${p.category}#${p.id}`,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListJsonLd) }}
      />
      <ShopCategoryClient activeCategory={category} />
    </>
  );
}
