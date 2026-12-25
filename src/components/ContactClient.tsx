"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  buildMailtoHref,
  buildPhoneHref,
  buildWhatsAppUrl,
  getPublicContactFallbacks,
  getStudioLocationLabel,
  siteConfig,
} from "@/config/site";
import { useApp } from "@/components/AppProvider";

export function ContactClient() {
  const { locale, openInquiry } = useApp();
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please fill in your name and message before submitting.");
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {locale === "hi"
            ? `संपर्क व स्टूडियो स्थान — ${siteConfig.city}`
            : `Contact & Studio Location — ${siteConfig.city}`}
        </h1>
        <p className="mt-3 text-base text-[#3D5248]">
          Reach {siteConfig.practitionerName} for online video consultations across India or in-person appointments in {siteConfig.city}, {siteConfig.region}.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* Studio Location & Configurable Contact Panel */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
            <h2 className="font-display text-xl font-bold text-[#13382C]">
              Practice Details ({siteConfig.brandName})
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C26D2D]" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-[#13382C]">
                    {locale === "hi" ? "स्टूडियो शहर एवं पता" : "Studio City & Address"}
                  </dt>
                  <dd className="text-[#3D5248]">
                    {getStudioLocationLabel()}, India
                    {!siteConfig.studioStreet && (
                      <span className="mt-0.5 block text-xs text-[#56685F]">
                        {fallbacks.studioAddressNote}
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#13382C]" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-[#13382C]">
                    {locale === "hi" ? "WhatsApp परामर्श डेस्क" : "WhatsApp Desk"}
                  </dt>
                  <dd className="text-[#3D5248]">
                    {waDeskHref ? (
                      <a
                        href={waDeskHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#13382C] underline decoration-[#D4A84B] underline-offset-4 hover:text-[#C26D2D]"
                      >
                        {siteConfig.whatsappNumber}
                      </a>
                    ) : (
                      <span className="text-xs text-[#56685F]">{fallbacks.whatsappFallback}</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#13382C]" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-[#13382C]">
                    {locale === "hi" ? "फ़ोन परामर्श समय" : "Phone Consultation Line"}
                  </dt>
                  <dd className="text-[#3D5248]">
                    {phoneHref ? (
                      <a
                        href={phoneHref}
                        className="font-semibold text-[#13382C] underline decoration-[#D4A84B] underline-offset-4 hover:text-[#C26D2D]"
                      >
                        {siteConfig.phoneNumber}
                      </a>
                    ) : (
                      <span className="text-xs text-[#56685F]">{fallbacks.phoneFallback}</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#13382C]" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-[#13382C]">
                    {locale === "hi" ? "ईमेल सहायता" : "Email Desk"}
                  </dt>
                  <dd className="text-[#3D5248]">
                    {mailHref ? (
                      <a
                        href={mailHref}
                        className="font-semibold text-[#13382C] underline decoration-[#D4A84B] underline-offset-4 hover:text-[#C26D2D]"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    ) : (
                      <span className="text-xs text-[#56685F]">{fallbacks.emailFallback}</span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#D4A84B]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <span>Ethical Commitment</span>
            </div>
            <p className="mt-2 text-sm text-[#FAF7F2]/85">
              “No fear-selling. No demolition.” Every home, office, and factory evaluation prioritizes practical non-structural balancing, transparent pricing, and 48-hour written clarity.
            </p>
            <Link
              href="/tools"
              className="mt-4 inline-flex min-h-10 items-center text-xs font-bold text-[#D4A84B] hover:underline"
            >
              Try Free Vastu Score Before Booking →
            </Link>
          </div>
        </div>

        {/* Direct Inquiry Form */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            Send a Consultation Inquiry
          </h2>
          <p className="mt-1 text-sm text-[#3D5248]">
            Prepare a clean inquiry summary for {siteConfig.practitionerName} covering Residential, Commercial, Industrial & Factory Vastu, or Numerology.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-[#13382C]">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#13382C]">
                Service Area
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
              >
                <option value="Residential Vastu">Residential Vastu</option>
                <option value="Commercial & Office Vastu">Commercial & Office Vastu</option>
                <option value="Industrial & Factory Vastu">Industrial & Factory Vastu</option>
                <option value="Vedic Numerology (Moolank & Bhagyank)">Vedic Numerology</option>
                <option value="Yantras & Remedies Order">Yantras & Remedies Order</option>
                <option value="Academy Enrollment">Academy Enrollment</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-[#13382C]">
                Your Property / Question *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your property location, layout concerns, or preferred consultation format."
                className="mt-1.5 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5 text-sm text-[#13382C]"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-semibold text-[#C26D2D]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#C26D2D] px-6 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
            >
              Send Inquiry Brief
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
