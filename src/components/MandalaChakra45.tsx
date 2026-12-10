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
import { getProductById } from "@/data/catalog";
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
    () => getDevtaByCode(activeCode) ?? DEVTAS_45[0],
    [activeCode],
  );

  const centerCell = useMemo(
    () => DEVTAS_45.find((d) => d.ring === "center") ?? DEVTAS_45[0],
    [],
  );
  const innerCells = useMemo(() => DEVTAS_45.filter((d) => d.ring === "inner"), []);
  const outerCells = useMemo(() => DEVTAS_45.filter((d) => d.ring === "outer"), []);

  const linkedProduct = useMemo(
    () => getProductById(activeCell.linkedProductId),
    [activeCell.linkedProductId],
  );

  const goalLookup = useMemo(() => {
    const map = new Map(DEVTA_GOAL_META.map((g) => [g.id, g]));
    return map;
  }, []);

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

  return (
    <div data-testid="mandala-chakra-45" className="min-w-0 max-w-full space-y-4">
      {/* Top Controls: View Toggle + Direction Filter Chips */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label={locale === "hi" ? "मंडल दृश्य बदलें" : "Mandala view mode"}
            className="inline-flex max-w-full flex-wrap gap-1.5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("radial")}
              aria-pressed={viewMode === "radial"}
              data-testid="mandala-view-radial"
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors cursor-pointer ${
                viewMode === "radial"
                  ? "bg-[#13382C] text-[#FAF7F2]"
                  : "text-[#13382C] hover:bg-[#FFFFFF]"
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
              <span>{locale === "hi" ? "45-देवता चक्र" : "Radial 45-Devta Chakra"}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              data-testid="mandala-view-grid"
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#13382C] text-[#FAF7F2]"
                  : "text-[#13382C] hover:bg-[#FFFFFF]"
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              <span>{locale === "hi" ? "9×9 परमशायिका ग्रिड" : "9×9 Paramasayika Grid"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setWizardOpen(true)}
            data-testid="open-devta-wizard"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#D4A84B] bg-[#FAF2DF] px-3.5 text-xs font-bold text-[#13382C] transition-colors hover:bg-[#13382C] hover:text-[#FAF7F2] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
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
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                    : "border-[#E5DEC9] bg-[#FFFFFF] text-[#13382C] hover:border-[#C26D2D]"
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
        {/* Left: Radial SVG OR 9×9 Grid + Legend */}
        <div className="min-w-0 space-y-3">
          {viewMode === "radial" ? (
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
                  fill="#FAF7F2"
                  stroke="#E5DEC9"
                  strokeWidth="1"
                />
                <circle
                  cx={SVG_CENTER}
                  cy={SVG_CENTER}
                  r={248}
                  fill="none"
                  stroke="#D4A84B"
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
                        stroke="#D4A84B"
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
                        fill={isHighlightedDir ? "#C26D2D" : "#13382C"}
                      >
                        {marker.label}
                      </text>
                    </g>
                  );
                })}

                {/* Ring 2: 32 Outer 11.25° Padas (N1..W8) */}
                {outerCells.map((cell) => {
                  if (!cell.arcDeg) return null;
                  const isSelected = cell.code === activeCell.code;
                  const isMatch =
                    directionFilter === "ALL" || cell.direction === directionFilter;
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
                        fill={isSelected ? "#13382C" : style.svgFill}
                        stroke={isSelected ? "#D4A84B" : style.svgStroke}
                        strokeWidth={isSelected ? "2.2" : "0.9"}
                        className="cursor-pointer transition-colors duration-150 hover:brightness-95"
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        aria-label={`${cell.code} ${cellName} — ${cell.direction}, ${valenceLabel}`}
                        data-testid={`devta-cell-${cell.code}`}
                        onClick={() => handleSelectCell(cell.code)}
                        onKeyDown={(e) => handleCellKeyDown(e, cell.code)}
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
                        fill={isSelected ? "#FAF7F2" : style.svgText}
                        className="pointer-events-none select-none"
                      >
                        {cell.code}
                      </text>
                    </g>
                  );
                })}

                {/* Ring 1: 12 Inner Sectors (IN1..IN12) */}
                {innerCells.map((cell) => {
                  if (!cell.arcDeg) return null;
                  const isSelected = cell.code === activeCell.code;
                  const isMatch =
                    directionFilter === "ALL" || cell.direction === directionFilter;
                  const style = DEVTA_VALENCE_META[cell.valence];
                  const midDeg = (cell.arcDeg.startDeg + cell.arcDeg.endDeg) / 2;
                  const spanDeg = cell.arcDeg.endDeg - cell.arcDeg.startDeg;
                  const isCardinal = spanDeg >= 40;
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
                        fill={isSelected ? "#13382C" : style.svgFill}
                        stroke={isSelected ? "#D4A84B" : style.svgStroke}
                        strokeWidth={isSelected ? "2.2" : "1"}
                        className="cursor-pointer transition-colors duration-150 hover:brightness-95"
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        aria-label={`${cell.code} ${cellName} — ${cell.direction}, ${valenceLabel}`}
                        data-testid={`devta-cell-${cell.code}`}
                        onClick={() => handleSelectCell(cell.code)}
                        onKeyDown={(e) => handleCellKeyDown(e, cell.code)}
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
                            fill={isSelected ? "#FAF7F2" : style.svgText}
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
                            fill={isSelected ? "#D4A84B" : "#56685F"}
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
                          fill={isSelected ? "#FAF7F2" : style.svgText}
                          className="pointer-events-none select-none"
                        >
                          {cellName}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Ring 0: Center Bindu C1 (Brahma) */}
                {(() => {
                  const isSelected = centerCell.code === activeCell.code;
                  const isMatch =
                    directionFilter === "ALL" || centerCell.direction === directionFilter;
                  const style = DEVTA_VALENCE_META[centerCell.valence];
                  const cellName = locale === "hi" ? "ब्रह्म" : "BRAHMA";
                  const fullCellName = locale === "hi" ? centerCell.nameHi : centerCell.nameEn;
                  const valenceLabel = locale === "hi" ? style.labelHi : style.labelEn;

                  return (
                    <g
                      opacity={isSelected || isMatch ? 1 : 0.25}
                      className="transition-opacity duration-150"
                    >
                      <circle
                        cx={SVG_CENTER}
                        cy={SVG_CENTER}
                        r={RING0_R}
                        fill={isSelected ? "#13382C" : style.svgFill}
                        stroke={isSelected ? "#D4A84B" : style.svgStroke}
                        strokeWidth={isSelected ? "2.6" : "1.5"}
                        className="cursor-pointer transition-colors duration-150 hover:brightness-95"
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        aria-label={`${centerCell.code} ${fullCellName} — ${valenceLabel}`}
                        data-testid={`devta-cell-${centerCell.code}`}
                        onClick={() => handleSelectCell(centerCell.code)}
                        onKeyDown={(e) => handleCellKeyDown(e, centerCell.code)}
                      >
                        <title>{`${centerCell.code} · ${fullCellName} (${valenceLabel})`}</title>
                      </circle>
                      <text
                        x={SVG_CENTER}
                        y={SVG_CENTER - 10}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="11"
                        fontWeight="800"
                        fill={isSelected ? "#D4A84B" : "#C26D2D"}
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
                        fill={isSelected ? "#FAF7F2" : "#13382C"}
                        className="pointer-events-none select-none"
                      >
                        {cellName}
                      </text>
                      <text
                        x={SVG_CENTER}
                        y={SVG_CENTER + 21}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="7.5"
                        fontWeight="600"
                        fill={isSelected ? "#FAF7F2" : "#56685F"}
                        className="pointer-events-none select-none"
                      >
                        {locale === "hi" ? "ब्रह्मस्थान" : "Center Bindu"}
                      </text>
                    </g>
                  );
                })()}

                {/* Top-layer #D4A84B selection ring so adjacent cell strokes never clip it */}
                {activeCell.ring === "center" ? (
                  <circle
                    cx={SVG_CENTER}
                    cy={SVG_CENTER}
                    r={RING0_R}
                    fill="none"
                    stroke="#D4A84B"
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
                      stroke="#D4A84B"
                      strokeWidth="2.8"
                      className="pointer-events-none"
                    />
                  )
                )}
              </svg>
            </div>
          ) : (
            /* 9×9 Paramasayika Grid */
            <div className={`mx-auto w-full ${compact ? "max-w-[380px]" : "max-w-[500px]"}`}>
              <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-[#56685F]">
                <span>NW (N1)</span>
                <span className="text-[#13382C]">
                  {locale === "hi" ? "उत्तर · NORTH" : "NORTH"}
                </span>
                <span>NE (E1)</span>
              </div>

              <div
                role="group"
                aria-label={
                  locale === "hi"
                    ? "9×9 परमशायिका वास्तु ग्रिड"
                    : "9 by 9 Paramasayika Vastu Grid"
                }
                className="grid aspect-square w-full grid-cols-9 grid-rows-9 gap-0.5 rounded-xl border border-[#D4A84B] bg-[#E5DEC9] p-1"
              >
                {DEVTAS_45.map((cell) => {
                  const isSelected = cell.code === activeCell.code;
                  const isMatch =
                    directionFilter === "ALL" || cell.direction === directionFilter;
                  const style = DEVTA_VALENCE_META[cell.valence];
                  const isLargeSpan =
                    cell.gridPos.colSpan > 1 || cell.gridPos.rowSpan > 1;
                  const cellName = locale === "hi" ? cell.nameHi : cell.nameEn;

                  return (
                    <button
                      key={cell.code}
                      type="button"
                      onClick={() => handleSelectCell(cell.code)}
                      aria-pressed={isSelected}
                      aria-label={`${cell.code} ${cellName} (${cell.direction})`}
                      title={`${cell.code} · ${cellName} (${cell.direction})`}
                      data-testid={`devta-grid-${cell.code}`}
                      style={{
                        gridColumn: `${cell.gridPos.colStart} / span ${cell.gridPos.colSpan}`,
                        gridRow: `${cell.gridPos.rowStart} / span ${cell.gridPos.rowSpan}`,
                      }}
                      className={`flex min-h-0 min-w-0 flex-col items-center justify-center overflow-hidden rounded border px-0.5 text-[9px] leading-tight transition-all cursor-pointer sm:text-[10px] ${
                        isSelected
                          ? "border-[#D4A84B] bg-[#13382C] text-[#FAF7F2] ring-1 ring-[#D4A84B]"
                          : style.gridIdleClass
                      } ${!isMatch && !isSelected ? "opacity-25" : "opacity-100"}`}
                    >
                      <span className="font-bold">{cell.code}</span>
                      {isLargeSpan && (
                        <span
                          className={`max-w-full truncate px-0.5 text-[8px] font-medium sm:text-[9px] ${
                            isSelected ? "text-[#D4A84B]" : "opacity-90"
                          }`}
                        >
                          {cellName}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-[#56685F]">
                <span>SW (W1)</span>
                <span className="text-[#13382C]">
                  {locale === "hi" ? "दक्षिण · SOUTH" : "SOUTH"}
                </span>
                <span>SE (S1)</span>
              </div>
            </div>
          )}

          {/* Semantic Valence Legend */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#13382C]/35 bg-[#ECF5F0] px-2.5 py-1 text-[#13382C]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#13382C]" aria-hidden="true" />
              <span>{locale === "hi" ? "शुभ प्रवेश पद" : "Auspicious Entrance"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C26D2D]/40 bg-[#FDF2EC] px-2.5 py-1 text-[#C26D2D]">
              <AlertTriangle className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              <span>{locale === "hi" ? "सावधानी पद" : "Caution Pada"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A84B] bg-[#FAF2DF] px-2.5 py-1 text-[#13382C]">
              <Compass className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              <span>{locale === "hi" ? "आंतरिक मंडल" : "Mandala Core"}</span>
            </span>
          </div>
        </div>

        {/* Right / Bottom: Live Inspector Panel */}
        <aside
          aria-live="polite"
          data-testid="devta-inspector"
          className="min-w-0 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4 sm:p-5"
        >
          {/* Badges Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-[#13382C] px-2.5 py-1 text-xs font-bold text-[#FAF7F2]">
                {activeCell.code}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${activeValence.badgeClass}`}
              >
                <ValenceIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{locale === "hi" ? activeValence.labelHi : activeValence.labelEn}</span>
              </span>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full border border-[#D4A84B] bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-semibold text-[#13382C]">
              {activeCell.direction} · {locale === "hi" ? activeCell.elementHi : activeCell.elementEn}
            </span>
          </div>

          {/* Devta Title & Ring */}
          <div className="mt-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#56685F]">
              {ringLabel}
            </p>
            <h3 className="mt-0.5 font-display text-2xl font-bold text-[#13382C]">
              {activeName}{" "}
              <span className="text-base font-medium text-[#56685F]">
                ({locale === "hi" ? activeCell.nameEn : activeCell.nameHi})
              </span>
            </h3>
          </div>

          {/* Goals Chips */}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {activeCell.goals.map((goalId) => {
              const goalMeta = goalLookup.get(goalId);
              const label = goalMeta
                ? locale === "hi"
                  ? goalMeta.labelHi
                  : goalMeta.labelEn
                : goalId;
              return (
                <span
                  key={goalId}
                  className="rounded-md border border-[#E5DEC9] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-semibold text-[#3D5248]"
                >
                  {label}
                </span>
              );
            })}
          </div>

          {/* Summary, Placement Rule & Remedy */}
          <p className="mt-3 text-sm leading-relaxed text-[#3D5248]">
            {locale === "hi" ? activeCell.guideSummaryHi : activeCell.guideSummaryEn}
          </p>

          <dl className="mt-3 space-y-2.5 border-t border-[#E5DEC9] pt-3 text-xs sm:text-sm">
            <div>
              <dt className="font-bold text-[#13382C]">
                {locale === "hi" ? "स्थापना नियम:" : "Placement Rule:"}
              </dt>
              <dd className="mt-0.5 text-[#3D5248]">
                {locale === "hi" ? activeCell.placementRuleHi : activeCell.placementRuleEn}
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#C26D2D]">
                {locale === "hi" ? "बिना तोड़फोड़ उपाय:" : "Non-Demolition Remedy:"}
              </dt>
              <dd className="mt-0.5 text-[#3D5248]">
                {locale === "hi" ? activeCell.remedyHi : activeCell.remedyEn}
              </dd>
            </div>
          </dl>

          <div className="mt-3">
            <Link
              href="/guides/45-devta-energy-field-basics"
              className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-[#13382C] underline decoration-[#D4A84B] underline-offset-4 hover:text-[#C26D2D]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              <span>{locale === "hi" ? "45-देवता गाइड पढ़ें" : "Read 45-Devta Guide"}</span>
            </Link>
          </div>

          {/* Linked Modular Remedy Card */}
          {linkedProduct ? (
            <div className="mt-3 rounded-xl border border-[#D4A84B] bg-[#FFFFFF] p-3.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C26D2D]">
                    {locale === "hi" ? "संबद्ध वास्तु उपाय" : "Linked Modular Remedy"}
                  </span>
                  <h4 className="font-display text-base font-bold text-[#13382C]">
                    {locale === "hi" ? linkedProduct.nameHi : linkedProduct.nameEn}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="tabular-nums block text-[11px] text-[#56685F] line-through">
                    ₹{linkedProduct.mrpInr.toLocaleString("en-IN")}
                  </span>
                  <span className="tabular-nums font-display text-xl font-bold text-[#C26D2D]">
                    ₹{linkedProduct.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-[#13382C]">
                <span className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FAF7F2] px-2 py-0.5 font-medium">
                  <Shield className="h-3 w-3 text-[#13382C]" aria-hidden="true" />
                  {linkedProduct.puritySpec}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FAF7F2] px-2 py-0.5 font-medium tabular-nums">
                  <Scale className="h-3 w-3 text-[#C26D2D]" aria-hidden="true" />
                  {linkedProduct.dimensions} · {linkedProduct.weightLabel}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => addToCart(linkedProduct.id, true)}
                  data-testid="inspector-add-remedy"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#13382C] px-3.5 text-xs font-bold text-[#FAF7F2] transition-colors hover:bg-[#1E4D3E] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
                  <span>{locale === "hi" ? "उपाय जोड़ें" : "Add Remedy"}</span>
                </button>
                <Link
                  href={`/shop/product/${linkedProduct.slug}`}
                  data-testid="inspector-view-product"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 text-xs font-semibold text-[#13382C] transition-colors hover:border-[#C26D2D]"
                >
                  <span>{locale === "hi" ? "उत्पाद देखें" : "View Product"}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-3.5">
              <p className="text-xs text-[#3D5248]">
                {locale === "hi"
                  ? "इस देव पद के लिए व्यक्तिगत नक्शा समीक्षा अनुशंसित है।"
                  : "Request a floor-plan check from Manish Gupta (Jodhpur) for exact degree alignment."}
              </p>
              <button
                type="button"
                onClick={() =>
                  openInquiry(
                    `${activeCell.code} (${activeCell.nameEn}) Guidance`,
                    `Requesting placement review for ${activeCell.code} (${activeCell.nameEn}) in ${activeCell.direction}.`,
                  )
                }
                className="mt-2.5 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#13382C] px-4 text-xs font-bold text-[#FAF7F2] hover:bg-[#1E4D3E] cursor-pointer"
              >
                <span>{locale === "hi" ? "परामर्श पूछें" : "Ask Practitioner"}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D4A84B]" aria-hidden="true" />
              </button>
            </div>
          )}
        </aside>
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
