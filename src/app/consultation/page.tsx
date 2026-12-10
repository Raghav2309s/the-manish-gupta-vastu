import type { Metadata } from "next";
import { ConsultationClient } from "@/components/ConsultationClient";

export const metadata: Metadata = {
  title: "Residential, Commercial & Industrial Factory Vastu Consultation",
  description:
    "Schedule 45-Devta Residential, Commercial, or Industrial & Factory Vastu audits and Vedic Numerology reviews with Manish Gupta in Jodhpur or online.",
};

export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const sp = await searchParams;
  return <ConsultationClient initialPackage={sp.package} />;
}
