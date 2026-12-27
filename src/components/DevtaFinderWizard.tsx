"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Coins,
  Compass,
  Factory,
  HeartHandshake,
  HeartPulse,
  Moon,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { DEVTAS_45, getDevtasForGoal, type DevtaCell, type DevtaGoal } from "@/data/devtas";
import type { RemedyProduct } from "@/data/catalog";
import { useApp } from "@/components/AppProvider";
import {
  DEVTA_DIRECTION_CHIPS,
  DEVTA_GOAL_META,
  DEVTA_VALENCE_META,
  getDeduplicatedProductsForDevtas,
  type DirectionFilter,
} from "@/lib/devta-ui";

export interface DevtaFinderWizardProps {
  mode?: "inline" | "modal";
  isOpen?: boolean;
  onClose?: () => void;
  onSelectDevta?: (code: string) => void;
}

const GOAL_ICONS: Record<DevtaGoal, React.ComponentType<{ className?: string }>> = {
  career: Briefcase,
  wealth: Coins,
  harmony: HeartHandshake,
  health: HeartPulse,
  peace: Moon,
  business: TrendingUp,
  industrial: Factory,
  protection: ShieldCheck,
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.getClientRects().length > 0 && el.getAttribute("aria-hidden") !== "true",
  );
}

export function DevtaFinderWizard({
  mode = "inline",
  isOpen = true,
  onClose,
  onSelectDevta,
}: DevtaFinderWizardProps) {
  const { locale, addToCart } = useApp();
  const [selectedGoal, setSelectedGoal] = useState<DevtaGoal | null>(null);
  const [directionFilter, setDirectionFilter] = useState<DirectionFilter>("ALL");

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isModalVisible = mode !== "modal" || isOpen;

  useEffect(() => {
    if (mode !== "modal" || !isOpen) return;

    const previousActive =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      } else {
        dialogRef.current?.focus();
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) {
          event.preventDefault();
          dialogRef.current.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActive && previousActive.isConnected) {
        previousActive.focus();
      }
    };
  }, [mode, isOpen]);

  const goalMatches = useMemo<DevtaCell[]>(() => {
    if (!selectedGoal) return [];
    return getDevtasForGoal(selectedGoal);
  }, [selectedGoal]);

  const filteredDevtas = useMemo<DevtaCell[]>(() => {
    if (directionFilter === "ALL") return goalMatches;
    return goalMatches.filter((cell) => cell.direction === directionFilter);
  }, [goalMatches, directionFilter]);

  const recommendedProducts = useMemo<RemedyProduct[]>(
    () => getDeduplicatedProductsForDevtas(filteredDevtas),
    [filteredDevtas],
  );

  const selectedGoalMeta = useMemo(
    () => DEVTA_GOAL_META.find((g) => g.id === selectedGoal) ?? null,
    [selectedGoal],
  );

  if (!isModalVisible) return null;

  const handleSelectGoal = (goalId: DevtaGoal) => {
    setSelectedGoal(goalId);
    setDirectionFilter("ALL");
  };

  const handleReset = () => {
    setSelectedGoal(null);
    setDirectionFilter("ALL");
  };

  const handleHighlightDevta = (code: string) => {
    onSelectDevta?.(code);
    if (mode === "modal") {
      onClose?.();
    }
  };

  const handleAddProduct = (productId: string) => {
    if (mode === "modal") {
      onClose?.();
    }
    addToCart(productId, true);
  };

  const wizardBody = (
    <div
      data-testid="devta-finder-wizard"
      className="min-w-0 max-w-full space-y-4"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6DFD3] pb-3">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#C8A25A] bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-bold text-[#23150F]">
            <Sparkles className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
            <span>
              {locale === "hi"
                ? `30-सेकंड देव चयन (${DEVTAS_45.length} ऊर्जा क्षेत्र)`
                : `30s Devta Finder (${DEVTAS_45.length} Energy Fields)`}
            </span>
          </div>
          <h3
            id="devta-wizard-heading"
            className="mt-1.5 font-display text-xl font-bold text-[#23150F] sm:text-2xl"
          >
            {selectedGoal === null
              ? locale === "hi"
                ? "अपना मुख्य वास्तु लक्ष्य चुनें"
                : "Select Your Primary Goal"
              : locale === "hi"
                ? "उपयुक्त देवता और बिना तोड़फोड़ उपाय"
                : "Matching Devtas & Modular Remedies"}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {selectedGoal !== null && (
            <button
              type="button"
              onClick={handleReset}
              data-testid="wizard-reset"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3 text-xs font-semibold text-[#23150F] transition-colors hover:border-[#6E1D1B] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
              <span>{locale === "hi" ? "रीसेट करें" : "Reset"}</span>
            </button>
          )}
          {mode === "modal" && (
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={locale === "hi" ? "विज़ार्ड बंद करें" : "Close Devta finder"}
              data-testid="wizard-close"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] transition-colors hover:border-[#23150F] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Step 1: 8-Goal Grid */}
      {selectedGoal === null ? (
        <div className="space-y-3">
          <p className="text-xs leading-relaxed text-[#55443B] sm:text-sm">
            {locale === "hi"
              ? "नीचे दिए 8 लक्ष्यों में से किसी एक को चुनें — हम 45-देवता मंडल से सटीक पद और उपाय सुझाएंगे।"
              : "Pick one of 8 core goals below to narrow down the 45-Devta Mandala and matching zero-demolition remedies."}
          </p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DEVTA_GOAL_META.map((goal) => {
              const Icon = GOAL_ICONS[goal.id];
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => handleSelectGoal(goal.id)}
                  data-testid={`wizard-goal-${goal.id}`}
                  className="flex min-h-11 w-full items-start gap-3 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3 text-left transition-colors hover:border-[#6E1D1B] hover:bg-[#FFFFFF] cursor-pointer"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#C8A25A] bg-[#FFFFFF] text-[#23150F]">
                    <Icon className="h-4 w-4 text-[#6E1D1B]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-sm font-bold text-[#23150F]">
                      {locale === "hi" ? goal.labelHi : goal.labelEn}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-[#6E5B50]">
                      {locale === "hi" ? goal.descHi : goal.descEn}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Step 2: Direction Filter Chips + Matching Devtas + Deduplicated Remedies */
        <div className="space-y-4">
          {selectedGoalMeta && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] px-3.5 py-2.5">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wide text-[#6E5B50]">
                  {locale === "hi" ? "चयनित लक्ष्य" : "Selected Goal"}
                </span>
                <p className="font-display text-base font-bold text-[#23150F]">
                  {locale === "hi" ? selectedGoalMeta.labelHi : selectedGoalMeta.labelEn}
                </p>
              </div>
              <span className="rounded-[4px] bg-[#23150F] px-3 py-1 text-xs font-bold text-[#FAF8F5]">
                {locale === "hi"
                  ? `${filteredDevtas.length} देव मिले`
                  : `${filteredDevtas.length} ${filteredDevtas.length === 1 ? "Devta" : "Devtas"}`}
              </span>
            </div>
          )}

          {/* Direction Filter Chips */}
          <div>
            <p className="mb-2 text-xs font-semibold text-[#55443B]">
              {locale === "hi"
                ? "वैकल्पिक दिशा फ़िल्टर (निश्चित न हो तो सभी दिशाएँ रखें):"
                : "Optional zone filter (keep All Directions if unsure):"}
            </p>
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label={
                locale === "hi" ? "दिशा के अनुसार देव फ़िल्टर करें" : "Filter Devtas by direction"
              }
            >
              {DEVTA_DIRECTION_CHIPS.map((chip) => {
                const isActive = directionFilter === chip.id;
                const chipLabel =
                  chip.id === "ALL"
                    ? locale === "hi"
                      ? "सुझावित (सभी)"
                      : "All Directions"
                    : locale === "hi"
                      ? chip.shortHi
                      : chip.shortEn;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setDirectionFilter(chip.id)}
                    aria-pressed={isActive}
                    data-testid={`wizard-dir-${chip.id}`}
                    className={`inline-flex min-h-11 items-center justify-center rounded-[4px] border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "border-[#23150F] bg-[#23150F] text-[#FAF8F5]"
                        : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                    }`}
                  >
                    {chipLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredDevtas.length === 0 ? (
            <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-4 text-center">
              <p className="text-sm font-medium text-[#55443B]">
                {locale === "hi"
                  ? "इस दिशा में चयनित लक्ष्य के लिए सीधे पद नहीं हैं। सभी सुझावित दिशाएँ देखें।"
                  : "No direct Devta match for that goal in this direction. Reset to see all recommended zones."}
              </p>
              <button
                type="button"
                onClick={() => setDirectionFilter("ALL")}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-[#23150F] px-4 text-xs font-bold text-[#FAF8F5] hover:bg-[#311E16] cursor-pointer"
              >
                <Compass className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                <span>{locale === "hi" ? "सभी सुझावित दिशाएँ दिखाएं" : "Show All Recommended"}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Matching Devta Cards */}
              <div>
                <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6E5B50]">
                  {locale === "hi" ? "संबद्ध 45-देवता पद" : "Matching Devta Fields"}
                </h4>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {filteredDevtas.map((devta) => {
                    const valence = DEVTA_VALENCE_META[devta.valence];
                    return (
                      <article
                        key={devta.code}
                        data-testid={`wizard-devta-${devta.code}`}
                        className="flex flex-col justify-between rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-3.5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="inline-flex items-center gap-1.5">
                              <span className="rounded-md bg-[#23150F] px-2 py-0.5 text-xs font-bold text-[#FAF8F5]">
                                {devta.code}
                              </span>
                              <span className="text-xs font-semibold text-[#6E5B50]">
                                {devta.direction} · {locale === "hi" ? devta.elementHi : devta.elementEn}
                              </span>
                            </span>
                            <span
                              className={`rounded-[4px] border px-2 py-0.5 text-[10px] font-bold ${valence.badgeClass}`}
                            >
                              {locale === "hi" ? valence.labelHi : valence.labelEn}
                            </span>
                          </div>

                          <h5 className="mt-2 font-display text-base font-bold text-[#23150F]">
                            {locale === "hi" ? devta.nameHi : devta.nameEn}
                          </h5>
                          <p className="mt-1 text-xs leading-relaxed text-[#55443B]">
                            {locale === "hi" ? devta.guideSummaryHi : devta.guideSummaryEn}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleHighlightDevta(devta.code)}
                          data-testid={`wizard-highlight-${devta.code}`}
                          className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-[4px] border border-[#C8A25A] bg-[#FAF8F5] px-3 text-xs font-bold text-[#23150F] transition-colors hover:bg-[#23150F] hover:text-[#FAF8F5] cursor-pointer"
                        >
                          <Compass className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
                          <span>
                            {locale === "hi" ? "चक्र पर हाइलाइट करें" : "Highlight on Chakra"}
                          </span>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Deduplicated Modular Remedy Cards */}
              {recommendedProducts.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6E5B50]">
                    {locale === "hi"
                      ? "सुझावित बिना तोड़फोड़ उपाय (यंत्र व पट्टियां)"
                      : "Recommended Modular Remedies"}
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {recommendedProducts.map((product) => (
                      <article
                        key={product.id}
                        data-testid={`wizard-remedy-${product.id}`}
                        className="flex flex-col justify-between rounded-[4px] border border-[#C8A25A]/70 bg-[#FAF8F5] p-3.5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-md border border-[#E6DFD3] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-bold text-[#23150F]">
                              {locale === "hi" ? product.zoneBadgeHi : product.zoneBadgeEn}
                            </span>
                            <span className="tabular-nums font-display text-lg font-bold text-[#6E1D1B]">
                              ₹{product.priceInr.toLocaleString("en-IN")}
                            </span>
                          </div>
                          <h5 className="mt-2 font-display text-sm font-bold text-[#23150F]">
                            {locale === "hi" ? product.nameHi : product.nameEn}
                          </h5>
                          <p className="mt-1 text-xs text-[#6E5B50]">
                            {product.puritySpec} · {product.weightLabel}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleAddProduct(product.id)}
                            data-testid={`wizard-add-${product.id}`}
                            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-[#23150F] px-3 text-xs font-bold text-[#FAF8F5] transition-colors hover:bg-[#311E16] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
                            <span>{locale === "hi" ? "कार्ट में जोड़ें" : "Add to Cart"}</span>
                          </button>
                          <Link
                            href={`/shop/product/${product.slug}`}
                            onClick={() => {
                              if (mode === "modal") onClose?.();
                            }}
                            data-testid={`wizard-view-${product.id}`}
                            className="inline-flex min-h-11 items-center justify-center gap-1 rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#23150F] transition-colors hover:border-[#6E1D1B]"
                          >
                            <span>{locale === "hi" ? "विवरण देखें" : "View Details"}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#6E1D1B]" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (mode === "modal") {
    return (
      <div
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose?.();
          }
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#23150F]/55 p-3 sm:p-5"
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="devta-wizard-heading"
          data-testid="devta-wizard-modal"
          className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-[4px] border border-[#C8A25A] bg-[#FFFFFF] p-4 shadow-xl focus:outline-none sm:p-6"
        >
          {wizardBody}
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0 max-w-full rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-3.5 sm:p-5">
      {wizardBody}
    </div>
  );
}
