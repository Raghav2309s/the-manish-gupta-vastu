import { VASTU_GUIDES, type VastuGuide } from "../data/guides.ts";
import type { Locale } from "./i18n.ts";

export type DailyBlogFeedMode = "seeded_curated" | "remote_cms_stub";

export interface DailyBlogFeedStatus {
  mode: DailyBlogFeedMode;
  articleCount: number;
  publicNote: string;
}

export interface DailyBlogDraftPayload {
  slug: string;
  titleEn: string;
  titleHi?: string;
  category?: string;
  summaryEn?: string;
  bodyEn: string;
}

export interface DailyBlogIngestionResult {
  accepted: boolean;
  mode: "stub_disabled";
  slug: string;
  reason: string;
}

/**
 * Canonical read boundary for Knowledge Centre articles.
 * Keeps UI routes decoupled from future daily-blog / headless-CMS ingestion storage.
 */
export function listPublishedGuides(): VastuGuide[] {
  return VASTU_GUIDES;
}

/** Resolves a single published Knowledge Centre article by slug. */
export function getPublishedGuideBySlug(slug: string): VastuGuide | null {
  const normalized = slug.trim().toLowerCase();
  return VASTU_GUIDES.find((guide) => guide.slug === normalized) ?? null;
}

/** Returns user-safe editorial feed metadata with zero internal config or env names. */
export function getDailyBlogFeedStatus(locale: Locale): DailyBlogFeedStatus {
  return {
    mode: "seeded_curated",
    articleCount: VASTU_GUIDES.length,
    publicNote:
      locale === "hi"
        ? "मनीष गुप्ता द्वारा समीक्षित शास्त्रीय अध्ययन अध्याय; मुख्य शीर्षक, सारांश व क्विज़ हिंदी में हैं तथा विस्तृत संदर्भ पाठ English में उपलब्ध है।"
        : "Practitioner-reviewed study monographs curated by Manish Gupta across 45-Devta geometry, Panch Tatva, Industrial Vastu, and Vedic Numerology.",
  };
}

/**
 * Safe service-layer stub for future automated daily-blog ingestion (CMS webhook / cron).
 * Rejects writes deterministically until persistent database & editorial moderation are enabled.
 */
export function ingestDailyBlogDraftStub(
  payload: DailyBlogDraftPayload,
): DailyBlogIngestionResult {
  const cleanSlug = payload.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
  return {
    accepted: false,
    mode: "stub_disabled",
    slug: cleanSlug || "untitled-draft",
    reason:
      "Automated daily-blog ingestion is behind a read-only stub until CMS persistence and practitioner editorial sign-off are enabled.",
  };
}
