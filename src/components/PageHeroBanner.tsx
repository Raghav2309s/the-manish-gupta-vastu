import React from "react";
import { CompassWatermark } from "@/components/CompassWatermark";

export interface PageHeroBannerProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  isHindi?: boolean;
  topSlot?: React.ReactNode;
  actions?: React.ReactNode;
  asideSlot?: React.ReactNode;
}

export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  isHindi = false,
  topSlot,
  actions,
  asideSlot,
}: PageHeroBannerProps) {
  const headingSpacing = isHindi
    ? "leading-[1.35] tracking-normal"
    : "leading-[1.15] tracking-tight";
  const bodySpacing = isHindi ? "leading-[1.75]" : "leading-relaxed";

  return (
    <section className="relative overflow-hidden border-b border-[#C8A25A]/25 bg-[#23150F] text-[#FAF8F5]">
      <CompassWatermark className="absolute -right-20 -top-16 h-[300px] w-[300px] opacity-[0.10] sm:-right-14 sm:-top-14 sm:h-[420px] sm:w-[420px] sm:opacity-[0.22]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {topSlot && <div className="mb-4">{topSlot}</div>}

        <div
          className={
            asideSlot
              ? "grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center"
              : "max-w-3xl"
          }
        >
          <div>
            {eyebrow && (
              <p className="inline-flex items-center gap-2 border-b border-[#C8A25A]/45 pb-1.5 text-xs font-semibold text-[#C8A25A]">
                <span>{eyebrow}</span>
              </p>
            )}

            <h1
              className={`${eyebrow ? "mt-4" : ""} font-display text-3xl font-bold text-[#FAF8F5] sm:text-4xl lg:text-[2.75rem] ${headingSpacing}`}
            >
              {title}
            </h1>

            {subtitle && (
              <p className={`mt-4 max-w-2xl text-sm text-[#E5DBC9] sm:text-base ${bodySpacing}`}>
                {subtitle}
              </p>
            )}

            {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          {asideSlot && <div>{asideSlot}</div>}
        </div>
      </div>
    </section>
  );
}
