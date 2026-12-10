/**
 * Shared SVG polar & annular sector geometry helpers used by CompassHero and MandalaChakra45.
 * Compass angles follow clockwise Vastu convention: 0° = North (top), 90° = East, 180° = South, 270° = West.
 */

export interface Point2D {
  x: number;
  y: number;
}

/** Converts polar radius + clockwise compass angle (0° at 12 o'clock) to SVG Cartesian coordinates. */
export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number): Point2D {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/** Normalizes any angle in degrees into [0, 360). */
export function normalizeAngleDeg(angleDeg: number): number {
  return ((angleDeg % 360) + 360) % 360;
}

/** Builds an SVG annular wedge path spanning [startDeg, endDeg] between innerR and outerR. */
export function wedgePath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number,
): string {
  const p1 = polarToCartesian(cx, cy, outerR, startDeg);
  const p2 = polarToCartesian(cx, cy, outerR, endDeg);
  const p3 = polarToCartesian(cx, cy, innerR, endDeg);
  const p4 = polarToCartesian(cx, cy, innerR, startDeg);
  const span = normalizeAngleDeg(endDeg - startDeg);
  const largeArcFlag = span > 180 ? 1 : 0;

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

/**
 * Computes an upright, legible rotation angle in [-45°, +45°] for outer 32-pada code labels:
 * North & South wall codes follow the arc tangentially; East & West wall codes follow the spoke radially.
 */
export function outerWedgeLabelRotation(midDeg: number): number {
  const norm = normalizeAngleDeg(midDeg);
  if (norm >= 315) return norm - 360;
  if (norm < 45) return norm;
  if (norm < 135) return norm - 90;
  if (norm < 225) return norm - 180;
  return norm - 270;
}

/**
 * Computes an upright radial text rotation in (-90°, +90°) for narrow 22.5° inner corner sectors
 * so longer Devta names fit along the radial spoke without touching sector borders.
 */
export function innerCornerLabelRotation(midDeg: number): number {
  const norm = normalizeAngleDeg(midDeg);
  return norm < 180 ? norm - 90 : norm + 90 - 360;
}
