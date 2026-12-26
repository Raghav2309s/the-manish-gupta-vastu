import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { listPublishedGuides } from "@/lib/daily-blog-service";
import { REMEDY_PRODUCTS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/tools",
    "/numerology",
    "/consultation",
    "/shop/all",
    "/shop/idols",
    "/shop/yantras",
    "/shop/strips-rods",
    "/shop/remedies",
    "/academy",
    "/guides",
    "/about",
    "/contact",
  ];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const product of REMEDY_PRODUCTS) {
    entries.push({
      url: `${siteConfig.siteUrl}/shop/product/${product.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const guide of listPublishedGuides()) {
    entries.push({
      url: `${siteConfig.siteUrl}/guides/${guide.slug}`,
      lastModified: new Date(guide.updatedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
