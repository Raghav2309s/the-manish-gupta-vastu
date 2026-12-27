"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  buildMailtoHref,
  buildPhoneHref,
  buildWhatsAppUrl,
  getPublicContactFallbacks,
  getStudioLocationLabel,
  siteConfig,
} from "@/config/site";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { useApp } from "@/components/AppProvider";

export function ContactClient() {
  const { locale, openInquiry } = useApp();
  const isHindi = locale === "hi";
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Residential Vastu");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const fallbacks = getPublicContactFallbacks(locale);
  const waDeskHref = buildWhatsAppUrl(
    `Namaste ${siteConfig.practitionerName} (${siteConfig.city}), I have an inquiry regarding Vastu / Numerology.`,
  );
  const phoneHref = buildPhoneHref();
  const mailHref = buildMailtoHref(
    siteConfig.contactEmail,
    `Consultation Inquiry — ${siteConfig.brandName}`,
  );
  const studioLocation = getStudioLocationLabel();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError(
        isHindi
          ? "कृपया भेजने से पहले अपना नाम और संदेश दर्ज करें।"
          : "Please fill in your name and message before submitting.",
      );
      return;
    }
    setError(null);
    const fullText = `Contact Inquiry — ${siteConfig.brandName} (${siteConfig.city})\nFrom: ${name.trim()}\nService: ${topic}\nMessage: ${message.trim()}`;
    const waUrl = buildWhatsAppUrl(fullText);
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } else {
      openInquiry(`Direct Message for ${siteConfig.practitionerName}`, fullText);
    }
  };

  return (
    <div>
      <PageHeroBanner
        isHindi={isHindi}
        eyebrow={
          isHindi
            ? `${siteConfig.city} स्टूडियो · ऑन-साइट एवं ऑनलाइन परामर्श`
            : `${siteConfig.city} Studio · On-Site & Online Consultations`
        }
        title={
          isHindi
            ? `संपर्क व स्टूडियो स्थान — ${siteConfig.city}`
            : `Contact & Studio Location — ${siteConfig.city}`
        }
        subtitle={
          isHindi
            ? `${studioLocation} में व्यक्तिगत नियुक्ति या पूरे भारत में ऑनलाइन वीडियो परामर्श के लिए ${siteConfig.practitionerName} से संपर्क करें।`
            : `Reach ${siteConfig.practitionerName} at ${studioLocation} for in-person appointments or structured online video consultations across India.`
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* Studio Location & Direct Contact Panel */}
          <div className="space-y-5">
            <div className="editorial-surface rounded-[4px] p-6">
              <h2 className="font-display text-xl font-bold text-[#23150F]">
                {isHindi
                  ? `स्टूडियो संपर्क विवरण (${siteConfig.city})`
                  : `Jodhpur Studio Details`}
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-[#23150F]">
                      {isHindi ? "स्टूडियो पता" : "Studio Address"}
                    </dt>
                    <dd className="text-[#55443B]">
                      {studioLocation}
                      {!siteConfig.studioStreet && (
                        <span className="mt-0.5 block text-xs text-[#6E5B50]">
                          {fallbacks.studioAddressNote}
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-[#23150F]">
                      {isHindi ? "परामर्श समय" : "Consultation Hours"}
                    </dt>
                    <dd className="text-[#55443B]">
                      {isHindi ? siteConfig.studioHoursHi : siteConfig.studioHoursEn}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-[#23150F]">
                      {isHindi ? "फ़ोन नंबर" : "Phone"}
                    </dt>
                    <dd className="text-[#55443B]">
                      {phoneHref ? (
                        <a
                          href={phoneHref}
                          className="tabular-nums font-semibold text-[#23150F] underline decoration-[#C8A25A] underline-offset-4 hover:text-[#6E1D1B]"
                        >
                          {siteConfig.phoneNumber}
                        </a>
                      ) : (
                        <span className="text-xs text-[#6E5B50]">{fallbacks.phoneFallback}</span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-[#23150F]">
                      {isHindi ? "WhatsApp डेस्क" : "WhatsApp Desk"}
                    </dt>
                    <dd className="text-[#55443B]">
                      {waDeskHref ? (
                        <a
                          href={waDeskHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tabular-nums font-semibold text-[#23150F] underline decoration-[#C8A25A] underline-offset-4 hover:text-[#6E1D1B]"
                        >
                          {siteConfig.whatsappNumber}
                        </a>
                      ) : (
                        <span className="text-xs text-[#6E5B50]">{fallbacks.whatsappFallback}</span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-[#23150F]">
                      {isHindi ? "ईमेल" : "Email"}
                    </dt>
                    <dd className="text-[#55443B]">
                      {mailHref ? (
                        <a
                          href={mailHref}
                          className="font-semibold text-[#23150F] underline decoration-[#C8A25A] underline-offset-4 hover:text-[#6E1D1B]"
                        >
                          {siteConfig.contactEmail}
                        </a>
                      ) : (
                        <span className="text-xs text-[#6E5B50]">{fallbacks.emailFallback}</span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-[4px] border border-[#C8A25A]/45 bg-[#23150F] p-6 text-[#FAF8F5]">
              <div className="flex items-center gap-2 text-sm font-bold text-[#C8A25A]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span>{isHindi ? "नैतिक परामर्श संकल्प" : "Ethical Commitment"}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#E5DBC9]">
                {isHindi
                  ? "न भय-आधारित सलाह, न किसी दीवार की तोड़फोड़। प्रत्येक घर, ऑफिस व फैक्ट्री समीक्षा में व्यावहारिक ज़ोनिंग और 48–72 घंटे में स्पष्ट लिखित रिपोर्ट को प्राथमिकता दी जाती है।"
                  : "No fear-selling. No demolition. Every home, office, and factory evaluation prioritizes practical non-structural balancing, transparent fees, and 48–72 hour written clarity."}
              </p>
              <Link
                href="/tools"
                className="mt-4 inline-flex min-h-10 items-center text-xs font-bold text-[#C8A25A] hover:underline"
              >
                {isHindi ? "बुकिंग से पहले निःशुल्क वास्तु स्कोर जांचें" : "Try Free Vastu Score Before Booking"}
              </Link>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="editorial-surface rounded-[4px] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#23150F]">
              {isHindi ? "परामर्श पूछताछ संदेश भेजें" : "Send a Consultation Inquiry"}
            </h2>
            <p className="mt-1 text-sm text-[#55443B]">
              {isHindi
                ? "आवासीय, व्यावसायिक, औद्योगिक वास्तु या वैदिक अंक ज्योतिष हेतु अपना विवरण साझा करें।"
                : `Share a brief summary for ${siteConfig.practitionerName} covering Residential, Commercial, Industrial Vastu, or Numerology.`}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#23150F]">
                  {isHindi ? "आपका नाम *" : "Your Name *"}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isHindi ? "अपना नाम लिखें" : "Enter your name"}
                  className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3.5 text-sm text-[#23150F]"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#23150F]">
                  {isHindi ? "परामर्श विषय" : "Service Area"}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3.5 text-sm text-[#23150F]"
                >
                  <option value="Residential Vastu">
                    {isHindi ? "आवासीय वास्तु (Residential)" : "Residential Vastu"}
                  </option>
                  <option value="Commercial & Office Vastu">
                    {isHindi ? "व्यावसायिक व ऑफिस वास्तु" : "Commercial & Office Vastu"}
                  </option>
                  <option value="Industrial & Factory Vastu">
                    {isHindi ? "औद्योगिक व फैक्ट्री वास्तु" : "Industrial & Factory Vastu"}
                  </option>
                  <option value="Personal & Business Numerology">
                    {isHindi ? "व्यक्तिगत व व्यावसायिक अंक ज्योतिष" : "Personal & Business Numerology"}
                  </option>
                  <option value="Yantras & Remedies Order">
                    {isHindi ? "वास्तु उपाय एवं यंत्र" : "Yantras & Remedies Order"}
                  </option>
                  <option value="Academy Enrollment">
                    {isHindi ? "अकादमी प्रशिक्षण" : "Academy Enrollment"}
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-[#23150F]">
                  {isHindi ? "आपकी संपत्ति / प्रश्न *" : "Your Property / Question *"}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isHindi
                      ? "अपनी संपत्ति का शहर, मुख्य समस्या या पसंदीदा परामर्श माध्यम लिखें।"
                      : "Describe your property location, layout concerns, or preferred consultation format."
                  }
                  className="mt-1.5 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3.5 text-sm text-[#23150F]"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-semibold text-[#6E1D1B]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center rounded-[4px] bg-[#6E1D1B] px-6 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] cursor-pointer"
              >
                {isHindi ? "पूछताछ संदेश भेजें" : "Send Inquiry Brief"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
