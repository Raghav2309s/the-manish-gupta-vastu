import type { Metadata } from "next";
import { GuidesIndexClient } from "@/components/GuidesIndexClient";
import { listPublishedGuides } from "@/lib/daily-blog-service";

export const metadata: Metadata = {
  title: "Knowledge Centre — Vastu, 45-Devta & Vedic Numerology Guides",
  description:
    "Explore practical Vastu Shastra, 45-Devta Mandala, Vedic Numerology, Panch Tatva, Industrial Vastu, and Bhagavad Gita study guides with +10 pt knowledge quizzes.",
};

export default function GuidesIndexPage() {
  const guides = listPublishedGuides();
  return <GuidesIndexClient guides={guides} />;
}
