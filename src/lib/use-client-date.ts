"use client";

import { useEffect, useState } from "react";

const SSR_FALLBACK_REFERENCE_DATE = new Date("2026-01-01T00:00:00+05:30");

/**
 * Returns a deterministic Asia/Kolkata reference Date during SSR and initial
 * hydration, then updates to the visitor's live clock after mount so static
 * prerenders never drift across midnight or year boundaries.
 */
export function useClientReferenceDate(): Date {
  const [referenceDate, setReferenceDate] = useState<Date>(SSR_FALLBACK_REFERENCE_DATE);

  useEffect(() => {
    setReferenceDate(new Date());
  }, []);

  return referenceDate;
}
