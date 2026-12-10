export interface SiteConfig {
  brandName: string;
  taglineEn: string;
  taglineHi: string;
  practitionerName: string;
  city: string;
  region: string;
  country: string;
  siteUrl: string;
  whatsappNumber: string;
  phoneNumber: string;
  contactEmail: string;
  studioStreet: string;
  freeShippingThresholdInr: number;
}

export const siteConfig: SiteConfig = {
  brandName: "THE MANISH GUPTA",
  taglineEn: "Vastu · Numerology",
  taglineHi: "वास्तु · अंक ज्योतिष",
  practitionerName: "Manish Gupta",
  city: "Jodhpur",
  region: "Rajasthan",
  country: "IN",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() ?? "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "",
  studioStreet: process.env.NEXT_PUBLIC_STUDIO_STREET?.trim() ?? "",
  freeShippingThresholdInr: 4000,
};

/** Returns a valid wa.me URL only when a real WhatsApp number is configured. */
export function buildWhatsAppUrl(message: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Formats verified studio location without inventing unverified street lines. */
export function getStudioLocationLabel(): string {
  return siteConfig.studioStreet
    ? `${siteConfig.studioStreet}, ${siteConfig.city}, ${siteConfig.region}`
    : `${siteConfig.city}, ${siteConfig.region}`;
}

/**
 * Server-rendered LocalBusiness JSON-LD omitting any unconfigured contact
 * properties (telephone, email, streetAddress) per SEO/GEO honesty rules.
 */
export function buildLocalBusinessJsonLd() {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: siteConfig.city,
    addressRegion: siteConfig.region,
    addressCountry: siteConfig.country,
  };
  if (siteConfig.studioStreet) {
    address.streetAddress = siteConfig.studioStreet;
  }

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${siteConfig.brandName} (${siteConfig.taglineEn})`,
    url: siteConfig.siteUrl,
    founder: {
      "@type": "Person",
      name: siteConfig.practitionerName,
      jobTitle: "Vastu Shastra & Numerology Consultant",
    },
    address,
    areaServed: [
      { "@type": "City", name: siteConfig.city },
      { "@type": "Country", name: "India" },
    ],
    serviceType: [
      "Residential Vastu Consultation",
      "Commercial Vastu Consultation",
      "Industrial & Factory Vastu Consultation",
      "Numerology Consultation",
      "45-Devta Vastu Remedies",
    ],
    priceRange: "₹2,100 - ₹99,000",
  };

  if (siteConfig.phoneNumber) {
    schema.telephone = siteConfig.phoneNumber;
  }
  if (siteConfig.contactEmail) {
    schema.email = siteConfig.contactEmail;
  }

  return schema;
}
