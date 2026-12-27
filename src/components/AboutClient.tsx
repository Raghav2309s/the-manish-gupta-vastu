"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  MapPin,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { getStudioLocationLabel, siteConfig } from "@/config/site";
import { PRACTICE_VERTICALS } from "@/data/navigation";

export function AboutClient() {
  const { locale } = useApp();
  const isHindi = locale === "hi";
  const studioLocation = getStudioLocationLabel();

  const fourPillars = [
    {
      titleEn: "Practical",
      titleHi: "व्यावहारिक दृष्टिकोण",
      detailEn:
        "Informed by a Civil Engineering background, every layout audit respects structural columns, plumbing shafts, and real household or factory workflows.",
      detailHi:
        "सिविल इंजीनियरिंग पृष्ठभूमि के कारण प्रत्येक नक्शा समीक्षा में वास्तविक निर्माण संरचना, प्लंबिंग और दैनिक उपयोग का पूरा ध्यान रखा जाता है।",
    },
    {
      titleEn: "No demolition",
      titleHi: "शून्य तोड़फोड़",
      detailEn:
        "Constructed homes, rented offices, and running industrial sheds are balanced via directional activity shifts, colors, and flush metallic strips.",
      detailHi:
        "निर्मित घरों, किराये के ऑफिसों और चालू फैक्ट्रियों में बिना एक भी दीवार तोड़े ज़ोनिंग, रंग व धातु पट्टियों से संतुलन।",
    },
    {
      titleEn: "No fear",
      titleHi: "भय-मुक्त संवाद",
      detailEn:
        "As a Certified NLP Coach, Manish Gupta delivers clear, reassuring reasoning—never fear-based predictions or opaque ritual upsells.",
      detailHi:
        "प्रमाणित NLP कोच के रूप में मनीष गुप्ता भय या अंधविश्वास के बजाय शांत तर्क और स्पष्ट लिखित समाधान प्रस्तुत करते हैं।",
    },
    {
      titleEn: "On-site & online",
      titleHi: "ऑन-साइट एवं ऑनलाइन",
      detailEn:
        "In-person visits from Jodhpur across Rajasthan & India, paired with structured online floor-plan consultations nationwide.",
      detailHi:
        "जोधपुर स्टूडियो से ऑन-साइट विज़िट के साथ-साथ पूरे भारत में सटीक नक्शा आधारित ऑनलाइन वीडियो परामर्श।",
    },
  ];

  const methodologySteps = [
    {
      num: "01",
      titleEn: "True-North & Centroid Calibration",
      titleHi: "सटीक उत्तर (True-North) और ब्रह्मस्थान निर्धारण",
      detailEn:
        "Every floor plan or industrial shed is mapped from its geometric center (Brahmasthan) to exact compass degrees before evaluating any room or entrance.",
      detailHi:
        "किसी भी कमरे या द्वार के मूल्यांकन से पहले नक्शे के ज्यामितीय केंद्र (ब्रह्मस्थान) से सटीक डिग्री निर्धारित की जाती है।",
    },
    {
      num: "02",
      titleEn: "16-Zone Panch Tatva & 45-Devta Diagnosis",
      titleHi: "16-ज़ोन पंच तत्व व 45-देवता निदान",
      detailEn:
        "Rooms, utilities, machinery, and thresholds are cross-checked against elemental cycles (Water, Air, Fire, Earth, Space) and the 45-Devta field.",
      detailHi:
        "कक्षों, जल-अग्नि स्रोतों, मशीनरी और मुख्य द्वार का पंच तत्व चक्र तथा 45-देवता ऊर्जा मंडल पर परीक्षण।",
    },
    {
      num: "03",
      titleEn: "Occupant Birth Chart & Numerology Sync",
      titleHi: "जन्म-अंक एवं व्यावसायिक अंक समन्वय",
      detailEn:
        "Spatial findings are aligned with the family or founder's Moolank, Bhagyank, and property/business numbers so guidance fits real goals.",
      detailHi:
        "स्थानिक निष्कर्षों को परिवार या संस्थापक के मूलांक, भाग्यांक और मकान/व्यापार अंक के साथ जोड़ा जाता है।",
    },
    {
      num: "04",
      titleEn: "Zero-Demolition Blueprint & 48–72 Hr Dossier",
      titleHi: "बिना तोड़फोड़ उपाय एवं 48–72 घंटे लिखित रिपोर्ट",
      detailEn:
        "Clients receive a clear written action plan using directional zoning, balanced palettes, and virgin brass/copper/panchdhatu anchors—never demolition.",
      detailHi:
        "बिना एक भी दीवार तोड़े रंग, कार्यात्मक स्थान परिवर्तन और शुद्ध पीतल/तांबा/पंचधातु उपायों की स्पष्ट लिखित योजना।",
    },
  ];

  return (
    <div>
      {/* Dark Espresso Hero with Rotating Compass Watermark */}
      <PageHeroBanner
        isHindi={isHindi}
        eyebrow={
          isHindi
            ? `${siteConfig.city} · 12+ वर्षों का अभ्यास · सिविल इंजीनियरिंग व प्रमाणित NLP कोच`
            : `${siteConfig.city} · 12+ Years of Practice · Civil Engineering & Certified NLP Coach`
        }
        title={
          isHindi
            ? `${siteConfig.practitionerName} — व्यावहारिक वास्तु शास्त्र एवं वैदिक अंक ज्योतिष`
            : `About ${siteConfig.practitionerName} — Practical Vastu & Vedic Numerology`
        }
        subtitle={
          isHindi
            ? `${studioLocation} से संचालित ${siteConfig.brandName} का मूल सिद्धांत स्पष्ट है: वास्तु भय का विषय नहीं, बल्कि स्थानिक अनुशासन, पंच तत्व संतुलन और शांत निर्णय क्षमता का व्यावहारिक विज्ञान है।`
            : `Anchored at ${studioLocation}, ${siteConfig.practitionerName} leads ${siteConfig.brandName} on a clear charter: Vastu and Numerology must serve households, offices, and factory operators through rational spatial geometry and zero-demolition remedies.`
        }
        actions={
          <>
            <Link
              href="/consultation"
              className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#C8A25A] px-6 text-sm font-bold text-[#23150F] transition-colors hover:bg-[#D6B36E]"
            >
              <span>{isHindi ? "परामर्श बुक करें" : "Book Consultation"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-[#C8A25A]/55 px-5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
            >
              <MapPin className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
              <span>{isHindi ? "जोधपुर स्टूडियो संपर्क" : "Jodhpur Studio Desk"}</span>
            </Link>
          </>
        }
        asideSlot={
          <div className="rounded-[4px] border border-[#C8A25A]/35 bg-[#311E16] p-6 text-[#FAF8F5]">
            <div className="flex items-center gap-4 border-b border-[#C8A25A]/20 pb-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[4px] border border-[#C8A25A] bg-[#23150F]">
                <img
                  src="/images/manish-gupta-portrait.webp"
                  alt={isHindi ? "मनीष गुप्ता" : "Manish Gupta"}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#FAF8F5]">
                  {siteConfig.practitionerName}
                </h2>
                <p className="text-xs font-medium text-[#C8A25A]">
                  {isHindi ? siteConfig.taglineHi : siteConfig.taglineEn} · {siteConfig.city}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { val: "12+ Yrs", labelEn: "Consulting Practice", labelHi: "परामर्श अनुभव" },
                { val: "Civil Eng.", labelEn: "Structural Background", labelHi: "संरचनात्मक पृष्ठभूमि" },
                { val: "NLP Coach", labelEn: "Certified Practitioner", labelHi: "प्रमाणित NLP कोच" },
                { val: "48–72 Hr", labelEn: "Written Action Dossier", labelHi: "लिखित समाधान रिपोर्ट" },
              ].map((stat) => (
                <div
                  key={stat.labelEn}
                  className="rounded-[4px] border border-[#C8A25A]/20 bg-[#23150F] p-3.5"
                >
                  <p className="tabular-nums font-display text-xl font-bold text-[#C8A25A]">
                    {stat.val}
                  </p>
                  <p className="mt-0.5 text-xs text-[#E5DBC9]">
                    {isHindi ? stat.labelHi : stat.labelEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* 4-Pillar Consulting Approach */}
      <section className="border-b border-[#E6DFD3] bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#23150F] sm:text-3xl">
              {isHindi ? "अभ्यास के चार मूल सिद्धांत" : "Four-Pillar Consulting Charter"}
            </h2>
            <p className="mt-2 text-sm text-[#55443B] sm:text-base">
              {isHindi
                ? "प्रत्येक आवासीय घर, शोरूम और औद्योगिक प्लांट में लागू होने वाले स्पष्ट मानक।"
                : "The standards guiding every residential, commercial, and industrial assessment."}
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fourPillars.map((p) => (
              <article
                key={p.titleEn}
                className="editorial-surface rounded-[4px] p-6"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#23150F]">
                    {isHindi ? p.titleHi : p.titleEn}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#55443B] sm:text-sm">
                  {isHindi ? p.detailHi : p.detailEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Audit Methodology */}
      <section className="border-b border-[#E6DFD3] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#23150F] sm:text-3xl">
              {isHindi
                ? "4-चरणीय निदान एवं परामर्श कार्यप्रणाली"
                : "Four-Step Diagnostic Protocol"}
            </h2>
            <p className="mt-2 text-sm text-[#55443B]">
              {isHindi
                ? "प्रत्येक आवासीय, व्यावसायिक और औद्योगिक केस में एक समान वैज्ञानिक व शास्त्रीय क्रम।"
                : "Every residential home, commercial showroom, and manufacturing plant follows a structured, repeatable diagnostic workflow."}
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {methodologySteps.map((step) => (
              <article
                key={step.num}
                className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="tabular-nums inline-flex h-8 min-w-8 items-center justify-center rounded-[4px] bg-[#6E1D1B] px-2 font-display text-xs font-bold text-[#FAF8F5]">
                    {step.num}
                  </span>
                  <Compass className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-display text-base font-bold text-[#23150F]">
                  {isHindi ? step.titleHi : step.titleEn}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#55443B]">
                  {isHindi ? step.detailHi : step.detailEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Overview of the 5 Practice Verticals */}
      <section className="bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#23150F] sm:text-3xl">
                {isHindi ? "अभ्यास के 5 एकीकृत क्षेत्र" : "Explore the Practice"}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#55443B]">
                {isHindi
                  ? "निःशुल्क स्व-जांच टूल्स से लेकर व्यक्तिगत परामर्श, प्रमाणिक उपाय और लाइव अकादमी तक।"
                  : "See how diagnostic tools, Numerology, 1-on-1 consultations, authentic remedies, and live Academy cohorts work together."}
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#6E1D1B] hover:underline"
            >
              <Award className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
              <span>{isHindi ? "ब्लॉग व अध्ययन लेख देखें" : "Read Study Monographs"}</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRACTICE_VERTICALS.map((v) => (
              <Link
                key={v.id}
                href={v.href}
                className="editorial-surface group flex flex-col justify-between rounded-[4px] p-5 transition-colors hover:border-[#6E1D1B]"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#6E1D1B]">
                    {isHindi
                      ? v.badgeHi.split("·")[1]?.trim() ?? v.badgeHi
                      : v.badgeEn.split("·")[1]?.trim() ?? v.badgeEn}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#23150F] group-hover:text-[#6E1D1B]">
                    {isHindi ? v.labelHi : v.labelEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#55443B]">
                    {isHindi ? v.summaryHi : v.summaryEn}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#6E1D1B]">
                  <span>{isHindi ? v.ctaHi : v.ctaEn}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
