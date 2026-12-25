"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { getStudioLocationLabel, siteConfig } from "@/config/site";
import { PRACTICE_VERTICALS } from "@/data/navigation";

export function AboutClient() {
  const { locale } = useApp();

  const methodologySteps = [
    {
      titleEn: "1. True-North & Centroid Calibration",
      titleHi: "1. सटीक उत्तर (True-North) और ब्रह्मस्थान निर्धारण",
      detailEn:
        "Every floor plan or industrial shed is mapped from its geometric center (Brahmasthan) to exact compass degrees before evaluating any room or entrance.",
      detailHi:
        "किसी भी कमरे या द्वार के मूल्यांकन से पहले नक्शे के ज्यामितीय केंद्र (ब्रह्मस्थान) से सटीक डिग्री निर्धारित की जाती है।",
    },
    {
      titleEn: "2. 16-Zone Panch Tatva & 45-Devta Diagnosis",
      titleHi: "2. 16-ज़ोन पंच तत्व व 45-देवता निदान",
      detailEn:
        "Rooms, utilities, machinery, and thresholds are cross-checked against elemental cycles (Water, Air, Fire, Earth, Space) and the 45-Devta field.",
      detailHi:
        "कक्षों, जल-अग्नि स्रोतों, मशीनरी और मुख्य द्वार का पंच तत्व चक्र तथा 45-देवता ऊर्जा मंडल पर परीक्षण।",
    },
    {
      titleEn: "3. Occupant Birth Chart & Numerology Sync",
      titleHi: "3. निवासी जन्म-अंक एवं एस्ट्रो-वास्तु समन्वय",
      detailEn:
        "Spatial findings are aligned with the family or founder's Moolank, Bhagyank, and Astro-Vastu planetary priorities so remedies match real goals.",
      detailHi:
        "स्थानिक निष्कर्षों को परिवार या संस्थापक के मूलांक, भाग्यांक और ग्रह प्राथमिकताओं के साथ जोड़ा जाता है।",
    },
    {
      titleEn: "4. Zero-Demolition Blueprint & 48-Hr Dossier",
      titleHi: "4. बिना तोड़फोड़ उपाय एवं 48-घंटे लिखित रिपोर्ट",
      detailEn:
        "Clients receive a clear written action plan using directional zoning, balanced palettes, and virgin brass/copper/panchdhatu anchors—never structural demolition.",
      detailHi:
        "बिना एक भी दीवार तोड़े रंग, कार्यात्मक स्थान परिवर्तन और शुद्ध पीतल/तांबा/पंचधातु उपायों की स्पष्ट लिखित योजना।",
    },
  ];

  return (
    <div className="divide-y divide-[#E5DEC9]">
      {/* Practitioner Bio Hero */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              {locale === "hi"
                ? `${siteConfig.city} · आवासीय, व्यावसायिक एवं औद्योगिक अभ्यास`
                : `${siteConfig.city} · Residential, Commercial & Industrial Practice`}
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#13382C] sm:text-5xl">
              {locale === "hi"
                ? `${siteConfig.practitionerName} — बिना भय, बिना तोड़फोड़ प्रमाणिक वास्तु एवं अंक ज्योतिष`
                : `About ${siteConfig.practitionerName} — Ethical Vastu Shastra & Vedic Numerology`}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D5248]">
              {locale === "hi"
                ? `${getStudioLocationLabel()} से संचालित ${siteConfig.brandName} का मूल सिद्धांत स्पष्ट है: वास्तु भय या अंधविश्वास का विषय नहीं, बल्कि स्थानिक अनुशासन, पंच तत्व संतुलन और शांत निर्णय क्षमता का व्यावहारिक विज्ञान है।`
                : `Anchored in ${getStudioLocationLabel()}, ${siteConfig.practitionerName} leads ${siteConfig.brandName} on a clear charter: Vastu and Vedic Numerology must serve households, offices, and factory operators through rational spatial geometry and zero-demolition remedies—never fear-selling.`}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/consultation"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#C26D2D] px-5 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
              >
                <span>{locale === "hi" ? "परामर्श सत्र बुक करें" : "Book 1-on-1 Consultation"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#13382C] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#13382C] hover:bg-[#13382C] hover:text-[#FAF7F2]"
              >
                <MapPin className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
                <span>{locale === "hi" ? "स्टूडियो संपर्क" : "Studio & Contact Desk"}</span>
              </Link>
            </div>
          </div>

          {/* Credentials & Ethical Charter Card */}
          <div className="rounded-2xl border border-[#D4A84B] bg-[#13382C] p-6 text-[#FAF7F2] sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4A84B] bg-[#1E4D3E] font-display text-2xl font-bold text-[#D4A84B]">
                MG
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#FAF7F2]">
                  {siteConfig.practitionerName}
                </h2>
                <p className="text-xs font-medium text-[#D4A84B]">
                  {siteConfig.taglineEn} · {siteConfig.city}, {siteConfig.region}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { val: "1,000+", labelEn: "Families & Sites Guided", labelHi: "संतुष्ट परिवार व परिसर" },
                { val: "10+ Yrs", labelEn: "Practice Tenure", labelHi: "अभ्यास अनुभव" },
                { val: "45-Devta", labelEn: "Mandala Field Specialist", labelHi: "मंडल विशेषज्ञता" },
                { val: "48 Hrs", labelEn: "Written Report SLA", labelHi: "लिखित रिपोर्ट समय" },
              ].map((stat) => (
                <div
                  key={stat.labelEn}
                  className="rounded-xl border border-[#FAF7F2]/15 bg-[#1E4D3E] p-3.5"
                >
                  <p className="tabular-nums font-display text-2xl font-bold text-[#D4A84B]">
                    {stat.val}
                  </p>
                  <p className="mt-0.5 text-xs text-[#FAF7F2]/85">
                    {locale === "hi" ? stat.labelHi : stat.labelEn}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-2 border-t border-[#FAF7F2]/15 pt-5 text-xs text-[#FAF7F2]/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A84B]" />
                <span>
                  {locale === "hi"
                    ? "शून्य तोड़फोड़ नीति: निर्मित घरों व सक्रिय फैक्ट्रियों में दीवार तोड़ने की सलाह नहीं।"
                    : "Zero-demolition charter: built homes and active industrial plants are balanced without breaking masonry."}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A84B]" />
                <span>
                  {locale === "hi"
                    ? "पारदर्शी शुल्क व शुद्ध धातु मानक (100% वर्जिन पीतल, तांबा व पंचधातु)।"
                    : "Transparent published fees and verified metallurgy (100% virgin brass, electrolytic copper, solid panchdhatu)."}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Step Audit Methodology */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "हमारी 4-चरणीय परामर्श कार्यप्रणाली"
                : "Four-Step Consultation & Diagnostic Protocol"}
            </h2>
            <p className="mt-2 text-sm text-[#3D5248]">
              {locale === "hi"
                ? "प्रत्येक आवासीय, व्यावसायिक और औद्योगिक केस में एक समान वैज्ञानिक व शास्त्रीय क्रम।"
                : "Every residential home, commercial showroom, and manufacturing plant follows a structured, repeatable diagnostic workflow."}
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {methodologySteps.map((step) => (
              <article
                key={step.titleEn}
                className="rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-5"
              >
                <Compass className="h-5 w-5 text-[#C26D2D]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#13382C]">
                  {locale === "hi" ? step.titleHi : step.titleEn}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#3D5248]">
                  {locale === "hi" ? step.detailHi : step.detailEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Overview of the 5 Practice Verticals */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#13382C]">
              {locale === "hi"
                ? "अभ्यास के 5 एकीकृत स्तंभ"
                : "Five Integrated Practice Verticals"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3D5248]">
              {locale === "hi"
                ? "निःशुल्क स्व-जांच टूल्स से लेकर व्यक्तिगत परामर्श, प्रमाणिक उपाय और लाइव अकादमी तक।"
                : "Explore how free diagnostic tools, Vedic Numerology, 1-on-1 consultations, authentic metallurgy remedies, and live Academy cohorts fit together."}
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#C26D2D] hover:underline"
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>{locale === "hi" ? "ज्ञान केंद्र देखें" : "Visit Knowledge Centre"}</span>
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRACTICE_VERTICALS.map((v) => (
            <Link
              key={v.id}
              href={v.href}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 transition-colors hover:border-[#C26D2D]"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A4D16]">
                  {locale === "hi" ? v.badgeHi : v.badgeEn}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#13382C]">
                  {locale === "hi" ? v.labelHi : v.labelEn}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3D5248]">
                  {locale === "hi" ? v.summaryHi : v.summaryEn}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#13382C]">
                <span>{locale === "hi" ? v.ctaHi : v.ctaEn}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
