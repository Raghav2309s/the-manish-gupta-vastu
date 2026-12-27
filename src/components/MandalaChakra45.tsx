"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Grid3X3,
  Plus,
  Scale,
  Shield,
  Sparkles,
} from "lucide-react";
import { DEVTAS_45, getDevtaByCode, type DevtaCell } from "@/data/devtas";
import { getProductById, type RemedyProduct } from "@/data/catalog";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/lib/i18n";
import { useApp } from "@/components/AppProvider";
import { DevtaFinderWizard } from "@/components/DevtaFinderWizard";
import {
  innerCornerLabelRotation,
  outerWedgeLabelRotation,
  polarToCartesian,
  wedgePath,
} from "@/lib/svg-geometry";
import {
  DEVTA_DIRECTION_CHIPS,
  DEVTA_GOAL_META,
  DEVTA_VALENCE_META,
  pickRepresentativeDevta,
  type DirectionFilter,
} from "@/lib/devta-ui";

export interface MandalaChakra45Props {
  initialCode?: string;
  compact?: boolean;
  onSelectProductSlug?: (slug: string) => void;
  controlledCode?: string;
  onSelectCode?: (code: string) => void;
}

type MandalaViewMode = "radial" | "grid";

const SVG_CENTER = 280;
const RING0_R = 64;
const RING1_INNER_R = 70;
const RING1_OUTER_R = 168;
const RING1_LABEL_R = 119;
const RING2_INNER_R = 174;
const RING2_OUTER_R = 242;
const RING2_LABEL_R = 208;
const COMPASS_LABEL_R = 263;

const COMPASS_MARKERS: Array<{ label: string; angleDeg: number }> = [
  { label: "N", angleDeg: 0 },
  { label: "NE", angleDeg: 45 },
  { label: "E", angleDeg: 90 },
  { label: "SE", angleDeg: 135 },
  { label: "S", angleDeg: 180 },
  { label: "SW", angleDeg: 225 },
  { label: "W", angleDeg: 270 },
  { label: "NW", angleDeg: 315 },
];

const CENTER_CELL = DEVTAS_45.find((d) => d.ring === "center") ?? DEVTAS_45[0];
const INNER_CELLS = DEVTAS_45.filter((d) => d.ring === "inner");
const OUTER_CELLS = DEVTAS_45.filter((d) => d.ring === "outer");
const DEVTA_GOAL_META_MAP = new Map(DEVTA_GOAL_META.map((g) => [g.id, g]));

function buildSvgCellProps(
  cell: DevtaCell,
  cellName: string,
  valenceLabel: string,
  isSelected: boolean,
  onSelect: (code: string) => void,
  onKeyDown: (event: React.KeyboardEvent, code: string) => void,
) {
  return {
    role: "button" as const,
    tabIndex: 0,
    "aria-pressed": isSelected,
    "aria-label":
      cell.ring === "center"
        ? `${cell.code} ${cellName} — ${valenceLabel}`
        : `${cell.code} ${cellName} — ${cell.direction}, ${valenceLabel}`,
    "data-testid": `devta-cell-${cell.code}`,
    className: "cursor-pointer transition-colors duration-150 hover:brightness-95",
    onClick: () => onSelect(cell.code),
    onKeyDown: (e: React.KeyboardEvent) => onKeyDown(e, cell.code),
  };
}

interface MandalaDiagramProps {
  locale: Locale;
  compact: boolean;
  activeCell: DevtaCell;
  directionFilter: DirectionFilter;
  onSelectCell: (code: string) => void;
  onCellKeyDown: (event: React.KeyboardEvent, code: string) => void;
}

/** Interactive 3-ring concentric SVG Mandala (`C1`, `IN1..IN12`, `N1..W8`). */
function MandalaRadialSvg({
  locale,
  compact,
  activeCell,
  directionFilter,
  onSelectCell,
  onCellKeyDown,
}: MandalaDiagramProps) {
  const centerStyle = DEVTA_VALENCE_META[CENTER_CELL.valence];
  const isCenterSelected = CENTER_CELL.code === activeCell.code;
  const isCenterMatch = directionFilter === "ALL" || CENTER_CELL.direction === directionFilter;
  const centerFullName = locale === "hi" ? CENTER_CELL.nameHi : CENTER_CELL.nameEn;
  const centerValenceLabel = locale === "hi" ? centerStyle.labelHi : centerStyle.labelEn;

  return (
    <div className={`mx-auto w-full ${compact ? "max-w-[380px]" : "max-w-[520px]"}`}>
      <svg
        viewBox="0 0 560 560"
        role="group"
        aria-label={
          locale === "hi"
            ? "इंटरैक्टिव 45-देवता वास्तु पुरुष चक्र"
            : "Interactive 45-Devta Vastu Purusha Radial Chakra"
        }
        className="h-auto w-full select-none"
      >
        {/* Outer architectural frame */}
        <circle
          cx={SVG_CENTER}
          cy={SVG_CENTER}
          r={276}
          fill="#FAF8F5"
          stroke="#E6DFD3"
          strokeWidth="1"
        />
        <circle
          cx={SVG_CENTER}
          cy={SVG_CENTER}
          r={248}
          fill="none"
          stroke="#C8A25A"
          strokeWidth="1.2"
        />

        {/* Cardinal & intercardinal axis lines */}
        {COMPASS_MARKERS.map((marker) => {
          const innerPt = polarToCartesian(SVG_CENTER, SVG_CENTER, RING0_R, marker.angleDeg);
          const outerPt = polarToCartesian(
            SVG_CENTER,
            SVG_CENTER,
            RING2_OUTER_R + 7,
            marker.angleDeg,
          );
          const labelPt = polarToCartesian(
            SVG_CENTER,
            SVG_CENTER,
            COMPASS_LABEL_R,
            marker.angleDeg,
          );
          const isHighlightedDir =
            directionFilter === marker.label || activeCell.direction === marker.label;

          return (
            <g key={marker.label}>
              <line
                x1={innerPt.x}
                y1={innerPt.y}
                x2={outerPt.x}
                y2={outerPt.y}
                stroke="#C8A25A"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11"
                fontWeight="800"
                letterSpacing="0.04em"
                fill={isHighlightedDir ? "#6E1D1B" : "#23150F"}
              >
                {marker.label}
              </text>
            </g>
          );
        })}

        {/* Ring 2: 32 Outer 11.25° Padas (N1..W8) */}
        {OUTER_CELLS.map((cell) => {
          if (!cell.arcDeg) return null;
          const isSelected = cell.code === activeCell.code;
          const isMatch = directionFilter === "ALL" || cell.direction === directionFilter;
          const style = DEVTA_VALENCE_META[cell.valence];
          const midDeg = (cell.arcDeg.startDeg + cell.arcDeg.endDeg) / 2;
          const labelPt = polarToCartesian(SVG_CENTER, SVG_CENTER, RING2_LABEL_R, midDeg);
          const labelRot = outerWedgeLabelRotation(midDeg);
          const cellName = locale === "hi" ? cell.nameHi : cell.nameEn;
          const valenceLabel = locale === "hi" ? style.labelHi : style.labelEn;

          return (
            <g
              key={cell.code}
              opacity={isSelected || isMatch ? 1 : 0.25}
              className="transition-opacity duration-150"
            >
              <path
                d={wedgePath(
                  SVG_CENTER,
                  SVG_CENTER,
                  RING2_INNER_R,
                  RING2_OUTER_R,
                  cell.arcDeg.startDeg,
                  cell.arcDeg.endDeg,
                )}
                fill={isSelected ? "#23150F" : style.svgFill}
                stroke={isSelected ? "#C8A25A" : style.svgStroke}
                strokeWidth={isSelected ? "2.2" : "0.9"}
                {...buildSvgCellProps(
                  cell,
                  cellName,
                  valenceLabel,
                  isSelected,
                  onSelectCell,
                  onCellKeyDown,
                )}
              >
                <title>{`${cell.code} · ${cellName} (${cell.direction} · ${valenceLabel})`}</title>
              </path>
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${labelRot.toFixed(2)} ${labelPt.x.toFixed(2)} ${labelPt.y.toFixed(2)})`}
                fontSize="10"
                fontWeight="700"
                fill={isSelected ? "#FAF8F5" : style.svgText}
                className="pointer-events-none select-none"
              >
                {cell.code}
              </text>
            </g>
          );
        })}

        {/* Ring 1: 12 Inner Sectors (IN1..IN12) */}
        {INNER_CELLS.map((cell) => {
          if (!cell.arcDeg) return null;
          const isSelected = cell.code === activeCell.code;
          const isMatch = directionFilter === "ALL" || cell.direction === directionFilter;
          const style = DEVTA_VALENCE_META[cell.valence];
          const midDeg = (cell.arcDeg.startDeg + cell.arcDeg.endDeg) / 2;
          const isCardinal = cell.arcDeg.endDeg - cell.arcDeg.startDeg >= 40;
          const labelPt = polarToCartesian(SVG_CENTER, SVG_CENTER, RING1_LABEL_R, midDeg);
          const radialRot = innerCornerLabelRotation(midDeg);
          const cellName = locale === "hi" ? cell.nameHi : cell.nameEn;
          const valenceLabel = locale === "hi" ? style.labelHi : style.labelEn;

          return (
            <g
              key={cell.code}
              opacity={isSelected || isMatch ? 1 : 0.25}
              className="transition-opacity duration-150"
            >
              <path
                d={wedgePath(
                  SVG_CENTER,
                  SVG_CENTER,
                  RING1_INNER_R,
                  RING1_OUTER_R,
                  cell.arcDeg.startDeg,
                  cell.arcDeg.endDeg,
                )}
                fill={isSelected ? "#23150F" : style.svgFill}
                stroke={isSelected ? "#C8A25A" : style.svgStroke}
                strokeWidth={isSelected ? "2.2" : "1"}
                {...buildSvgCellProps(
                  cell,
                  cellName,
                  valenceLabel,
                  isSelected,
                  onSelectCell,
                  onCellKeyDown,
                )}
              >
                <title>{`${cell.code} · ${cellName} (${cell.direction} · ${valenceLabel})`}</title>
              </path>

              {isCardinal ? (
                <g className="pointer-events-none select-none">
                  <text
                    x={labelPt.x}
                    y={labelPt.y - 5}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="10.5"
                    fontWeight="700"
                    fill={isSelected ? "#FAF8F5" : style.svgText}
                  >
                    {cellName}
                  </text>
                  <text
                    x={labelPt.x}
                    y={labelPt.y + 8}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="8.5"
                    fontWeight="700"
                    fill={isSelected ? "#C8A25A" : "#6E5B50"}
                  >
                    {cell.code}
                  </text>
                </g>
              ) : (
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${radialRot.toFixed(2)} ${labelPt.x.toFixed(2)} ${labelPt.y.toFixed(2)})`}
                  fontSize="9.2"
                  fontWeight="700"
                  fill={isSelected ? "#FAF8F5" : style.svgText}
                  className="pointer-events-none select-none"
                >
                  {cellName}
                </text>
              )}
            </g>
          );
        })}

        {/* Ring 0: Center Bindu C1 (Brahma) */}
        <g
          opacity={isCenterSelected || isCenterMatch ? 1 : 0.25}
          className="transition-opacity duration-150"
        >
          <circle
            cx={SVG_CENTER}
            cy={SVG_CENTER}
            r={RING0_R}
            fill={isCenterSelected ? "#23150F" : centerStyle.svgFill}
            stroke={isCenterSelected ? "#C8A25A" : centerStyle.svgStroke}
            strokeWidth={isCenterSelected ? "2.6" : "1.5"}
            {...buildSvgCellProps(
              CENTER_CELL,
              centerFullName,
              centerValenceLabel,
              isCenterSelected,
              onSelectCell,
              onCellKeyDown,
            )}
          >
            <title>{`${CENTER_CELL.code} · ${centerFullName} (${centerValenceLabel})`}</title>
          </circle>
          <text
            x={SVG_CENTER}
            y={SVG_CENTER - 10}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="800"
            fill={isCenterSelected ? "#C8A25A" : "#6E1D1B"}
            className="pointer-events-none select-none"
          >
            C1
          </text>
          <text
            x={SVG_CENTER}
            y={SVG_CENTER + 6}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.06em"
            fill={isCenterSelected ? "#FAF8F5" : "#23150F"}
            className="pointer-events-none select-none"
          >
            {locale === "hi" ? "ब्रह्म" : "BRAHMA"}
          </text>
          <text
            x={SVG_CENTER}
            y={SVG_CENTER + 21}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="7.5"
            fontWeight="600"
            fill={isCenterSelected ? "#FAF8F5" : "#6E5B50"}
            className="pointer-events-none select-none"
          >
            {locale === "hi" ? "ब्रह्मस्थान" : "Center Bindu"}
          </text>
        </g>

        {/* Top-layer #C8A25A selection ring so adjacent cell strokes never clip it */}
        {activeCell.ring === "center" ? (
          <circle
            cx={SVG_CENTER}
            cy={SVG_CENTER}
            r={RING0_R}
            fill="none"
            stroke="#C8A25A"
            strokeWidth="2.8"
            className="pointer-events-none"
          />
        ) : (
          activeCell.arcDeg && (
            <path
              d={wedgePath(
                SVG_CENTER,
                SVG_CENTER,
                activeCell.ring === "inner" ? RING1_INNER_R : RING2_INNER_R,
                activeCell.ring === "inner" ? RING1_OUTER_R : RING2_OUTER_R,
                activeCell.arcDeg.startDeg,
                activeCell.arcDeg.endDeg,
              )}
              fill="none"
              stroke="#C8A25A"
              strokeWidth="2.8"
              className="pointer-events-none"
            />
          )
        )}
      </svg>
    </div>
  );
}

interface ParamasayikaGridProps {
  locale: Locale;
  compact: boolean;
  activeCell: DevtaCell;
  directionFilter: DirectionFilter;
  onSelectCell: (code: string) => void;
}

/** 9×9 Paramasayika Vastu Purusha Mandala CSS Grid matching `DEVTAS_45` coordinates. */
function ParamasayikaGrid({
  locale,
  compact,
  activeCell,
  directionFilter,
  onSelectCell,
}: ParamasayikaGridProps) {
  return (
    <div className={`mx-auto w-full ${compact ? "max-w-[380px]" : "max-w-[500px]"}`}>
      <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-[#6E5B50]">
        <span>NW (N1)</span>
        <span className="text-[#23150F]">{locale === "hi" ? "उत्तर · NORTH" : "NORTH"}</span>
        <span>NE (E1)</span>
      </div>

      <div
        role="group"
        aria-label={
          locale === "hi" ? "9×9 परमशायिका वास्तु ग्रिड" : "9 by 9 Paramasayika Vastu Grid"
        }
        className="grid aspect-square w-full grid-cols-9 grid-rows-9 gap-0.5 rounded-[4px] border border-[#C8A25A] bg-[#E6DFD3] p-1"
      >
        {DEVTAS_45.map((cell) => {
          const isSelected = cell.code === activeCell.code;
          const isMatch = directionFilter === "ALL" || cell.direction === directionFilter;
          const style = DEVTA_VALENCE_META[cell.valence];
          const showWideLabel = cell.gridPos.colSpan >= 2;
          const cellName = locale === "hi" ? cell.nameHi : cell.nameEn;

          return (
            <button
              key={cell.code}
              type="button"
              onClick={() => onSelectCell(cell.code)}
              aria-pressed={isSelected}
              aria-label={`${cell.code} ${cellName} (${cell.direction})`}
              title={`${cell.code} · ${cellName} (${cell.direction})`}
              data-testid={`devta-grid-${cell.code}`}
              style={{
                gridColumn: `${cell.gridPos.colStart} / span ${cell.gridPos.colSpan}`,
                gridRow: `${cell.gridPos.rowStart} / span ${cell.gridPos.rowSpan}`,
              }}
              className={`flex min-h-0 min-w-0 flex-col items-center justify-center overflow-hidden rounded border px-0 text-[9px] leading-tight transition-all cursor-pointer sm:px-0.5 sm:text-[10px] ${
                isSelected
                  ? "border-[#C8A25A] bg-[#23150F] text-[#FAF8F5] ring-1 ring-[#C8A25A]"
                  : style.gridIdleClass
              } ${!isMatch && !isSelected ? "opacity-25" : "opacity-100"}`}
            >
              <span className="font-bold">{cell.code}</span>
              {showWideLabel && (
                <span
                  className={`max-w-full truncate px-0 text-[8px] font-medium sm:px-0.5 sm:text-[9px] ${
                    isSelected ? "text-[#C8A25A]" : "opacity-90"
                  }`}
                >
                  {cellName}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-[#6E5B50]">
        <span>SW (W1)</span>
        <span className="text-[#23150F]">{locale === "hi" ? "दक्षिण · SOUTH" : "SOUTH"}</span>
        <span>SE (S1)</span>
      </div>
    </div>
  );
}

interface DevtaInspectorProps {
  locale: Locale;
  activeCell: DevtaCell;
  linkedProduct: RemedyProduct | null;
  onAddToCart: (productId: string, openDrawer?: boolean) => void;
  onOpenInquiry: (subject: string, summary: string) => void;
}

/** Live Inspector Panel showing active Devta specs, placement rule, guide link, and modular remedy. */
function DevtaInspector({
  locale,
  activeCell,
  linkedProduct,
  onAddToCart,
  onOpenInquiry,
}: DevtaInspectorProps) {
  const activeValence = DEVTA_VALENCE_META[activeCell.valence];
  const activeName = locale === "hi" ? activeCell.nameHi : activeCell.nameEn;

  const ValenceIcon =
    activeCell.valence === "auspicious"
      ? CheckCircle2
      : activeCell.valence === "caution"
        ? AlertTriangle
        : Compass;

  const ringLabel =
    activeCell.ring === "center"
      ? locale === "hi"
        ? "केंद्र बिंदु"
        : "Center Bindu"
      : activeCell.ring === "inner"
        ? locale === "hi"
          ? "आंतरिक 12-देव मंडल"
          : "Inner 12-Devta Ring"
        : locale === "hi"
          ? "बाह्य 32-पद परिधि"
          : "Outer 32-Pada Perimeter";

  const practitionerHi =
    siteConfig.practitionerName === "Manish Gupta" ? "मनीष गुप्ता" : siteConfig.practitionerName;
  const cityHi = siteConfig.city === "Jodhpur" ? "जोधपुर" : siteConfig.city;

  return (
    <aside
      aria-live="polite"
      data-testid="devta-inspector"
      className="min-w-0 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4 sm:p-5"
    >
      {/* Badges Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-[#23150F] px-2.5 py-1 text-xs font-bold text-[#FAF8F5]">
            {activeCell.code}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-0.5 text-xs font-bold ${activeValence.badgeClass}`}
          >
            <ValenceIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{locale === "hi" ? activeValence.labelHi : activeValence.labelEn}</span>
          </span>
        </div>

        <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#C8A25A] bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-semibold text-[#23150F]">
          {activeCell.direction} · {locale === "hi" ? activeCell.elementHi : activeCell.elementEn}
        </span>
      </div>

      {/* Devta Title & Ring */}
      <div className="mt-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E5B50]">
          {ringLabel}
        </p>
        <h3 className="mt-0.5 font-display text-2xl font-bold text-[#23150F]">
          {activeName}{" "}
          <span className="text-base font-medium text-[#6E5B50]">
            ({locale === "hi" ? activeCell.nameEn : activeCell.nameHi})
          </span>
        </h3>
      </div>

      {/* Goals Chips */}
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {activeCell.goals.map((goalId) => {
          const goalMeta = DEVTA_GOAL_META_MAP.get(goalId);
          const label = goalMeta
            ? locale === "hi"
              ? goalMeta.labelHi
              : goalMeta.labelEn
            : goalId;
          return (
            <span
              key={goalId}
              className="rounded-md border border-[#E6DFD3] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-semibold text-[#55443B]"
            >
              {label}
            </span>
          );
        })}
      </div>

      {/* Summary, Placement Rule & Remedy */}
      <p className="mt-3 text-sm leading-relaxed text-[#55443B]">
        {locale === "hi" ? activeCell.guideSummaryHi : activeCell.guideSummaryEn}
      </p>

      <dl className="mt-3 space-y-2.5 border-t border-[#E6DFD3] pt-3 text-xs sm:text-sm">
        <div>
          <dt className="font-bold text-[#23150F]">
            {locale === "hi" ? "स्थापना नियम:" : "Placement Rule:"}
          </dt>
          <dd className="mt-0.5 text-[#55443B]">
            {locale === "hi" ? activeCell.placementRuleHi : activeCell.placementRuleEn}
          </dd>
        </div>
        <div>
          <dt className="font-bold text-[#6E1D1B]">
            {locale === "hi" ? "बिना तोड़फोड़ उपाय:" : "Non-Demolition Remedy:"}
          </dt>
          <dd className="mt-0.5 text-[#55443B]">
            {locale === "hi" ? activeCell.remedyHi : activeCell.remedyEn}
          </dd>
        </div>
      </dl>

      <div className="mt-3">
        <Link
          href="/guides/45-devta-energy-field-basics"
          className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-[#23150F] underline decoration-[#C8A25A] underline-offset-4 hover:text-[#6E1D1B]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
          <span>{locale === "hi" ? "45-देवता गाइड पढ़ें" : "Read 45-Devta Guide"}</span>
        </Link>
      </div>

      {/* Linked Modular Remedy Card */}
      {linkedProduct ? (
        <div className="mt-3 rounded-[4px] border border-[#C8A25A] bg-[#FFFFFF] p-3.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E1D1B]">
                {locale === "hi" ? "संबद्ध वास्तु उपाय" : "Linked Modular Remedy"}
              </span>
              <h4 className="font-display text-base font-bold text-[#23150F]">
                {locale === "hi" ? linkedProduct.nameHi : linkedProduct.nameEn}
              </h4>
            </div>
            <div className="text-right">
              <span className="tabular-nums block text-[11px] text-[#6E5B50] line-through">
                ₹{linkedProduct.mrpInr.toLocaleString("en-IN")}
              </span>
              <span className="tabular-nums font-display text-xl font-bold text-[#6E1D1B]">
                ₹{linkedProduct.priceInr.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-[#23150F]">
            <span className="inline-flex items-center gap-1 rounded-md border border-[#E6DFD3] bg-[#FAF8F5] px-2 py-0.5 font-medium">
              <Shield className="h-3 w-3 text-[#23150F]" aria-hidden="true" />
              {linkedProduct.puritySpec}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#E6DFD3] bg-[#FAF8F5] px-2 py-0.5 font-medium tabular-nums">
              <Scale className="h-3 w-3 text-[#6E1D1B]" aria-hidden="true" />
              {linkedProduct.dimensions} · {linkedProduct.weightLabel}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onAddToCart(linkedProduct.id, true)}
              data-testid="inspector-add-remedy"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-[#23150F] px-3.5 text-xs font-bold text-[#FAF8F5] transition-colors hover:bg-[#311E16] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
              <span>{locale === "hi" ? "उपाय जोड़ें" : "Add Remedy"}</span>
            </button>
            <Link
              href={`/shop/product/${linkedProduct.slug}`}
              data-testid="inspector-view-product"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3.5 text-xs font-semibold text-[#23150F] transition-colors hover:border-[#6E1D1B]"
            >
              <span>{locale === "hi" ? "उत्पाद देखें" : "View Product"}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-3 rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-3.5">
          <p className="text-xs text-[#55443B]">
            {locale === "hi"
              ? `${practitionerHi} (${cityHi}) से सटीक डिग्री व बिना तोड़फोड़ स्थापना जांच के लिए नक्शा समीक्षा का अनुरोध करें।`
              : `Request a floor-plan check from ${siteConfig.practitionerName} (${siteConfig.city}) for exact degree alignment.`}
          </p>
          <button
            type="button"
            onClick={() =>
              onOpenInquiry(
                locale === "hi"
                  ? `${activeCell.code} (${activeCell.nameHi}) मार्गदर्शन`
                  : `${activeCell.code} (${activeCell.nameEn}) Guidance`,
                locale === "hi"
                  ? `${siteConfig.practitionerName} (${siteConfig.city}) के लिए अनुरोध: ${activeCell.direction} दिशा में ${activeCell.code} (${activeCell.nameHi}) पद की सटीक डिग्री व स्थापना जांच।`
                  : `Requesting placement review for ${activeCell.code} (${activeCell.nameEn}) in ${activeCell.direction} with ${siteConfig.practitionerName} (${siteConfig.city}).`,
              )
            }
            className="mt-2.5 inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-[#23150F] px-4 text-xs font-bold text-[#FAF8F5] hover:bg-[#311E16] cursor-pointer"
          >
            <span>{locale === "hi" ? "परामर्श पूछें" : "Ask Practitioner"}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
          </button>
        </div>
      )}
    </aside>
  );
}

export function MandalaChakra45({
  initialCode = "N5",
  compact = false,
  onSelectProductSlug,
  controlledCode,
  onSelectCode,
}: MandalaChakra45Props) {
  const { locale, addToCart, openInquiry } = useApp();

  const [internalCode, setInternalCode] = useState<string>(() =>
    getDevtaByCode(initialCode) ? initialCode : "N5",
  );
  const [viewMode, setViewMode] = useState<MandalaViewMode>("radial");
  const [directionFilter, setDirectionFilter] = useState<DirectionFilter>("ALL");
  const [wizardOpen, setWizardOpen] = useState(false);

  const activeCode =
    controlledCode !== undefined && getDevtaByCode(controlledCode) ? controlledCode : internalCode;
  const activeCell: DevtaCell = useMemo(
    () => getDevtaByCode(activeCode) ?? CENTER_CELL,
    [activeCode],
  );

  const linkedProduct = useMemo(
    () => getProductById(activeCell.linkedProductId),
    [activeCell.linkedProductId],
  );

  const handleSelectCell = (code: string) => {
    const target = getDevtaByCode(code);
    if (!target) return;
    if (controlledCode === undefined) {
      setInternalCode(code);
    }
    onSelectCode?.(code);
    const prod = getProductById(target.linkedProductId);
    if (prod) {
      onSelectProductSlug?.(prod.slug);
    }
  };

  const handleFilterClick = (dir: DirectionFilter) => {
    setDirectionFilter(dir);
    if (dir !== "ALL" && activeCell.direction !== dir) {
      const rep = pickRepresentativeDevta(dir);
      if (rep) {
        handleSelectCell(rep.code);
      }
    }
  };

  const handleCellKeyDown = (event: React.KeyboardEvent, code: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSelectCell(code);
    }
  };

  return (
    <div data-testid="mandala-chakra-45" className="min-w-0 max-w-full space-y-4">
      {/* Top Controls: View Toggle + Direction Filter Chips */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label={locale === "hi" ? "मंडल दृश्य बदलें" : "Mandala view mode"}
            className="inline-flex max-w-full flex-wrap gap-1.5 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("radial")}
              aria-pressed={viewMode === "radial"}
              data-testid="mandala-view-radial"
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-[4px] px-3 text-xs font-bold transition-colors cursor-pointer ${
                viewMode === "radial"
                  ? "bg-[#23150F] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FFFFFF]"
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
              <span>{locale === "hi" ? "45-देवता चक्र" : "Radial 45-Devta Chakra"}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              data-testid="mandala-view-grid"
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-[4px] px-3 text-xs font-bold transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#23150F] text-[#FAF8F5]"
                  : "text-[#23150F] hover:bg-[#FFFFFF]"
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
              <span>{locale === "hi" ? "9×9 परमशायिका ग्रिड" : "9×9 Paramasayika Grid"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setWizardOpen(true)}
            data-testid="open-devta-wizard"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-[#C8A25A] bg-[#FAF4E4] px-3.5 text-xs font-bold text-[#23150F] transition-colors hover:bg-[#23150F] hover:text-[#FAF8F5] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
            <span>{locale === "hi" ? "30 सेकंड में देव चुनें" : "30s Help Me Choose"}</span>
          </button>
        </div>

        {/* Direction Filter Chips */}
        <div
          role="group"
          aria-label={locale === "hi" ? "दिशा अनुसार फ़िल्टर" : "Filter Devtas by compass direction"}
          className="flex flex-wrap gap-1.5"
        >
          {DEVTA_DIRECTION_CHIPS.map((chip) => {
            const isActive = directionFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => handleFilterClick(chip.id)}
                aria-pressed={isActive}
                data-testid={`mandala-filter-${chip.id}`}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] border px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#23150F] bg-[#23150F] text-[#FAF8F5]"
                    : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                }`}
              >
                {locale === "hi" ? chip.shortHi : chip.shortEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content: Interactive Diagram + Live Inspector Panel */}
      <div
        className={
          compact
            ? "flex flex-col gap-4"
            : "grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start"
        }
      >
        <div className="min-w-0 space-y-3">
          {viewMode === "radial" ? (
            <MandalaRadialSvg
              locale={locale}
              compact={compact}
              activeCell={activeCell}
              directionFilter={directionFilter}
              onSelectCell={handleSelectCell}
              onCellKeyDown={handleCellKeyDown}
            />
          ) : (
            <ParamasayikaGrid
              locale={locale}
              compact={compact}
              activeCell={activeCell}
              directionFilter={directionFilter}
              onSelectCell={handleSelectCell}
            />
          )}

          {/* Semantic Valence Legend */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#23150F]/35 bg-[#F5EFE4] px-2.5 py-1 text-[#23150F]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#23150F]" aria-hidden="true" />
              <span>{locale === "hi" ? "शुभ प्रवेश पद" : "Auspicious Entrance"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#6E1D1B]/45 bg-[#FAF0EE] px-2.5 py-1 text-[#6E1D1B]">
              <AlertTriangle className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
              <span>{locale === "hi" ? "सावधानी पद" : "Caution Pada"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C8A25A] bg-[#FAF4E4] px-2.5 py-1 text-[#23150F]">
              <Compass className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
              <span>{locale === "hi" ? "आंतरिक मंडल" : "Mandala Core"}</span>
            </span>
          </div>
        </div>

        <DevtaInspector
          locale={locale}
          activeCell={activeCell}
          linkedProduct={linkedProduct}
          onAddToCart={addToCart}
          onOpenInquiry={openInquiry}
        />
      </div>

      {/* 30s Devta Finder Modal */}
      <DevtaFinderWizard
        mode="modal"
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onSelectDevta={(code) => {
          setDirectionFilter("ALL");
          handleSelectCell(code);
        }}
      />
    </div>
  );
}
