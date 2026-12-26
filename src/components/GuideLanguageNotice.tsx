"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export function GuideLanguageNotice({ summaryHi }: { summaryHi: string }) {
  const { locale } = useApp();
  const isHindi = locale === "hi";

  return (
    <div className="space-y-4">
      <Link
        href="/guides"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#13382C] hover:text-[#C26D2D]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{isHindi ? "ज्ञान केंद्र पर वापस जाएं" : "Back to Knowledge Centre"}</span>
      </Link>

      {isHindi && (
        <aside className="rounded-xl border border-[#D4A84B] bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#3D5248]">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9A4D16]" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#13382C]">हिंदी सारांश: {summaryHi}</p>
              <p className="mt-1 text-[#56685F]">
                भाषा सूचना: इस अध्याय का मुख्य शीर्षक, सारांश और नीचे दिया गया इंटरैक्टिव क्विज़ हिंदी में उपलब्ध है; विस्तृत संदर्भ पाठ वर्तमान में English में प्रस्तुत है।
              </p>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
