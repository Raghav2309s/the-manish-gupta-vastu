export function resolveSiteUrl(
  env: {
    [key: string]: string | undefined;
    NEXT_PUBLIC_SITE_URL?: string;
    VERCEL_PROJECT_PRODUCTION_URL?: string;
  },
): string {
  const explicitUrl = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) return explicitUrl.replace(/\/+$/, "");

  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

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
  studioHoursEn: string;
  studioHoursHi: string;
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
  siteUrl: resolveSiteUrl(process.env),
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "+91 96101 43666",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() || "+91 96101 43666",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "contact@themanishgupta.in",
  studioStreet:
    process.env.NEXT_PUBLIC_STUDIO_STREET?.trim() ||
    "201, Mudit Mansion, Pal Road, Jodhpur",
  studioHoursEn: process.env.NEXT_PUBLIC_STUDIO_HOURS?.trim() || "Mon–Sat, 10am–6pm",
  studioHoursHi: "सोम–शनि, सुबह 10 – शाम 6",
  freeShippingThresholdInr: 4000,
};

/** Returns a valid wa.me URL only when a real WhatsApp number is configured. */
export function buildWhatsAppUrl(
  message: string,
  rawWhatsapp = siteConfig.whatsappNumber,
): string | null {
  const digits = rawWhatsapp.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Returns a tel: href only when a verified phone number is configured. */
export function buildPhoneHref(rawPhone = siteConfig.phoneNumber): string | null {
  const trimmed = rawPhone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 8) return null;
  const hasPlus = trimmed.startsWith("+");
  return `tel:${hasPlus ? "+" : ""}${digits}`;
}

/** Returns a mailto: href only when a valid email address is configured. */
export function buildMailtoHref(
  rawEmail = siteConfig.contactEmail,
  subject?: string,
): string | null {
  const email = rawEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return subject
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${email}`;
}

export interface PublicContactFallbacks {
  studioAddressNote: string;
  whatsappFallback: string;
  phoneFallback: string;
  emailFallback: string;
  inquiryModalGuidance: string;
}

/**
 * Clean user-facing inquiry fallback copy when direct contact vars are overridden to empty.
 * Never exposes internal file paths, env var identifiers, or setup instructions.
 */
export function getPublicContactFallbacks(locale: "en" | "hi"): PublicContactFallbacks {
  if (locale === "hi") {
    return {
      studioAddressNote:
        "पूर्व नियुक्ति द्वारा व्यक्तिगत परामर्श; बुकिंग पुष्टि के बाद स्टूडियो मार्गदर्शन साझा किया जाता है।",
      whatsappFallback:
        "संपर्क फॉर्म के माध्यम से अपना विवरण भेजें — हमारी जोधपुर टीम WhatsApp पर उत्तर देगी।",
      phoneFallback:
        "परामर्श विवरण प्राप्त होने के बाद निर्धारित समय पर कॉल-बैक उपलब्ध।",
      emailFallback:
        "24–48 घंटे में लिखित उत्तर हेतु ऑनलाइन परामर्श फॉर्म का उपयोग करें।",
      inquiryModalGuidance:
        "मनीष गुप्ता (जोधपुर स्टूडियो) के लिए आपका संरचित विवरण तैयार है। इसे नीचे से कॉपी करें या परामर्श फॉर्म के माध्यम से आगे बढ़ें।",
    };
  }

  return {
    studioAddressNote:
      "In-person studio appointments by prior booking; full directions shared upon confirmation.",
    whatsappFallback:
      "Submit your inquiry brief via the form — our Jodhpur studio desk responds via WhatsApp.",
    phoneFallback:
      "Scheduled callback arranged after reviewing your property inquiry brief.",
    emailFallback:
      "Use the inquiry form for a written studio response within 24–48 hours.",
    inquiryModalGuidance:
      "Your structured inquiry brief for Manish Gupta's Jodhpur studio is ready. Copy it below or continue through the Consultation booking intake.",
  };
}

/** Formats verified studio location without duplicating city names. */
export function getStudioLocationLabel(cfg: SiteConfig = siteConfig): string {
  if (!cfg.studioStreet) {
    return `${cfg.city}, ${cfg.region}`;
  }
  if (cfg.studioStreet.toLowerCase().includes(cfg.city.toLowerCase())) {
    return cfg.studioStreet;
  }
  return `${cfg.studioStreet}, ${cfg.city}, ${cfg.region}`;
}

/**
 * Server-rendered LocalBusiness JSON-LD omitting any unconfigured contact
 * properties (telephone, email, streetAddress) when blank.
 */
export function buildLocalBusinessJsonLd(cfg: SiteConfig = siteConfig) {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: cfg.city,
    addressRegion: cfg.region,
    addressCountry: cfg.country,
  };
  if (cfg.studioStreet) {
    address.streetAddress = cfg.studioStreet;
  }

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${cfg.brandName} (${cfg.taglineEn})`,
    url: cfg.siteUrl,
    founder: {
      "@type": "Person",
      name: cfg.practitionerName,
      jobTitle: "Vastu Shastra & Numerology Consultant",
    },
    address,
    openingHours: "Mo-Sa 10:00-18:00",
    areaServed: [
      { "@type": "City", name: cfg.city },
      { "@type": "Country", name: "India" },
    ],
    serviceType: [
      "Residential Vastu Consultation",
      "Commercial Vastu Consultation",
      "Industrial & Factory Vastu Consultation",
      "Personal & Business Numerology Consultation",
      "45-Devta Vastu Remedies",
    ],
    priceRange: "₹2,100 - ₹99,000",
  };

  if (cfg.phoneNumber) {
    schema.telephone = cfg.phoneNumber;
  }
  if (cfg.contactEmail) {
    schema.email = cfg.contactEmail;
  }

  return schema;
}
