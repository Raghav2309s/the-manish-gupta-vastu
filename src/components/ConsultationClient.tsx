"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, Factory, FileUp, Home, Sparkles } from "lucide-react";
import { CONSULTATION_SERVICES } from "@/data/catalog";
import { GuidedSelector } from "@/components/GuidedSelector";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function ConsultationClient({ initialPackage }: { initialPackage?: string }) {
  const { locale, openInquiry } = useApp();
  const [selectedId, setSelectedId] = useState(
    CONSULTATION_SERVICES.some((s) => s.id === initialPackage)
      ? initialPackage!
      : "flagship-deep-dive",
  );
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [mode, setMode] = useState<"online" | "jodhpur">("online");
  const [floorPlanFile, setFloorPlanFile] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedService =
    CONSULTATION_SERVICES.find((s) => s.id === selectedId) ?? CONSULTATION_SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      setFormError("Please enter both your name and property city before continuing.");
      return;
    }
    setFormError(null);
    const brief = [
      `Consultation Request — ${siteConfig.brandName}`,
      `Package: ${selectedService.titleEn} (₹${selectedService.priceInr.toLocaleString("en-IN")})`,
      `Client: ${name.trim()}`,
      `Property City: ${city.trim()}`,
      `Session Mode: ${mode === "online" ? "Online Video (Hindi/English)" : `In-Person (${siteConfig.city})`}`,
      floorPlanFile ? `Floor Plan Selected: ${floorPlanFile}` : "Floor Plan: To be shared",
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = buildWhatsAppUrl(brief);
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } else {
      openInquiry(`Booking Brief: ${selectedService.titleEn}`, brief);
    }
    setSubmittedMsg("Structured booking brief prepared for Manish Gupta.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#13382C] sm:text-4xl">
          {locale === "hi"
            ? "आवासीय, व्यावसायिक और औद्योगिक वास्तु परामर्श"
            : "Residential, Commercial & Industrial Factory Vastu Consultation"}
        </h1>
        <p className="mt-3 text-base text-[#3D5248]">
          Every audit by {siteConfig.practitionerName} ({siteConfig.city}) combines 45-Devta grid mapping, Panch Tatva zoning, and practical zero-demolition corrections delivered within 48 hours.
        </p>
      </div>

      {/* All 5 Service Tiers */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CONSULTATION_SERVICES.map((svc) => {
          const Icon =
            svc.category === "industrial"
              ? Factory
              : svc.category === "commercial"
                ? Building2
                : svc.category === "numerology"
                  ? Sparkles
                  : Home;
          const active = selectedId === svc.id;
          return (
            <article
              key={svc.id}
              id={svc.category}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                active
                  ? "border-[#13382C] bg-[#FFFFFF]"
                  : "border-[#E5DEC9] bg-[#FFFFFF]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A84B] bg-[#FAF7F2] text-[#13382C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums font-display text-2xl font-bold text-[#C26D2D]">
                    ₹{svc.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#13382C]">
                  {locale === "hi" ? svc.titleHi : svc.titleEn}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#56685F]">
                  {svc.durationEn} · {svc.turnaroundEn}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#3D5248]">
                  {(locale === "hi" ? svc.deliverablesHi : svc.deliverablesEn).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#13382C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(svc.id)}
                className={`mt-6 min-h-11 w-full rounded-xl px-4 text-sm font-bold cursor-pointer ${
                  active
                    ? "bg-[#C26D2D] text-[#FFFFFF]"
                    : "border border-[#13382C] bg-[#FAF7F2] text-[#13382C] hover:bg-[#13382C] hover:text-[#FAF7F2]"
                }`}
              >
                {active ? "Selected for Booking" : "Select This Tier"}
              </button>
            </article>
          );
        })}
      </div>

      {/* Guided Selector */}
      <div className="mt-12">
        <h2 className="mb-4 font-display text-2xl font-bold text-[#13382C]">
          Not Sure Which Package Fits? Use the 3-Step Selector
        </h2>
        <GuidedSelector />
      </div>

      {/* Floor Plan Upload & Booking Intake */}
      <div className="mt-12 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#13382C]">
          Schedule Session & Attach Floor Plan
        </h2>
        <p className="mt-1.5 text-sm text-[#3D5248]">
          Selected Tier:{" "}
          <strong className="text-[#13382C]">
            {selectedService.titleEn} (₹{selectedService.priceInr.toLocaleString("en-IN")})
          </strong>
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="consult-name" className="block text-sm font-semibold text-[#13382C]">
              Your Full Name *
            </label>
            <input
              id="consult-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Rajesh Sharma"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
            />
          </div>

          <div className="min-w-0">
            <label htmlFor="consult-city" className="block text-sm font-semibold text-[#13382C]">
              Property City & Area *
            </label>
            <input
              id="consult-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Jodhpur · Sardarpura"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
            />
          </div>

          <div className="min-w-0">
            <label htmlFor="consult-mode" className="block text-sm font-semibold text-[#13382C]">
              Preferred Consultation Mode
            </label>
            <select
              id="consult-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as "online" | "jodhpur")}
              className="mt-1.5 min-h-11 w-full max-w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-sm text-[#13382C]"
            >
              <option value="online">Online Video Call (Hindi / English)</option>
              <option value="jodhpur">In-Person Studio / Site Visit ({siteConfig.city})</option>
            </select>
          </div>

          <div className="min-w-0">
            <label htmlFor="consult-plan" className="block text-sm font-semibold text-[#13382C]">
              Floor Plan / Site Sketch (PDF, PNG, JPG)
            </label>
            <label
              htmlFor="consult-plan"
              className="mt-1.5 flex min-h-11 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl border border-dashed border-[#D4A84B] bg-[#FAF7F2] px-3.5 text-sm text-[#3D5248] hover:border-[#13382C]"
            >
              <FileUp className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
              <span className="truncate">
                {floorPlanFile || "Choose floor plan file (optional now)"}
              </span>
              <input
                id="consult-plan"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp"
                className="sr-only"
                onChange={(e) => setFloorPlanFile(e.target.files?.[0]?.name ?? "")}
              />
            </label>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="consult-notes" className="block text-sm font-semibold text-[#13382C]">
              Key Property Goals or Concerns
            </label>
            <textarea
              id="consult-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share facing direction, North-East toilet/kitchen issues, factory machinery layout, or birth dates for numerology sync."
              className="mt-1.5 w-full rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5 text-sm text-[#13382C]"
            />
          </div>

          {formError && (
            <p role="alert" className="sm:col-span-2 text-sm font-semibold text-[#C26D2D]">
              {formError}
            </p>
          )}
          {submittedMsg && (
            <p className="sm:col-span-2 text-sm font-semibold text-[#13382C]">
              {submittedMsg}
            </p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#C26D2D] px-6 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
            >
              Prepare Booking Brief (₹{selectedService.priceInr.toLocaleString("en-IN")})
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
