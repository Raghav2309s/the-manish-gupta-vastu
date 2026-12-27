"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Compass,
  Factory,
  Home,
  Info,
  Map as MapIcon,
  Plus,
  RotateCcw,
  Ruler,
  Sparkles,
} from "lucide-react";
import {
  calculateAyadiShadvarga,
  calculateNumerology,
  calculateUniversalNumerologyCycle,
  evaluateFacingAlignment,
  evaluateZoneColor,
  HOME_CHECKLIST_QUESTIONS,
  PANCH_TATVA_META,
  scoreHomeVastuChecklist,
  VASTU_16_ZONES,
  VASTU_8_DIRECTIONS,
  type DimensionUnit,
  type HomeChecklistAnswers,
  type PanchTatva,
  type RoomType,
  type Vastu8Direction,
  type VastuZone,
} from "@/lib/vastu-math";
import { REMEDY_PRODUCTS } from "@/data/catalog";
import {
  CALCULATOR_DISCLAIMERS,
  type CalculatorDisclaimerKey,
} from "@/data/disclaimers-checklists";
import { useApp } from "@/components/AppProvider";
import { useClientReferenceDate } from "@/lib/use-client-date";

const DEFAULT_ANSWERS: HomeChecklistAnswers = {
  mainEntrance: "NE",
  kitchen: "SE",
  masterBedroom: "SW",
  mandir: "NE",
  toilets: "NW",
  undergroundTank: "N",
  overheadTank: "SW",
  staircase: "S",
};

const ROOM_TYPES: RoomType[] = ["Bedroom", "Kitchen", "Toilet", "Mandir", "Office"];
const ROOM_TYPE_LABELS_HI: Record<RoomType, string> = {
  Bedroom: "बेडरूम",
  Kitchen: "रसोई",
  Toilet: "शौचालय",
  Mandir: "पूजा घर",
  Office: "ऑफिस / केबिन",
};

type ProjectSpaceType = "home" | "office" | "plot" | "factory";

const PROJECT_TYPE_CHIPS: {
  id: ProjectSpaceType;
  labelEn: string;
  labelHi: string;
  presetAnswers: HomeChecklistAnswers;
}[] = [
  {
    id: "home",
    labelEn: "Home / Residence",
    labelHi: "घर / आवास",
    presetAnswers: DEFAULT_ANSWERS,
  },
  {
    id: "office",
    labelEn: "Shop / Office",
    labelHi: "दुकान / ऑफिस",
    presetAnswers: {
      mainEntrance: "N",
      kitchen: "SE",
      masterBedroom: "SW",
      mandir: "NE",
      toilets: "NW",
      undergroundTank: "NE",
      overheadTank: "S",
      staircase: "W",
    },
  },
  {
    id: "plot",
    labelEn: "Plot / Land",
    labelHi: "प्लॉट / भूमि",
    presetAnswers: {
      mainEntrance: "E",
      kitchen: "SE",
      masterBedroom: "S",
      mandir: "NE",
      toilets: "W",
      undergroundTank: "NE",
      overheadTank: "SW",
      staircase: "S",
    },
  },
  {
    id: "factory",
    labelEn: "Factory / Industrial",
    labelHi: "फैक्ट्री / उद्योग",
    presetAnswers: {
      mainEntrance: "E",
      kitchen: "SE",
      masterBedroom: "SW",
      mandir: "NE",
      toilets: "NW",
      undergroundTank: "N",
      overheadTank: "SW",
      staircase: "W",
    },
  },
];

const SEVERE_EXAMPLE_ANSWERS: HomeChecklistAnswers = {
  mainEntrance: "SW",
  kitchen: "NE",
  masterBedroom: "NE",
  mandir: "S",
  toilets: "NE",
  undergroundTank: "SW",
  overheadTank: "NE",
  staircase: "NE",
};

const COMPASS_8_CARDS: { dir: (typeof VASTU_8_DIRECTIONS)[number]; en: string; hi: string }[] = [
  { dir: "N", en: "North", hi: "उत्तर" },
  { dir: "NE", en: "North-East", hi: "ईशान" },
  { dir: "E", en: "East", hi: "पूर्व" },
  { dir: "SE", en: "South-East", hi: "आग्नेय" },
  { dir: "S", en: "South", hi: "दक्षिण" },
  { dir: "SW", en: "South-West", hi: "नैऋत्य" },
  { dir: "W", en: "West", hi: "पश्चिम" },
  { dir: "NW", en: "North-West", hi: "वायव्य" },
];

function CalculatorMethodologyNote({
  disclaimerKey,
  testId,
  locale,
}: {
  disclaimerKey: CalculatorDisclaimerKey;
  testId: string;
  locale: "en" | "hi";
}) {
  const item = CALCULATOR_DISCLAIMERS[disclaimerKey];
  return (
    <div
      data-testid={testId}
      className="mt-6 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4 text-xs leading-relaxed text-[#55443B]"
    >
      <div className="flex items-start gap-2.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6E1D1B]" aria-hidden="true" />
        <div className="space-y-1">
          <p>
            <strong className="text-[#23150F]">
              {locale === "hi" ? "पद्धति:" : "Methodology:"}
            </strong>{" "}
            {locale === "hi" ? item.methodologyHi : item.methodologyEn}
          </p>
          <p>
            <strong className="text-[#6E1D1B]">
              {locale === "hi" ? "सीमा:" : "Limitation:"}
            </strong>{" "}
            {locale === "hi" ? item.limitationHi : item.limitationEn}
          </p>
        </div>
      </div>
    </div>
  );
}

function ShowResultActionBar({
  isHindi,
  confirmed,
  onTrigger,
}: {
  isHindi: boolean;
  confirmed: boolean;
  onTrigger: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD3] pt-4">
      <button
        type="button"
        onClick={onTrigger}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-[#6E1D1B] px-5 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] cursor-pointer"
      >
        <span>{isHindi ? "परिणाम देखें" : "Show result"}</span>
        <ArrowRight className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
      </button>
      {confirmed && (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E1D1B]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isHindi ? "परिणाम अद्यतन" : "Result updated"}</span>
        </span>
      )}
    </div>
  );
}

export function CalculatorsSuite({ initialZone = "NE" }: { initialZone?: VastuZone }) {
  const { locale, addToCart, openInquiry } = useApp();
  const isHindi = locale === "hi";
  const [activeFlash, setActiveFlash] = useState<string | null>(null);

  const zoneResultRef = useRef<HTMLDivElement | null>(null);
  const ayadiResultRef = useRef<HTMLDivElement | null>(null);
  const scorerResultRef = useRef<HTMLDivElement | null>(null);
  const numResultRef = useRef<HTMLDivElement | null>(null);
  const facingResultRef = useRef<HTMLDivElement | null>(null);

  const revealResultPanel = (key: string, ref: React.RefObject<HTMLDivElement | null>) => {
    setActiveFlash(key);
    ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  // 1. Zone Color & Element State
  const [room, setRoom] = useState<RoomType>("Toilet");
  const [zone, setZone] = useState<VastuZone>(initialZone);
  const [zoneGridMode, setZoneGridMode] = useState<"8" | "16">(
    (VASTU_8_DIRECTIONS as readonly string[]).includes(initialZone) ? "8" : "16",
  );
  const zoneResult = useMemo(() => evaluateZoneColor(room, zone), [room, zone]);

  // 2. Ayadi Shadvarga State
  const [lengthInput, setLengthInput] = useState("24");
  const [widthInput, setWidthInput] = useState("18");
  const [unit, setUnit] = useState<DimensionUnit>("feet");
  const ayadiResult = useMemo(() => {
    const l = parseFloat(lengthInput);
    const w = parseFloat(widthInput);
    return calculateAyadiShadvarga(Number.isFinite(l) ? l : 0, Number.isFinite(w) ? w : 0, unit);
  }, [lengthInput, widthInput, unit]);

  // 3. 60-Second Home Vastu Scorer State
  const [projectType, setProjectType] = useState<ProjectSpaceType>("home");
  const [answers, setAnswers] = useState<HomeChecklistAnswers>(DEFAULT_ANSWERS);
  const homeScoreResult = useMemo(() => scoreHomeVastuChecklist(answers), [answers]);

  // 4. Moolank & Bhagyank + Universal Cycle State ([P1-05] useClientReferenceDate preserved)
  const [dob, setDob] = useState("1985-08-28");
  const referenceDate = useClientReferenceDate();
  const parsedDob = useMemo(() => {
    const parts = dob.split("-").map(Number);
    return {
      year: Number.isFinite(parts[0]) && parts[0] > 0 ? parts[0] : 1990,
      month: Number.isFinite(parts[1]) && parts[1] >= 1 && parts[1] <= 12 ? parts[1] : 1,
      day: Number.isFinite(parts[2]) && parts[2] >= 1 && parts[2] <= 31 ? parts[2] : 1,
    };
  }, [dob]);

  const numerologyResult = useMemo(
    () => calculateNumerology(parsedDob.day, parsedDob.month, parsedDob.year),
    [parsedDob],
  );

  const universalCycle = useMemo(
    () => calculateUniversalNumerologyCycle(referenceDate, parsedDob.day, parsedDob.month),
    [referenceDate, parsedDob],
  );

  // 5. Universal vs Personal Entrance Facing State
  const [entranceFacing, setEntranceFacing] = useState<Vastu8Direction>("E");
  const [facingOverlayDob, setFacingOverlayDob] = useState(true);
  const facingEval = useMemo(
    () =>
      facingOverlayDob
        ? evaluateFacingAlignment(
            entranceFacing,
            numerologyResult.moolank,
            numerologyResult.bhagyank,
          )
        : evaluateFacingAlignment(entranceFacing),
    [entranceFacing, facingOverlayDob, numerologyResult.moolank, numerologyResult.bhagyank],
  );

  const productById = (id: string) => REMEDY_PRODUCTS.find((p) => p.id === id);

  return (
    <div className="space-y-12">
      {/* 1. Vastu Zone Color & Element Calculator — 2-Column Split Card */}
      <section
        id="zone-color"
        data-testid="calc-zone-color"
        className="editorial-surface rounded-[4px] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Compass className="h-5 w-5 text-[#6E1D1B]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#23150F]">
            {isHindi
              ? "1. वास्तु ज़ोन रंग और पंच तत्व कैलकुलेटर"
              : "1. Vastu Zone Color & 16-Zone Element Calculator"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#55443B]">
          {isHindi
            ? "अपने कमरे और 16 में से किसी भी दिशा ज़ोन को चुनें और संतुलित रंग तथा बिना तोड़फोड़ उपाय देखें।"
            : "Map any Room Type across all 16 Vastu compass zones to inspect its governing Panch Tatva, balanced paint colors, and anti-element conflicts."}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          {/* Left: Inputs + Maroon Show Result */}
          <div className="flex flex-col justify-between space-y-5 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-[#23150F]">
                  {isHindi ? "कमरे का प्रकार" : "Room Type"}
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ROOM_TYPES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRoom(r)}
                      data-testid={`zone-room-${r}`}
                      aria-pressed={room === r}
                      className={`min-h-11 rounded-[4px] border px-3.5 text-sm font-semibold cursor-pointer ${
                        room === r
                          ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                          : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                      }`}
                    >
                      {isHindi ? ROOM_TYPE_LABELS_HI[r] : r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="block text-sm font-semibold text-[#23150F]">
                    {zoneGridMode === "8"
                      ? isHindi
                        ? "8 मुख्य दिशा चुनें"
                        : "8 Primary Directions"
                      : isHindi
                        ? "16 वास्तु ज़ोन चुनें"
                        : "16 Vastu Compass Zone"}
                  </span>
                  <div className="inline-flex rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-0.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setZoneGridMode("8")}
                      data-testid="zone-mode-8"
                      aria-pressed={zoneGridMode === "8"}
                      className={`min-h-11 rounded-md px-3 cursor-pointer ${
                        zoneGridMode === "8" ? "bg-[#6E1D1B] text-[#FAF8F5]" : "text-[#23150F]"
                      }`}
                    >
                      8-Dir
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoneGridMode("16")}
                      data-testid="zone-mode-16"
                      aria-pressed={zoneGridMode === "16"}
                      className={`min-h-11 rounded-md px-3 cursor-pointer ${
                        zoneGridMode === "16" ? "bg-[#6E1D1B] text-[#FAF8F5]" : "text-[#23150F]"
                      }`}
                    >
                      16-Zone
                    </button>
                  </div>
                </div>

                {zoneGridMode === "8" ? (
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {COMPASS_8_CARDS.map((card) => (
                      <button
                        key={card.dir}
                        type="button"
                        onClick={() => setZone(card.dir)}
                        data-testid={`zone-dir-${card.dir}`}
                        aria-pressed={zone === card.dir}
                        className={`min-h-11 rounded-[4px] border px-2.5 py-2 text-left text-xs font-bold cursor-pointer ${
                          zone === card.dir
                            ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                            : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                        }`}
                      >
                        <span className="block text-sm">{card.dir}</span>
                        <span className="block text-[11px] font-medium opacity-90">
                          {isHindi ? card.hi : card.en}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-8">
                    {VASTU_16_ZONES.map((z) => (
                      <button
                        key={z}
                        type="button"
                        onClick={() => setZone(z)}
                        data-testid={`zone-dir-${z}`}
                        aria-pressed={zone === z}
                        className={`min-h-11 rounded-[4px] border text-xs font-bold cursor-pointer ${
                          zone === z
                            ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                            : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                        }`}
                      >
                        {z}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <ShowResultActionBar
              isHindi={isHindi}
              confirmed={activeFlash === "zone"}
              onTrigger={() => revealResultPanel("zone", zoneResultRef)}
            />
          </div>

          {/* Right: Live Computed Result Panel */}
          <div
            ref={zoneResultRef}
            aria-live="polite"
            data-testid="zone-color-result"
            className="flex flex-col justify-between rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-5 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md border border-[#C8A25A]/60 bg-[#FAF8F5] px-2.5 py-1 text-xs font-bold text-[#23150F]">
                  {isHindi ? zoneResult.elementHi : `${zoneResult.element} Element (${zone})`}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 text-xs font-bold ${
                    zoneResult.status === "ideal"
                      ? "bg-[#23150F] text-[#C8A25A]"
                      : zoneResult.status === "conflict"
                        ? "bg-[#6E1D1B] text-[#FAF8F5]"
                        : "bg-[#C8A25A] text-[#23150F]"
                  }`}
                >
                  {zoneResult.status === "conflict" ? (
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {zoneResult.status === "ideal"
                    ? isHindi
                      ? "संतुलित"
                      : "Balanced"
                    : zoneResult.status === "conflict"
                      ? isHindi
                        ? "तत्व टकराव"
                        : "Anti-Element Conflict"
                      : isHindi
                        ? "मध्यम"
                        : "Moderate"}
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-xl font-bold text-[#23150F]">
                {isHindi ? zoneResult.conflictTitleHi : zoneResult.conflictTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55443B]">
                {isHindi ? zoneResult.remedyHi : zoneResult.remedy}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3.5">
                  <p className="text-xs font-bold text-[#23150F]">
                    {isHindi ? "संतुलित रंग" : "Balanced Colors"}
                  </p>
                  <p className="mt-1 text-xs text-[#55443B]">
                    {(isHindi ? zoneResult.balancedColorsHi : zoneResult.balancedColors).join(", ")}
                  </p>
                </div>
                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3.5">
                  <p className="text-xs font-bold text-[#6E1D1B]">
                    {isHindi ? "वर्जित रंग" : "Avoid Colors"}
                  </p>
                  <p className="mt-1 text-xs text-[#55443B]">{zoneResult.avoidColors.join(", ")}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E6DFD3] pt-4">
              {zoneResult.recommendedProductIds.map((pid) => {
                const prod = productById(pid);
                if (!prod) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => addToCart(pid, true)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-[#23150F] px-3.5 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#311E16] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#C8A25A]" />
                    <span>
                      {isHindi ? prod.nameHi : prod.nameEn} (₹{prod.priceInr.toLocaleString("en-IN")})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <CalculatorMethodologyNote
          disclaimerKey="zone-color"
          testId="disclaimer-zone-color"
          locale={locale}
        />
      </section>

      {/* 2. Ayadi Shadvarga Dimension Calculator — 2-Column Split Card */}
      <section
        id="ayadi"
        data-testid="calc-ayadi"
        className="editorial-surface rounded-[4px] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Ruler className="h-5 w-5 text-[#6E1D1B]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#23150F]">
            {isHindi
              ? "2. आयादि षड्वर्ग आयाम (हस्त) कैलकुलेटर"
              : "2. Ayadi Shadvarga Dimension Calculator"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#55443B]">
          {isHindi
            ? "1 हस्त = 18 इंच (1.5 फीट)। क्षेत्रफल A के आधार पर आय, व्यय, ऋक्ष/नक्षत्र, योनि, वार और तिथि की गणना।"
            : "Converts plot or room dimensions into traditional Hastas (1 Hasta = 18 inches) and evaluates the six classical Ayadi modular formulas on Area A."}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* Left: Inputs + Maroon Show Result */}
          <div className="flex flex-col justify-between space-y-4 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5">
            <div className="space-y-4">
              <div>
                <label htmlFor="ayadi-unit" className="block text-sm font-semibold text-[#23150F]">
                  {isHindi ? "मापन इकाई" : "Measurement Unit"}
                </label>
                <select
                  id="ayadi-unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as DimensionUnit)}
                  className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3 text-sm font-medium text-[#23150F]"
                >
                  <option value="feet">
                    {isHindi ? "फीट (1 हस्त = 1.5 फीट)" : "Feet (ft · 1 Hasta = 1.5 ft)"}
                  </option>
                  <option value="inches">
                    {isHindi ? "इंच (1 हस्त = 18 इंच)" : "Inches (in · 1 Hasta = 18 in)"}
                  </option>
                  <option value="hastas">
                    {isHindi ? "पारंपरिक हस्त (Cubits)" : "Traditional Hastas (Cubits)"}
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ayadi-length" className="block text-sm font-semibold text-[#23150F]">
                    {isHindi ? "लंबाई" : "Length"}
                  </label>
                  <input
                    id="ayadi-length"
                    data-testid="ayadi-length"
                    type="number"
                    min={1}
                    step="any"
                    value={lengthInput}
                    onChange={(e) => setLengthInput(e.target.value)}
                    className="tabular-nums mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3 text-sm text-[#23150F]"
                  />
                </div>
                <div>
                  <label htmlFor="ayadi-width" className="block text-sm font-semibold text-[#23150F]">
                    {isHindi ? "चौड़ाई" : "Width"}
                  </label>
                  <input
                    id="ayadi-width"
                    data-testid="ayadi-width"
                    type="number"
                    min={1}
                    step="any"
                    value={widthInput}
                    onChange={(e) => setWidthInput(e.target.value)}
                    className="tabular-nums mt-1.5 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3 text-sm text-[#23150F]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-testid="ayadi-load-example"
                  onClick={() => {
                    setUnit("feet");
                    setLengthInput("15");
                    setWidthInput("12");
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-[#C8A25A]/60 bg-[#FFFFFF] px-3 text-xs font-bold text-[#23150F] hover:border-[#6E1D1B] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
                  <span>{isHindi ? "उदाहरण (15×12 ft)" : "Load Example (15×12 ft)"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUnit("hastas");
                    setLengthInput("9");
                    setWidthInput("7");
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#23150F] hover:border-[#6E1D1B] cursor-pointer"
                >
                  <span>{isHindi ? "शुभ हस्त (9×7)" : "Auspicious (9×7 Hastas)"}</span>
                </button>
              </div>
            </div>

            <ShowResultActionBar
              isHindi={isHindi}
              confirmed={activeFlash === "ayadi"}
              onTrigger={() => revealResultPanel("ayadi", ayadiResultRef)}
            />
          </div>

          {/* Right: Live Computed Result Panel */}
          <div
            ref={ayadiResultRef}
            className="rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-5 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DFD3] pb-3 text-xs">
              <span className="tabular-nums font-bold text-[#23150F]">
                {ayadiResult.lengthHastas} × {ayadiResult.widthHastas} Hastas (Area A = {ayadiResult.areaSqHastas} sq. Hastas)
              </span>
              <span
                className={`rounded-[4px] px-2.5 py-0.5 font-bold ${
                  ayadiResult.overallStatus === "auspicious"
                    ? "bg-[#23150F] text-[#C8A25A]"
                    : ayadiResult.overallStatus === "mixed"
                      ? "bg-[#C8A25A] text-[#23150F]"
                      : "bg-[#6E1D1B] text-[#FAF8F5]"
                }`}
              >
                {ayadiResult.overallStatus === "auspicious"
                  ? isHindi
                    ? "शुभ अनुपात"
                    : "Auspicious Proportion"
                  : ayadiResult.overallStatus === "mixed"
                    ? isHindi
                      ? "मध्यम संतुलन"
                      : "Mixed Balance"
                    : isHindi
                      ? "संतुलन आवश्यक"
                      : "Tuning Advised"}
              </span>
            </div>

            <div
              aria-live="polite"
              data-testid="ayadi-results"
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                <p className="text-xs font-semibold text-[#6E5B50]">Aya (Income · mod 12)</p>
                <p data-testid="ayadi-aya" className="tabular-nums mt-1 font-display text-2xl font-bold text-[#23150F]">
                  {ayadiResult.aya}
                </p>
                <p className="mt-1 text-xs text-[#55443B]">
                  {ayadiResult.ayaExceedsVyaya ? "Aya > Vyaya (Prosperous)" : "Needs Aya > Vyaya tuning"}
                </p>
              </div>

              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                <p className="text-xs font-semibold text-[#6E5B50]">Vyaya (Expenditure · mod 10)</p>
                <p data-testid="ayadi-vyaya" className="tabular-nums mt-1 font-display text-2xl font-bold text-[#6E1D1B]">
                  {ayadiResult.vyaya}
                </p>
                <p className="mt-1 text-xs text-[#55443B]">Optimal when Aya exceeds Vyaya</p>
              </div>

              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                <p className="text-xs font-semibold text-[#6E5B50]">Yoni (Orientation · mod 8)</p>
                <p data-testid="ayadi-yoni" className="tabular-nums mt-1 font-display text-2xl font-bold text-[#23150F]">
                  {ayadiResult.yoni}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#55443B]">
                  {ayadiResult.yoniName} · {ayadiResult.yoniAuspicious ? "Auspicious Odd" : "Even"}
                </p>
              </div>

              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                <p className="text-xs font-semibold text-[#6E5B50]">Riksh / Nakshatra (mod 27)</p>
                <p className="tabular-nums mt-1 font-display text-xl font-bold text-[#23150F]">
                  {ayadiResult.riksh} · {ayadiResult.nakshatraName}
                </p>
              </div>

              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                <p className="text-xs font-semibold text-[#6E5B50]">Vara (Weekday · mod 7)</p>
                <p className="tabular-nums mt-1 font-display text-xl font-bold text-[#23150F]">
                  {ayadiResult.vara} · {ayadiResult.varaName}
                </p>
              </div>

              <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4">
                <p className="text-xs font-semibold text-[#6E5B50]">Tithi (Lunar Day · mod 30)</p>
                <p className="tabular-nums mt-1 font-display text-xl font-bold text-[#23150F]">
                  {ayadiResult.tithi}
                </p>
              </div>
            </div>
          </div>
        </div>

        <CalculatorMethodologyNote
          disclaimerKey="ayadi"
          testId="disclaimer-ayadi"
          locale={locale}
        />
      </section>

      {/* 3. 60-Second Home Vastu Bar Chart Scorer — 2-Column Split Card */}
      <section
        id="home-scorer"
        data-testid="calc-home-scorer"
        className="editorial-surface rounded-[4px] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <BarChart3 className="h-5 w-5 text-[#6E1D1B]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#23150F]">
            {isHindi
              ? "3. 60-सेकंड गृह वास्तु बार चार्ट स्कोरर"
              : "3. 60-Second Home Vastu Bar Chart Scorer"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#55443B]">
          {isHindi
            ? "8 प्रमुख स्थानों की दिशा चुनें (+12.5 आदर्श, +6 मध्यम, 0 गंभीर दोष) और तुरंत 5-तत्व चार्ट देखें।"
            : "Score 8 core locations (+12.5 ideal, +6 neutral, 0 severe defect) to generate your live 5-Element Bar Chart and non-demolition action list."}
        </p>

        {/* Project Type Chips + Load Example Presets */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Project space type" className="flex flex-wrap gap-2">
            {PROJECT_TYPE_CHIPS.map((pt) => {
              const Icon =
                pt.id === "home"
                  ? Home
                  : pt.id === "office"
                    ? Building2
                    : pt.id === "plot"
                      ? MapIcon
                      : Factory;
              const active = projectType === pt.id;
              return (
                <button
                  key={pt.id}
                  type="button"
                  data-testid={`scorer-project-${pt.id}`}
                  aria-pressed={active}
                  onClick={() => {
                    setProjectType(pt.id);
                    setAnswers(pt.presetAnswers);
                  }}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border px-3.5 text-xs font-bold cursor-pointer ${
                    active
                      ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                      : "border-[#E6DFD3] bg-[#FAF8F5] text-[#23150F] hover:border-[#6E1D1B]"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? "text-[#C8A25A]" : "text-[#6E1D1B]"}`} aria-hidden="true" />
                  <span>{isHindi ? pt.labelHi : pt.labelEn}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="scorer-load-example"
              onClick={() => setAnswers(SEVERE_EXAMPLE_ANSWERS)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-[#C8A25A]/60 bg-[#FAF8F5] px-3 text-xs font-bold text-[#23150F] hover:border-[#6E1D1B] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
              <span>{isHindi ? "दोष उदाहरण लोड करें" : "Load Example (Defects)"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const activeChip = PROJECT_TYPE_CHIPS.find((p) => p.id === projectType);
                setAnswers(activeChip ? activeChip.presetAnswers : DEFAULT_ANSWERS);
              }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#6E5B50] hover:text-[#23150F] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHindi ? "रीसेट" : "Reset"}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          {/* Left: 8 Room Inputs + Maroon Show Result */}
          <div className="flex flex-col justify-between space-y-5 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {HOME_CHECKLIST_QUESTIONS.map((q) => {
                const qResult = homeScoreResult.questionScores.find((r) => r.key === q.key)!;
                return (
                  <div key={q.key} className="rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor={`scorer-${q.key}`} className="text-sm font-bold text-[#23150F]">
                        {isHindi ? q.labelHi : q.labelEn}
                      </label>
                      <span
                        className={`tabular-nums rounded-md px-2 py-0.5 text-xs font-bold ${
                          qResult.points === 12.5
                            ? "bg-[#23150F] text-[#C8A25A]"
                            : qResult.points === 6
                              ? "bg-[#C8A25A] text-[#23150F]"
                              : "bg-[#6E1D1B] text-[#FAF8F5]"
                        }`}
                      >
                        +{qResult.points}
                      </span>
                    </div>
                    <select
                      id={`scorer-${q.key}`}
                      data-testid={`scorer-select-${q.key}`}
                      value={answers[q.key]}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.key]: e.target.value as (typeof VASTU_8_DIRECTIONS)[number],
                        }))
                      }
                      className="mt-2 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3 text-sm font-medium text-[#23150F]"
                    >
                      {VASTU_8_DIRECTIONS.map((dir) => (
                        <option key={dir} value={dir}>
                          {dir}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>

            <ShowResultActionBar
              isHindi={isHindi}
              confirmed={activeFlash === "scorer"}
              onTrigger={() => revealResultPanel("scorer", scorerResultRef)}
            />
          </div>

          {/* Right: Live Computed Result Panel */}
          <div
            ref={scorerResultRef}
            aria-live="polite"
            data-testid="home-scorer-output"
            className="flex flex-col justify-between rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-5 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#6E5B50]">
                    {isHindi ? "कुल वास्तु स्कोर" : "Total Vastu Score"}
                  </p>
                  <p data-testid="home-total-score" className="tabular-nums font-display text-4xl font-bold text-[#23150F]">
                    {homeScoreResult.totalScore} / 100
                  </p>
                </div>
                <span className="rounded-[4px] bg-[#23150F] px-3 py-1 text-xs font-bold text-[#C8A25A]">
                  {isHindi ? homeScoreResult.gradeHi : homeScoreResult.grade}
                </span>
              </div>

              {/* 5-Element Bar Chart */}
              <div className="mt-5 space-y-3">
                <p className="text-xs font-bold text-[#23150F]">
                  {isHindi ? "पंच तत्व संतुलन चार्ट" : "Panch Tatva 5-Element Balance"}
                </p>
                {(Object.keys(PANCH_TATVA_META) as PanchTatva[]).map((el) => {
                  const pct = homeScoreResult.elementPercentages[el];
                  const meta = PANCH_TATVA_META[el];
                  return (
                    <div key={el}>
                      <div className="mb-1 flex justify-between text-xs font-semibold text-[#23150F]">
                        <span>{isHindi ? meta.elementHi : el}</span>
                        <span className="tabular-nums">{pct}%</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5]">
                        <div
                          className="h-full rounded-[4px] transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: meta.colorSwatchHex }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-[#E6DFD3] pt-4">
              {homeScoreResult.severeCount > 0 ? (
                <p className="mb-3 text-xs font-semibold text-[#6E1D1B]">
                  {isHindi
                    ? `${homeScoreResult.severeCount} गंभीर दिशा दोष मिले — बिना तोड़फोड़ संतुलन संभव।`
                    : `${homeScoreResult.severeCount} severe directional clash(es) detected — remediable without demolition.`}
                </p>
              ) : (
                <p className="mb-3 text-xs font-semibold text-[#23150F]">
                  {isHindi
                    ? "आपके 8-बिंदु स्कैन में कोई गंभीर दिशा दोष नहीं मिला।"
                    : "No severe directional defects detected in your 8-point scan."}
                </p>
              )}
              <button
                type="button"
                onClick={() =>
                  openInquiry(
                    "60-Second Home Vastu Report & Remedies",
                    [
                      `Total Score: ${homeScoreResult.totalScore}/100 (${homeScoreResult.grade})`,
                      ...homeScoreResult.questionScores.map(
                        (q) => `- ${q.labelEn}: ${q.selected} (+${q.points})`,
                      ),
                    ].join("\n"),
                  )
                }
                className="inline-flex min-h-11 w-full items-center justify-center rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#7A1F1D] cursor-pointer"
              >
                {isHindi
                  ? "रिपोर्ट सारांश व परामर्श सलाह प्राप्त करें"
                  : "Get Report Summary & Consultation CTA"}
              </button>
            </div>
          </div>
        </div>

        <CalculatorMethodologyNote
          disclaimerKey="home-scorer"
          testId="disclaimer-home-scorer"
          locale={locale}
        />
      </section>

      {/* 4. Moolank (Psychic Number) & Bhagyank Calculator — 2-Column Split Card */}
      <section
        id="numerology"
        data-testid="calc-numerology"
        className="editorial-surface rounded-[4px] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#6E1D1B]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#23150F]">
            {isHindi
              ? "4. मूलांक और भाग्यांक अंक ज्योतिष कैलकुलेटर"
              : "4. Moolank (Psychic Number) & Bhagyank Calculator"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#55443B]">
          {isHindi
            ? "अपनी जन्मतिथि दर्ज करें और मूलांक, भाग्यांक, स्वामी ग्रह, शुभ मकान दिशा और उपयुक्त उपाय जानें।"
            : "Enter your full Date of Birth to compute your Moolank (birth day root) and Bhagyank (destiny sum), ruling planets, favorable house facing, and supportive colors."}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* Left: DOB Input + Universal Year Summary + Maroon Show Result */}
          <div className="flex flex-col justify-between space-y-4 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5">
            <div>
              <label htmlFor="numerology-dob" className="block text-sm font-semibold text-[#23150F]">
                {isHindi ? "जन्मतिथि (DD / MM / YYYY)" : "Date of Birth (DD / MM / YYYY)"}
              </label>
              <input
                id="numerology-dob"
                data-testid="numerology-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="tabular-nums mt-2 min-h-11 w-full rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3 text-sm font-medium text-[#23150F]"
              />
              <div className="mt-3.5 rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-3.5 text-xs text-[#55443B]">
                <p className="font-bold text-[#23150F]">
                  {isHindi
                    ? `सार्वभौमिक वर्ष ${universalCycle.referenceYear}: अंक ${universalCycle.universalYear} · व्यक्तिगत वर्ष: ${universalCycle.personalYear}`
                    : `Universal Year ${universalCycle.referenceYear}: ${universalCycle.universalYear} · Personal Year: ${universalCycle.personalYear}`}
                </p>
                <p className="mt-1 leading-relaxed">
                  {isHindi
                    ? universalCycle.alignmentNoteHi
                    : universalCycle.alignmentNoteEn}
                </p>
              </div>
            </div>

            <ShowResultActionBar
              isHindi={isHindi}
              confirmed={activeFlash === "numerology"}
              onTrigger={() => revealResultPanel("numerology", numResultRef)}
            />
          </div>

          {/* Right: Live Computed Moolank & Bhagyank Result Panel */}
          <div
            ref={numResultRef}
            className="grid gap-4 rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-5 sm:grid-cols-2 sm:p-6"
          >
            <div
              data-testid="numerology-moolank-card"
              className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold text-[#6E5B50]">
                  {isHindi ? "मूलांक (जन्म मूल)" : "Moolank (Root)"}
                </span>
                <span data-testid="moolank-value" className="tabular-nums font-display text-3xl font-bold text-[#6E1D1B]">
                  {numerologyResult.moolank}
                </span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-[#23150F]">
                {isHindi
                  ? numerologyResult.moolankProfile.planetHi
                  : numerologyResult.moolankProfile.planetEn}
              </p>
              <dl className="mt-3 space-y-1.5 text-xs text-[#55443B]">
                <div>
                  <dt className="inline font-semibold text-[#23150F]">
                    {isHindi ? "वास्तु-सम्मत मुख्य द्वार: " : "Vastu-Safe Entrance: "}
                  </dt>
                  <dd className="inline">{numerologyResult.moolankProfile.favorableDirections.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#23150F]">
                    {isHindi ? "व्यक्तिगत केबिन/ज़ोन: " : "Personal Cabin/Zone: "}
                  </dt>
                  <dd className="inline">
                    {isHindi
                      ? numerologyResult.moolankProfile.personalZoneFocusHi
                      : numerologyResult.moolankProfile.personalZoneFocusEn}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#23150F]">
                    {isHindi ? "सहायक रंग: " : "Supportive Colors: "}
                  </dt>
                  <dd className="inline">{numerologyResult.moolankProfile.luckyColors.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#23150F]">
                    {isHindi ? "सुझावित आधार: " : "Recommended: "}
                  </dt>
                  <dd className="inline">{numerologyResult.moolankProfile.remedyItem}</dd>
                </div>
              </dl>
            </div>

            <div
              data-testid="numerology-bhagyank-card"
              className="flex flex-col justify-between rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5"
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-[#6E5B50]">
                    {isHindi ? "भाग्यांक (भाग्य योग)" : "Bhagyank (Destiny)"}
                  </span>
                  <span data-testid="bhagyank-value" className="tabular-nums font-display text-3xl font-bold text-[#23150F]">
                    {numerologyResult.bhagyank}
                  </span>
                </div>
                <p className="mt-2 font-display text-lg font-bold text-[#23150F]">
                  {isHindi
                    ? numerologyResult.bhagyankProfile.planetHi
                    : numerologyResult.bhagyankProfile.planetEn}
                </p>
                <dl className="mt-3 space-y-1.5 text-xs text-[#55443B]">
                  <div>
                    <dt className="inline font-semibold text-[#23150F]">
                      {isHindi ? "वास्तु-सम्मत प्रवेश: " : "Vastu-Safe Entrance: "}
                    </dt>
                    <dd className="inline">{numerologyResult.bhagyankProfile.favorableDirections.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#23150F]">
                      {isHindi ? "व्यक्तिगत कार्य-ज़ोन: " : "Personal Zone Focus: "}
                    </dt>
                    <dd className="inline">
                      {isHindi
                        ? numerologyResult.bhagyankProfile.personalZoneFocusHi
                        : numerologyResult.bhagyankProfile.personalZoneFocusEn}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#23150F]">
                      {isHindi ? "सहायक रंग: " : "Supportive Colors: "}
                    </dt>
                    <dd className="inline">{numerologyResult.bhagyankProfile.luckyColors.join(", ")}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {numerologyResult.bhagyankProfile.recommendedProductIds.map((pid) => {
                  const prod = productById(pid);
                  if (!prod) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => addToCart(pid, true)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-[4px] bg-[#23150F] px-3 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#311E16] cursor-pointer"
                    >
                      <Plus className="h-3 w-3 text-[#C8A25A]" />
                      <span>{isHindi ? prod.nameHi : prod.nameEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <CalculatorMethodologyNote
          disclaimerKey="numerology"
          testId="disclaimer-numerology"
          locale={locale}
        />
      </section>

      {/* 5 & 6: Universal 32-Pada Entrance Facing Evaluator (2-Column Split) + Panch Tatva Matrix */}
      <section
        id="panch-tatva"
        data-testid="calc-universal-facing"
        className="editorial-surface rounded-[4px] p-6 sm:p-8"
      >
        <h2 className="font-display text-2xl font-bold text-[#23150F]">
          {isHindi
            ? "5 व 6. सार्वभौमिक 32-पद मुख्य द्वार मुखी जांच एवं पंच तत्व तालिका"
            : "5 & 6. Universal 32-Pada Entrance Facing & Panch Tatva Matrix"}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-[#55443B]">
          {isHindi
            ? "शास्त्रीय वास्तु में मुख्य प्रवेश द्वार की 32-पद ज्यामिति व्यक्तिगत जन्म-अंक पर प्राथमिकता रखती है (उदाहरण: नैऋत्य SW मुख्य द्वार किसी भी मूलांक के लिए शुभ नहीं होता)।"
            : "In classical Vastu, 32-Pada structural geometry governs main entrances first—universal caution corners (such as South-West) require threshold sealing regardless of personal Moolank."}
        </p>

        {/* 2-Column Split Card: Inputs + Show Result on Left, Live Result on Right */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="flex flex-col justify-between space-y-4 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#23150F]">
                  {isHindi ? "मुख्य द्वार की मुखी दिशा चुनें" : "Select Main Entrance Facing"}
                </span>
                <div className="inline-flex rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setFacingOverlayDob(false)}
                    aria-pressed={!facingOverlayDob}
                    className={`min-h-11 rounded-md px-3 cursor-pointer ${
                      !facingOverlayDob ? "bg-[#6E1D1B] text-[#FAF8F5]" : "text-[#23150F]"
                    }`}
                  >
                    {isHindi ? "केवल सार्वभौमिक" : "Universal Rule"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacingOverlayDob(true)}
                    aria-pressed={facingOverlayDob}
                    className={`min-h-11 rounded-md px-3 cursor-pointer ${
                      facingOverlayDob ? "bg-[#6E1D1B] text-[#FAF8F5]" : "text-[#23150F]"
                    }`}
                  >
                    {isHindi
                      ? `मूलांक ${numerologyResult.moolank} समन्वय`
                      : `Universal + Moolank ${numerologyResult.moolank}`}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {COMPASS_8_CARDS.map((card) => (
                  <button
                    key={`facing-${card.dir}`}
                    type="button"
                    onClick={() => setEntranceFacing(card.dir)}
                    aria-pressed={entranceFacing === card.dir}
                    className={`min-h-11 rounded-[4px] border px-2.5 py-2 text-left text-xs font-bold cursor-pointer ${
                      entranceFacing === card.dir
                        ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                        : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                    }`}
                  >
                    <span className="block text-sm">{card.dir}</span>
                    <span className="block text-[11px] font-medium opacity-90">
                      {isHindi ? card.hi : card.en}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <ShowResultActionBar
              isHindi={isHindi}
              confirmed={activeFlash === "facing"}
              onTrigger={() => revealResultPanel("facing", facingResultRef)}
            />
          </div>

          <div
            ref={facingResultRef}
            aria-live="polite"
            className="flex flex-col justify-between rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-5 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#6E5B50]">
                  {isHindi ? "32-पद प्रवेश मूल्यांकन" : "32-Pada Entrance Evaluation"}
                </span>
                <span
                  className={`rounded-[4px] px-2.5 py-0.5 text-xs font-bold ${
                    facingEval.universalVerdict === "auspicious"
                      ? "bg-[#23150F] text-[#C8A25A]"
                      : facingEval.universalVerdict === "pada_selective"
                        ? "bg-[#C8A25A] text-[#23150F]"
                        : "bg-[#6E1D1B] text-[#FAF8F5]"
                  }`}
                >
                  {facingEval.universalVerdict === "auspicious"
                    ? isHindi
                      ? "सार्वभौमिक शुभ"
                      : "Universally Auspicious"
                    : facingEval.universalVerdict === "pada_selective"
                      ? isHindi
                        ? "चयनित पद शुभ"
                        : "Pada-Selective"
                      : isHindi
                        ? "सार्वभौमिक सावधानी"
                        : "Universal Caution"}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-[#23150F]">
                {isHindi ? facingEval.headlineHi : facingEval.headlineEn}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#55443B] sm:text-sm">
                {isHindi ? facingEval.guidanceHi : facingEval.guidanceEn}
              </p>

              <div className="mt-3.5 grid gap-2.5 text-xs sm:grid-cols-2">
                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3">
                  <p className="font-bold text-[#23150F]">
                    {isHindi ? "शुभ प्रवेश पद" : "Auspicious Padas"}
                  </p>
                  <p className="mt-0.5 text-[#55443B]">
                    {facingEval.auspiciousPadas.length > 0
                      ? facingEval.auspiciousPadas.join(", ")
                      : isHindi
                        ? "कोई नहीं (मुख्य द्वार से बचें)"
                        : "None (avoid main entrance here)"}
                  </p>
                </div>
                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3">
                  <p className="font-bold text-[#6E1D1B]">
                    {isHindi ? "सावधानी / सीलिंग पद" : "Caution / Seal Padas"}
                  </p>
                  <p className="mt-0.5 text-[#55443B]">{facingEval.cautionPadas.join(", ")}</p>
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-[#6E1D1B]">
                {isHindi ? facingEval.remedyHi : facingEval.remedyEn}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E6DFD3] pt-3">
              {facingEval.recommendedProductIds.map((pid) => {
                const prod = productById(pid);
                if (!prod) return null;
                return (
                  <button
                    key={`facing-prod-${pid}`}
                    type="button"
                    onClick={() => addToCart(pid, true)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-[#23150F] px-3 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#311E16] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
                    <span>{isHindi ? prod.nameHi : prod.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5-Element Reference Matrix */}
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[#E6DFD3] text-xs font-bold text-[#6E5B50]">
                <th className="py-3 pr-4">{isHindi ? "तत्व" : "Element"}</th>
                <th className="py-3 pr-4">{isHindi ? "16-ज़ोन विस्तार" : "16-Zone Span"}</th>
                <th className="py-3 pr-4">{isHindi ? "संतुलित रंग" : "Balanced Colors"}</th>
                <th className="py-3">{isHindi ? "वर्जित रंग" : "Avoid Colors"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6DFD3]">
              {(Object.keys(PANCH_TATVA_META) as PanchTatva[]).map((el) => {
                const meta = PANCH_TATVA_META[el];
                return (
                  <tr key={el}>
                    <td className="py-3.5 pr-4 font-bold text-[#23150F]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-3 w-3 rounded-[4px]"
                          style={{ backgroundColor: meta.colorSwatchHex }}
                          aria-hidden="true"
                        />
                        {isHindi ? meta.elementHi : meta.element}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-[#55443B]">{meta.zonesLabel}</td>
                    <td className="py-3.5 pr-4 text-[#55443B]">
                      {(isHindi ? meta.balancedColorsHi : meta.balancedColors).join(", ")}
                    </td>
                    <td className="py-3.5 font-medium text-[#6E1D1B]">{meta.avoidColors.join(", ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
