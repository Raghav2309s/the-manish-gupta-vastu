"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Grid2X2, Plus, Sparkles } from "lucide-react";
import { COMPASS_DIRECTIONS, type CompassDirectionInfo } from "@/data/compass";
import { useApp } from "@/components/AppProvider";
import { MandalaChakra45 } from "@/components/MandalaChakra45";
import { DevtaFinderWizard } from "@/components/DevtaFinderWizard";
import { polarToCartesian, wedgePath } from "@/lib/svg-geometry";

type HeroViewTab = "compass" | "mandala" | "finder";

const HERO_TABS: Array<{
  id: HeroViewTab;
  labelEn: string;
  labelHi: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "compass",
    labelEn: "8-Zone Quick Compass",
    labelHi: "8-ज़ोन कम्पास",
    icon: Compass,
  },
  {
    id: "mandala",
    labelEn: "45-Devta Mandala Chakra",
    labelHi: "45-देवता चक्र",
    icon: Grid2X2,
  },
  {
    id: "finder",
    labelEn: "30s Devta Finder",
    labelHi: "30 सेकंड देव खोज",
    icon: Sparkles,
  },
];

export function CompassHero() {
  const { locale, addToCart } = useApp();
  const [activeTab, setActiveTab] = useState<HeroViewTab>("compass");
  const [selected, setSelected] = useState<CompassDirectionInfo>(COMPASS_DIRECTIONS[1]); // Default NE (Ishanya)
  const [selectedDevtaCode, setSelectedDevtaCode] = useState<string>("N5");
  const tabRefs = useRef<Partial<Record<HeroViewTab, HTMLButtonElement | null>>>({});

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % HERO_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + HERO_TABS.length) % HERO_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = HERO_TABS.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = HERO_TABS[nextIndex];
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <div
      data-testid="compass-hero"
      className="min-w-0 rounded-[4px] border border-[#E5DEC9] bg-[#FFFFFF] p-4 sm:p-6"
    >
      {/* Architectural View-Switcher Tab Bar */}
      <div
        role="tablist"
        aria-label={locale === "hi" ? "वास्तु चक्र दृश्य चुनें" : "Select Vastu Chakra explorer view"}
        className="mb-5 flex flex-wrap gap-1.5 rounded-[4px] border border-[#E5DEC9] bg-[#FAF7F2] p-1.5"
      >
        {HERO_TABS.map((tab, index) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`hero-tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              aria-controls="hero-compass-panel"
              data-testid={`hero-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-center text-xs font-bold leading-tight transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#13382C] text-[#FAF7F2]"
                  : "text-[#13382C] hover:bg-[#FFFFFF]"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-[#D4A84B]" : "text-[#C26D2D]"}`}
                aria-hidden="true"
              />
              <span>{locale === "hi" ? tab.labelHi : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      <div
        id="hero-compass-panel"
        role="tabpanel"
        aria-labelledby={`hero-tab-${activeTab}`}
        className="min-w-0"
      >
        {activeTab === "compass" && (
          <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:items-center">
            {/* Interactive 8-Direction SVG Vastu Purusha Wheel */}
            <div className="mx-auto w-full max-w-[280px]">
              <svg
                viewBox="0 0 300 300"
                role="group"
                aria-label="Interactive 8-Direction Vastu Purusha Compass Wheel"
                className="h-auto w-full select-none"
              >
                {/* Outer architectural compass ring */}
                <circle cx="150" cy="150" r="142" fill="#FAF7F2" stroke="#D4A84B" strokeWidth="1.2" />
                <circle cx="150" cy="150" r="134" fill="none" stroke="#E5DEC9" strokeWidth="1" />

                {/* Subtle 45-Devta grid crosshairs */}
                <line x1="150" y1="12" x2="150" y2="288" stroke="#D4A84B" strokeOpacity="0.4" strokeWidth="1" />
                <line x1="12" y1="150" x2="288" y2="150" stroke="#D4A84B" strokeOpacity="0.4" strokeWidth="1" />
                <line x1="52" y1="52" x2="248" y2="248" stroke="#D4A84B" strokeOpacity="0.3" strokeWidth="1" />
                <line x1="248" y1="52" x2="52" y2="248" stroke="#D4A84B" strokeOpacity="0.3" strokeWidth="1" />

                {COMPASS_DIRECTIONS.map((item) => {
                  const isSelected = selected.direction === item.direction;
                  const startDeg = item.angleDeg - 22.5;
                  const endDeg = item.angleDeg + 22.5;
                  const labelPt = polarToCartesian(150, 150, 96, item.angleDeg);

                  return (
                    <g key={item.direction}>
                      <path
                        d={wedgePath(150, 150, 48, 134, startDeg, endDeg)}
                        fill={isSelected ? "#13382C" : "#FFFFFF"}
                        fillOpacity={isSelected ? 0.96 : 0.85}
                        stroke="#D4A84B"
                        strokeWidth={isSelected ? "2" : "1"}
                        className="cursor-pointer transition-colors duration-200 hover:fill-[#13382C]/15"
                        role="button"
                        tabIndex={0}
                        data-testid={`compass-dir-${item.direction}`}
                        aria-label={`${item.labelEn} - ${item.element} Tatva`}
                        aria-pressed={isSelected}
                        onMouseEnter={() => setSelected(item)}
                        onClick={() => setSelected(item)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelected(item);
                          }
                        }}
                      />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="pointer-events-none text-xs font-bold tracking-wide"
                        fill={isSelected ? "#FAF7F2" : "#13382C"}
                      >
                        {item.direction}
                      </text>
                    </g>
                  );
                })}

                {/* Center Brahma Sthana Bindu */}
                <circle cx="150" cy="150" r="44" fill="#FAF7F2" stroke="#D4A84B" strokeWidth="1.5" />
                <circle cx="150" cy="150" r="24" fill="#13382C" />
                <text
                  x="150"
                  y="146"
                  textAnchor="middle"
                  fill="#D4A84B"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="0.06em"
                >
                  45 DEVTA
                </text>
                <text x="150" y="159" textAnchor="middle" fill="#FAF7F2" fontSize="8">
                  BRAHMA
                </text>
              </svg>
              <p className="mt-2 text-center text-xs font-medium text-[#56685F]">
                {locale === "hi"
                  ? "तत्व और बिना तोड़फोड़ उपाय देखने के लिए दिशा चुनें"
                  : "Hover or tap any direction to inspect its Devta, Tatva & remedy"}
              </p>
            </div>

            {/* Live Directional Readout */}
            <div
              aria-live="polite"
              data-testid="compass-readout"
              className="flex flex-col justify-between rounded-[4px] border border-[#E5DEC9] bg-[#FAF7F2] p-4 sm:p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D4A84B] bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#13382C]">
                    <Sparkles className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                    {locale === "hi" ? selected.elementHi : `${selected.element} Tatva`}
                  </span>
                  <span className="text-xs font-semibold text-[#56685F]">{selected.devtaFocus}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-[#13382C]">
                  {locale === "hi" ? selected.labelHi : selected.labelEn}
                </h3>

                <dl className="mt-3 space-y-2.5 text-sm">
                  <div>
                    <dt className="font-semibold text-[#13382C]">
                      {locale === "hi" ? "अनुकूल उपयोग:" : "Ideal Alignment:"}
                    </dt>
                    <dd className="text-[#3D5248]">
                      {locale === "hi" ? selected.idealRoomsHi : selected.idealRoomsEn}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#9A4D16]">
                      {locale === "hi" ? "बिना तोड़फोड़ उपाय:" : "Non-Demolition Remedy:"}
                    </dt>
                    <dd className="text-[#3D5248]">
                      {locale === "hi" ? selected.remedyHi : selected.remedyEn}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E5DEC9] pt-4">
                <button
                  type="button"
                  onClick={() => addToCart(selected.productSlug, true)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-[#13382C] px-3.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
                  <span>{locale === "hi" ? "उपाय कार्ट में जोड़ें" : "Add Zone Remedy"}</span>
                </button>
                <Link
                  href={`/tools?direction=${selected.direction}#zone-color`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 text-xs font-semibold text-[#13382C] hover:border-[#C26D2D]"
                >
                  <span>{locale === "hi" ? "रंग कैलकुलेटर खोलें" : "Check Zone Colors"}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mandala" && (
          <MandalaChakra45
            compact
            controlledCode={selectedDevtaCode}
            onSelectCode={setSelectedDevtaCode}
          />
        )}

        {activeTab === "finder" && (
          <DevtaFinderWizard
            mode="inline"
            onSelectDevta={(code) => {
              setSelectedDevtaCode(code);
              setActiveTab("mandala");
            }}
          />
        )}
      </div>
    </div>
  );
}
