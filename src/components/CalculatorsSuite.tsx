"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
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
      className="mt-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4 text-xs leading-relaxed text-[#3D5248]"
    >
      <div className="flex items-start gap-2.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9A4D16]" aria-hidden="true" />
        <div className="space-y-1">
          <p>
            <strong className="text-[#13382C]">
              {locale === "hi" ? "पद्धति:" : "Methodology:"}
            </strong>{" "}
            {locale === "hi" ? item.methodologyHi : item.methodologyEn}
          </p>
          <p>
            <strong className="text-[#9A4D16]">
              {locale === "hi" ? "सीमा:" : "Limitation:"}
            </strong>{" "}
            {locale === "hi" ? item.limitationHi : item.limitationEn}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CalculatorsSuite({ initialZone = "NE" }: { initialZone?: VastuZone }) {
  const { locale, addToCart, openInquiry } = useApp();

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

  // 4. Moolank & Bhagyank + Universal Cycle State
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
      {/* 1. Vastu Zone Color & Element Calculator */}
      <section
        id="zone-color"
        data-testid="calc-zone-color"
        className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Compass className="h-5 w-5 text-[#C26D2D]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi"
              ? "1. वास्तु ज़ोन रंग और पंच तत्व कैलकुलेटर"
              : "1. Vastu Zone Color & 16-Zone Element Calculator"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#3D5248]">
          {locale === "hi"
            ? "अपने कमरे और 16 में से किसी भी दिशा ज़ोन को चुनें और संतुलित रंग तथा बिना तोड़फोड़ उपाय देखें।"
            : "Map any Room Type across all 16 Vastu compass zones to inspect its governing Panch Tatva, balanced paint colors, and anti-element conflicts."}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#13382C]">
                {locale === "hi" ? "कमरे का प्रकार" : "Room Type"}
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {ROOM_TYPES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoom(r)}
                    data-testid={`zone-room-${r}`}
                    aria-pressed={room === r}
                    className={`min-h-11 rounded-xl border px-3.5 text-sm font-semibold cursor-pointer ${
                      room === r
                        ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                        : "border-[#E5DEC9] bg-[#FAF7F2] text-[#13382C] hover:border-[#C26D2D]"
                    }`}
                  >
                    {locale === "hi" ? ROOM_TYPE_LABELS_HI[r] : r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="block text-sm font-semibold text-[#13382C]">
                  {zoneGridMode === "8"
                    ? locale === "hi"
                      ? "8 मुख्य दिशा चुनें"
                      : "8 Primary Directions"
                    : locale === "hi"
                      ? "16 वास्तु ज़ोन चुनें"
                      : "16 Vastu Compass Zone"}
                </span>
                <div className="inline-flex rounded-lg border border-[#E5DEC9] bg-[#FAF7F2] p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setZoneGridMode("8")}
                    data-testid="zone-mode-8"
                    aria-pressed={zoneGridMode === "8"}
                    className={`min-h-11 rounded-md px-3 cursor-pointer ${
                      zoneGridMode === "8" ? "bg-[#13382C] text-[#FAF7F2]" : "text-[#13382C]"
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
                      zoneGridMode === "16" ? "bg-[#13382C] text-[#FAF7F2]" : "text-[#13382C]"
                    }`}
                  >
                    16-Zone
                  </button>
                </div>
              </div>

              {zoneGridMode === "8" ? (
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {COMPASS_8_CARDS.map((card) => (
                    <button
                      key={card.dir}
                      type="button"
                      onClick={() => setZone(card.dir)}
                      data-testid={`zone-dir-${card.dir}`}
                      aria-pressed={zone === card.dir}
                      className={`min-h-11 rounded-xl border px-2.5 py-2 text-left text-xs font-bold cursor-pointer ${
                        zone === card.dir
                          ? "border-[#C26D2D] bg-[#C26D2D] text-[#FFFFFF]"
                          : "border-[#E5DEC9] bg-[#FAF7F2] text-[#13382C] hover:border-[#13382C]"
                      }`}
                    >
                      <span className="block text-sm">{card.dir}</span>
                      <span className="block text-[11px] font-medium opacity-90">
                        {locale === "hi" ? card.hi : card.en}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {VASTU_16_ZONES.map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZone(z)}
                      data-testid={`zone-dir-${z}`}
                      aria-pressed={zone === z}
                      className={`min-h-11 rounded-lg border text-xs font-bold cursor-pointer ${
                        zone === z
                          ? "border-[#C26D2D] bg-[#C26D2D] text-[#FFFFFF]"
                          : "border-[#E5DEC9] bg-[#FAF7F2] text-[#13382C] hover:border-[#13382C]"
                      }`}
                    >
                      {z}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div
            aria-live="polite"
            data-testid="zone-color-result"
            className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md border border-[#D4A84B] bg-[#FFFFFF] px-2.5 py-1 text-xs font-bold text-[#13382C]">
                {locale === "hi" ? zoneResult.elementHi : `${zoneResult.element} Element (${zone})`}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                  zoneResult.status === "ideal"
                    ? "bg-[#13382C] text-[#FAF7F2]"
                    : zoneResult.status === "conflict"
                      ? "bg-[#C26D2D] text-[#FFFFFF]"
                      : "bg-[#D4A84B] text-[#13382C]"
                }`}
              >
                {zoneResult.status === "conflict" ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {zoneResult.status === "ideal"
                  ? "Balanced"
                  : zoneResult.status === "conflict"
                    ? "Anti-Element Conflict"
                    : "Moderate"}
              </span>
            </div>

            <h3 className="mt-3 font-display text-lg font-bold text-[#13382C]">
              {locale === "hi" ? zoneResult.conflictTitleHi : zoneResult.conflictTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#3D5248]">
              {locale === "hi" ? zoneResult.remedyHi : zoneResult.remedy}
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-3">
                <p className="text-xs font-bold text-[#13382C]">
                  {locale === "hi" ? "संतुलित रंग" : "Balanced Colors"}
                </p>
                <p className="mt-1 text-xs text-[#3D5248]">
                  {(locale === "hi" ? zoneResult.balancedColorsHi : zoneResult.balancedColors).join(", ")}
                </p>
              </div>
              <div className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-3">
                <p className="text-xs font-bold text-[#C26D2D]">
                  {locale === "hi" ? "वर्जित रंग" : "Avoid Colors"}
                </p>
                <p className="mt-1 text-xs text-[#3D5248]">{zoneResult.avoidColors.join(", ")}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {zoneResult.recommendedProductIds.map((pid) => {
                const prod = productById(pid);
                if (!prod) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => addToCart(pid, true)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#13382C] px-3 text-xs font-semibold text-[#FAF7F2] hover:bg-[#1E4D3E] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#D4A84B]" />
                    <span>
                      {prod.nameEn} (₹{prod.priceInr.toLocaleString("en-IN")})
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

      {/* 2. Ayadi Shadvarga Dimension Calculator */}
      <section
        id="ayadi"
        data-testid="calc-ayadi"
        className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Ruler className="h-5 w-5 text-[#C26D2D]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi"
              ? "2. आयादि षड्वर्ग आयाम (हस्त) कैलकुलेटर"
              : "2. Ayadi Shadvarga Dimension Calculator"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#3D5248]">
          {locale === "hi"
            ? "1 हस्त = 18 इंच (1.5 फीट)। क्षेत्रफल A के आधार पर आय, व्यय, ऋक्ष/नक्षत्र, योनि, वार और तिथि की गणना।"
            : "Converts plot or room dimensions into traditional Hastas (1 Hasta = 18 inches) and evaluates the six classical Ayadi modular formulas on Area A."}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5">
            <div>
              <label htmlFor="ayadi-unit" className="block text-sm font-semibold text-[#13382C]">
                {locale === "hi" ? "मापन इकाई" : "Measurement Unit"}
              </label>
              <select
                id="ayadi-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as DimensionUnit)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm font-medium text-[#13382C]"
              >
                <option value="feet">
                  {locale === "hi" ? "फीट (1 हस्त = 1.5 फीट)" : "Feet (ft · 1 Hasta = 1.5 ft)"}
                </option>
                <option value="inches">
                  {locale === "hi" ? "इंच (1 हस्त = 18 इंच)" : "Inches (in · 1 Hasta = 18 in)"}
                </option>
                <option value="hastas">
                  {locale === "hi" ? "पारंपरिक हस्त (Cubits)" : "Traditional Hastas (Cubits)"}
                </option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ayadi-length" className="block text-sm font-semibold text-[#13382C]">
                  {locale === "hi" ? "लंबाई" : "Length"}
                </label>
                <input
                  id="ayadi-length"
                  data-testid="ayadi-length"
                  type="number"
                  min={1}
                  step="any"
                  value={lengthInput}
                  onChange={(e) => setLengthInput(e.target.value)}
                  className="tabular-nums mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm text-[#13382C]"
                />
              </div>
              <div>
                <label htmlFor="ayadi-width" className="block text-sm font-semibold text-[#13382C]">
                  {locale === "hi" ? "चौड़ाई" : "Width"}
                </label>
                <input
                  id="ayadi-width"
                  data-testid="ayadi-width"
                  type="number"
                  min={1}
                  step="any"
                  value={widthInput}
                  onChange={(e) => setWidthInput(e.target.value)}
                  className="tabular-nums mt-1.5 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm text-[#13382C]"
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
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#D4A84B] bg-[#FFFFFF] px-3 text-xs font-bold text-[#13382C] hover:border-[#C26D2D] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
                <span>{locale === "hi" ? "उदाहरण (15×12 ft)" : "Load Example (15×12 ft)"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setUnit("hastas");
                  setLengthInput("9");
                  setWidthInput("7");
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#13382C] hover:border-[#13382C] cursor-pointer"
              >
                <span>{locale === "hi" ? "शुभ हस्त (9×7)" : "Auspicious (9×7 Hastas)"}</span>
              </button>
            </div>

            <div className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-3 text-xs text-[#3D5248]">
              <p className="tabular-nums font-semibold text-[#13382C]">
                {ayadiResult.lengthHastas} × {ayadiResult.widthHastas} Hastas
              </p>
              <p className="tabular-nums mt-0.5">
                Area A = <strong>{ayadiResult.areaSqHastas} sq. Hastas</strong>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div
              aria-live="polite"
              data-testid="ayadi-results"
              className="grid gap-3 sm:grid-cols-3"
            >
              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <p className="text-xs font-semibold text-[#56685F]">Aya (Income · mod 12)</p>
                <p data-testid="ayadi-aya" className="tabular-nums mt-1 font-display text-2xl font-bold text-[#13382C]">
                  {ayadiResult.aya}
                </p>
                <p className="mt-1 text-xs text-[#3D5248]">
                  {ayadiResult.ayaExceedsVyaya ? "Aya > Vyaya (Prosperous)" : "Needs Aya > Vyaya tuning"}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <p className="text-xs font-semibold text-[#56685F]">Vyaya (Expenditure · mod 10)</p>
                <p data-testid="ayadi-vyaya" className="tabular-nums mt-1 font-display text-2xl font-bold text-[#C26D2D]">
                  {ayadiResult.vyaya}
                </p>
                <p className="mt-1 text-xs text-[#3D5248]">Optimal when Aya exceeds Vyaya</p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <p className="text-xs font-semibold text-[#56685F]">Yoni (Orientation · mod 8)</p>
                <p data-testid="ayadi-yoni" className="tabular-nums mt-1 font-display text-2xl font-bold text-[#13382C]">
                  {ayadiResult.yoni}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3D5248]">
                  {ayadiResult.yoniName} · {ayadiResult.yoniAuspicious ? "Auspicious Odd" : "Even"}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <p className="text-xs font-semibold text-[#56685F]">Riksh / Nakshatra (mod 27)</p>
                <p className="tabular-nums mt-1 font-display text-xl font-bold text-[#13382C]">
                  {ayadiResult.riksh} · {ayadiResult.nakshatraName}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <p className="text-xs font-semibold text-[#56685F]">Vara (Weekday · mod 7)</p>
                <p className="tabular-nums mt-1 font-display text-xl font-bold text-[#13382C]">
                  {ayadiResult.vara} · {ayadiResult.varaName}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-4">
                <p className="text-xs font-semibold text-[#56685F]">Tithi (Lunar Day · mod 30)</p>
                <p className="tabular-nums mt-1 font-display text-xl font-bold text-[#13382C]">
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

      {/* 3. 60-Second Home Vastu Bar Chart Scorer */}
      <section
        id="home-scorer"
        data-testid="calc-home-scorer"
        className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <BarChart3 className="h-5 w-5 text-[#C26D2D]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi"
              ? "3. 60-सेकंड गृह वास्तु बार चार्ट स्कोरर"
              : "3. 60-Second Home Vastu Bar Chart Scorer"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#3D5248]">
          {locale === "hi"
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
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold cursor-pointer ${
                    active
                      ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                      : "border-[#E5DEC9] bg-[#FAF7F2] text-[#13382C] hover:border-[#C26D2D]"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? "text-[#D4A84B]" : "text-[#C26D2D]"}`} aria-hidden="true" />
                  <span>{locale === "hi" ? pt.labelHi : pt.labelEn}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="scorer-load-example"
              onClick={() => setAnswers(SEVERE_EXAMPLE_ANSWERS)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#D4A84B] bg-[#FAF7F2] px-3 text-xs font-bold text-[#13382C] hover:border-[#C26D2D] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C26D2D]" aria-hidden="true" />
              <span>{locale === "hi" ? "दोष उदाहरण लोड करें" : "Load Example (Defects)"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const activeChip = PROJECT_TYPE_CHIPS.find((p) => p.id === projectType);
                setAnswers(activeChip ? activeChip.presetAnswers : DEFAULT_ANSWERS);
              }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#56685F] hover:text-[#13382C] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === "hi" ? "रीसेट" : "Reset"}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="grid gap-3 sm:grid-cols-2">
            {HOME_CHECKLIST_QUESTIONS.map((q) => {
              const qResult = homeScoreResult.questionScores.find((r) => r.key === q.key)!;
              return (
                <div key={q.key} className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor={`scorer-${q.key}`} className="text-sm font-bold text-[#13382C]">
                      {locale === "hi" ? q.labelHi : q.labelEn}
                    </label>
                    <span
                      className={`tabular-nums rounded-md px-2 py-0.5 text-xs font-bold ${
                        qResult.points === 12.5
                          ? "bg-[#13382C] text-[#FAF7F2]"
                          : qResult.points === 6
                            ? "bg-[#D4A84B] text-[#13382C]"
                            : "bg-[#C26D2D] text-[#FFFFFF]"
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
                    className="mt-2 min-h-11 w-full rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm font-medium text-[#13382C]"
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

          <div
            aria-live="polite"
            data-testid="home-scorer-output"
            className="flex flex-col justify-between rounded-xl border border-[#D4A84B] bg-[#FAF7F2] p-5"
          >
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#56685F]">
                    Total Vastu Score
                  </p>
                  <p data-testid="home-total-score" className="tabular-nums font-display text-4xl font-bold text-[#13382C]">
                    {homeScoreResult.totalScore} / 100
                  </p>
                </div>
                <span className="rounded-lg bg-[#13382C] px-3 py-1 text-xs font-bold text-[#D4A84B]">
                  {locale === "hi" ? homeScoreResult.gradeHi : homeScoreResult.grade}
                </span>
              </div>

              {/* 5-Element Bar Chart */}
              <div className="mt-5 space-y-3">
                <p className="text-xs font-bold text-[#13382C]">Panch Tatva 5-Element Balance</p>
                {(Object.keys(PANCH_TATVA_META) as PanchTatva[]).map((el) => {
                  const pct = homeScoreResult.elementPercentages[el];
                  const meta = PANCH_TATVA_META[el];
                  return (
                    <div key={el}>
                      <div className="mb-1 flex justify-between text-xs font-semibold text-[#13382C]">
                        <span>{locale === "hi" ? meta.elementHi : el}</span>
                        <span className="tabular-nums">{pct}%</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full border border-[#E5DEC9] bg-[#FFFFFF]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: meta.colorSwatchHex }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-[#E5DEC9] pt-4">
              {homeScoreResult.severeCount > 0 ? (
                <p className="mb-3 text-xs font-semibold text-[#C26D2D]">
                  {homeScoreResult.severeCount} severe directional clash(es) detected — remediable without demolition.
                </p>
              ) : (
                <p className="mb-3 text-xs font-semibold text-[#13382C]">
                  No severe directional defects detected in your 8-point scan.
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
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#C26D2D] px-4 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
              >
                {locale === "hi"
                  ? "रिपोर्ट सारांश व WhatsApp सलाह प्राप्त करें"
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

      {/* 4. Moolank (Psychic Number) & Bhagyank Calculator */}
      <section
        id="numerology"
        data-testid="calc-numerology"
        className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#C26D2D]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi"
              ? "4. मूलांक और भाग्यांक अंक ज्योतिष कैलकुलेटर"
              : "4. Moolank (Psychic Number) & Bhagyank Calculator"}
          </h2>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-[#3D5248]">
          {locale === "hi"
            ? "अपनी जन्मतिथि दर्ज करें और मूलांक, भाग्यांक, स्वामी ग्रह, शुभ मकान दिशा और उपयुक्त रुद्राक्ष/यंत्र जानें।"
            : "Enter your full Date of Birth to compute your Moolank (birth day root) and Bhagyank (destiny sum), ruling planets, favorable house facing, and lucky colors."}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5">
            <label htmlFor="numerology-dob" className="block text-sm font-semibold text-[#13382C]">
              {locale === "hi" ? "जन्मतिथि (DD / MM / YYYY)" : "Date of Birth (DD / MM / YYYY)"}
            </label>
            <input
              id="numerology-dob"
              data-testid="numerology-dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="tabular-nums mt-2 min-h-11 w-full rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-3 text-sm font-medium text-[#13382C]"
            />
            <div className="mt-3 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-3 text-xs text-[#3D5248]">
              <p className="font-bold text-[#13382C]">
                {locale === "hi"
                  ? `सार्वभौमिक वर्ष ${universalCycle.referenceYear}: अंक ${universalCycle.universalYear} · व्यक्तिगत वर्ष: ${universalCycle.personalYear}`
                  : `Universal Year ${universalCycle.referenceYear}: ${universalCycle.universalYear} · Personal Year: ${universalCycle.personalYear}`}
              </p>
              <p className="mt-1 leading-relaxed">
                {locale === "hi"
                  ? universalCycle.alignmentNoteHi
                  : universalCycle.alignmentNoteEn}
              </p>
            </div>
          </div>

          <div
            data-testid="numerology-moolank-card"
            className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold text-[#56685F]">
                {locale === "hi" ? "मूलांक (जन्म मूल)" : "Moolank (Root)"}
              </span>
              <span data-testid="moolank-value" className="tabular-nums font-display text-3xl font-bold text-[#C26D2D]">
                {numerologyResult.moolank}
              </span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-[#13382C]">
              {locale === "hi"
                ? numerologyResult.moolankProfile.planetHi
                : numerologyResult.moolankProfile.planetEn}
            </p>
            <dl className="mt-3 space-y-1.5 text-xs text-[#3D5248]">
              <div>
                <dt className="inline font-semibold text-[#13382C]">
                  {locale === "hi" ? "वास्तु-सम्मत मुख्य द्वार: " : "Vastu-Safe Entrance: "}
                </dt>
                <dd className="inline">{numerologyResult.moolankProfile.favorableDirections.join(", ")}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#13382C]">
                  {locale === "hi" ? "व्यक्तिगत केबिन/ज़ोन: " : "Personal Cabin/Zone: "}
                </dt>
                <dd className="inline">
                  {locale === "hi"
                    ? numerologyResult.moolankProfile.personalZoneFocusHi
                    : numerologyResult.moolankProfile.personalZoneFocusEn}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#13382C]">
                  {locale === "hi" ? "सहायक रंग: " : "Supportive Colors: "}
                </dt>
                <dd className="inline">{numerologyResult.moolankProfile.luckyColors.join(", ")}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#13382C]">
                  {locale === "hi" ? "सुझावित आधार: " : "Recommended: "}
                </dt>
                <dd className="inline">{numerologyResult.moolankProfile.remedyItem}</dd>
              </div>
            </dl>
          </div>

          <div
            data-testid="numerology-bhagyank-card"
            className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold text-[#56685F]">
                {locale === "hi" ? "भाग्यांक (भाग्य योग)" : "Bhagyank (Destiny)"}
              </span>
              <span data-testid="bhagyank-value" className="tabular-nums font-display text-3xl font-bold text-[#13382C]">
                {numerologyResult.bhagyank}
              </span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-[#13382C]">
              {locale === "hi"
                ? numerologyResult.bhagyankProfile.planetHi
                : numerologyResult.bhagyankProfile.planetEn}
            </p>
            <dl className="mt-3 space-y-1.5 text-xs text-[#3D5248]">
              <div>
                <dt className="inline font-semibold text-[#13382C]">
                  {locale === "hi" ? "वास्तु-सम्मत प्रवेश: " : "Vastu-Safe Entrance: "}
                </dt>
                <dd className="inline">{numerologyResult.bhagyankProfile.favorableDirections.join(", ")}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#13382C]">
                  {locale === "hi" ? "व्यक्तिगत कार्य-ज़ोन: " : "Personal Zone Focus: "}
                </dt>
                <dd className="inline">
                  {locale === "hi"
                    ? numerologyResult.bhagyankProfile.personalZoneFocusHi
                    : numerologyResult.bhagyankProfile.personalZoneFocusEn}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#13382C]">
                  {locale === "hi" ? "सहायक रंग: " : "Supportive Colors: "}
                </dt>
                <dd className="inline">{numerologyResult.bhagyankProfile.luckyColors.join(", ")}</dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              {numerologyResult.bhagyankProfile.recommendedProductIds.map((pid) => {
                const prod = productById(pid);
                if (!prod) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => addToCart(pid, true)}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-[#13382C] px-3 text-xs font-semibold text-[#FAF7F2] cursor-pointer"
                  >
                    <Plus className="h-3 w-3 text-[#D4A84B]" />
                    <span>{prod.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <CalculatorMethodologyNote
          disclaimerKey="numerology"
          testId="disclaimer-numerology"
          locale={locale}
        />
      </section>

      {/* 5 & 6: Universal 32-Pada Entrance Facing Evaluator + Panch Tatva Reference Matrix */}
      <section
        id="panch-tatva"
        data-testid="calc-universal-facing"
        className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <h2 className="font-display text-2xl font-bold text-[#13382C]">
          {locale === "hi"
            ? "5 व 6. सार्वभौमिक 32-पद मुख्य द्वार मुखी जांच एवं पंच तत्व तालिका"
            : "5 & 6. Universal 32-Pada Entrance Facing & Panch Tatva Matrix"}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-[#3D5248]">
          {locale === "hi"
            ? "शास्त्रीय वास्तु में मुख्य प्रवेश द्वार की 32-पद ज्यामिति व्यक्तिगत जन्म-अंक पर प्राथमिकता रखती है (उदाहरण: नैऋत्य SW मुख्य द्वार किसी भी मूलांक के लिए शुभ नहीं होता)।"
            : "In classical Vastu, 32-Pada structural geometry governs main entrances first—universal caution corners (such as South-West) require threshold sealing regardless of personal Moolank."}
        </p>

        {/* Interactive Universal vs Personal Entrance Facing Evaluator */}
        <div className="mt-6 grid gap-6 rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#13382C]">
                {locale === "hi" ? "मुख्य द्वार की मुखी दिशा चुनें" : "Select Main Entrance Facing"}
              </span>
              <div className="inline-flex rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setFacingOverlayDob(false)}
                  aria-pressed={!facingOverlayDob}
                  className={`min-h-11 rounded-md px-3 cursor-pointer ${
                    !facingOverlayDob ? "bg-[#13382C] text-[#FAF7F2]" : "text-[#13382C]"
                  }`}
                >
                  {locale === "hi" ? "केवल सार्वभौमिक" : "Universal Rule"}
                </button>
                <button
                  type="button"
                  onClick={() => setFacingOverlayDob(true)}
                  aria-pressed={facingOverlayDob}
                  className={`min-h-11 rounded-md px-3 cursor-pointer ${
                    facingOverlayDob ? "bg-[#13382C] text-[#FAF7F2]" : "text-[#13382C]"
                  }`}
                >
                  {locale === "hi"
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
                  data-testid={`facing-dir-${card.dir}`}
                  className={`min-h-11 rounded-xl border px-2.5 py-2 text-left text-xs font-bold cursor-pointer ${
                    entranceFacing === card.dir
                      ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                      : "border-[#E5DEC9] bg-[#FFFFFF] text-[#13382C] hover:border-[#C26D2D]"
                  }`}
                >
                  <span className="block text-sm">{card.dir}</span>
                  <span className="block text-[11px] font-medium opacity-85">
                    {locale === "hi" ? card.hi : card.en}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div
            aria-live="polite"
            data-testid="universal-facing-readout"
            className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#56685F]">
                {locale === "hi" ? "32-पद प्रवेश निर्णय" : "32-Pada Entrance Verdict"}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  facingEval.universalVerdict === "auspicious"
                    ? "bg-[#13382C] text-[#FAF7F2]"
                    : facingEval.universalVerdict === "pada_selective"
                      ? "bg-[#D4A84B] text-[#13382C]"
                      : "bg-[#C26D2D] text-[#FFFFFF]"
                }`}
              >
                {facingEval.universalVerdict === "auspicious"
                  ? locale === "hi"
                    ? "सार्वभौमिक शुभ"
                    : "Universally Auspicious"
                  : facingEval.universalVerdict === "pada_selective"
                    ? locale === "hi"
                      ? "चयनित पद शुभ"
                      : "Pada-Selective"
                    : locale === "hi"
                      ? "सार्वभौमिक सावधानी"
                      : "Universal Caution"}
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-base font-bold text-[#13382C] sm:text-lg">
              {locale === "hi" ? facingEval.headlineHi : facingEval.headlineEn}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3D5248] sm:text-sm">
              {locale === "hi" ? facingEval.guidanceHi : facingEval.guidanceEn}
            </p>

            {facingEval.auspiciousPadas.length > 0 && (
              <p className="mt-2 text-xs text-[#13382C]">
                <strong>{locale === "hi" ? "शुभ प्रवेश पद:" : "Auspicious Padas:"}</strong>{" "}
                {facingEval.auspiciousPadas.join(", ")}
              </p>
            )}
            <p className="mt-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F2] p-2.5 text-xs text-[#3D5248]">
              <strong className="text-[#9A4D16]">
                {locale === "hi" ? "बिना तोड़फोड़ संतुलन:" : "Zero-Demolition Tuning:"}
              </strong>{" "}
              {locale === "hi" ? facingEval.remedyHi : facingEval.remedyEn}
            </p>
          </div>
        </div>

        {/* Bilingual 16-Zone Panch Tatva Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5DEC9] bg-[#FAF7F2] text-xs font-bold text-[#13382C]">
                <th className="px-4 py-3">
                  {locale === "hi" ? "तत्व (पंच तत्व)" : "Element (Tatva)"}
                </th>
                <th className="px-4 py-3">
                  {locale === "hi" ? "16-दिशा ज़ोन" : "16-Compass Zones"}
                </th>
                <th className="px-4 py-3">
                  {locale === "hi" ? "संतुलित रंग पैलेट" : "Balanced Palette"}
                </th>
                <th className="px-4 py-3">
                  {locale === "hi" ? "वर्जित रंग" : "Avoid Colors"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DEC9]">
              {(Object.keys(PANCH_TATVA_META) as PanchTatva[]).map((el) => {
                const meta = PANCH_TATVA_META[el];
                return (
                  <tr key={el}>
                    <td className="px-4 py-3 font-bold text-[#13382C]">
                      {locale === "hi" ? meta.elementHi : meta.element}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#3D5248]">{meta.zonesLabel}</td>
                    <td className="px-4 py-3 text-[#3D5248]">
                      {(locale === "hi" ? meta.balancedColorsHi : meta.balancedColors).join(", ")}
                    </td>
                    <td className="px-4 py-3 text-[#C26D2D]">{meta.avoidColors.join(", ")}</td>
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
