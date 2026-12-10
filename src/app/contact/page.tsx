import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Contact & Location — ${siteConfig.city}`,
  description: `Connect with ${siteConfig.practitionerName} (${siteConfig.brandName}) in ${siteConfig.city} for Residential, Commercial, and Industrial Vastu consultations.`,
};

export default function ContactPage() {
  return <ContactClient />;
}
