import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  NUMEROLOGY_PROFILES,
  UNIVERSAL_FACING_RULES,
  VASTU_16_ZONES,
  VASTU_8_DIRECTIONS,
  ZONE_ELEMENT_MAP,
  calculateAyadiShadvarga,
  calculateNumerology,
  calculateUniversalNumerologyCycle,
  evaluateFacingAlignment,
  evaluatePropertyNumberHarmony,
  evaluateZoneColor,
  getIstCalendarParts,
  reduceToSingleDigit,
  scoreHomeVastuChecklist,
  type RoomType,
} from "../src/lib/vastu-math.ts";
import {
  buildLocalBusinessJsonLd,
  buildMailtoHref,
  buildPhoneHref,
  buildWhatsAppUrl,
  getPublicContactFallbacks,
  getStudioLocationLabel,
  siteConfig,
} from "../src/config/site.ts";
import { verifyRazorpayPaymentSignature } from "../src/lib/razorpay.ts";
import {
  DEVTAS_45,
  getDevtaByCode,
  getDevtasForGoal,
  getDevtasForProduct,
  type DevtaCell,
  type DevtaGoal,
} from "../src/data/devtas.ts";
import {
  CATEGORY_LABELS,
  REMEDY_PRODUCTS,
  getPairedProduct,
  getProductById,
  getProductBySlug,
} from "../src/data/catalog.ts";
import { COMPASS_DIRECTIONS } from "../src/data/compass.ts";
import { polarToCartesian, wedgePath } from "../src/lib/svg-geometry.ts";
import { validateStoredCart } from "../src/lib/cart-storage.ts";
import { findUpcomingFestival } from "../src/lib/panchang.ts";
import { resolveSiteUrl } from "../src/config/site.ts";
import {
  DEVTA_DIRECTION_CHIPS,
  DEVTA_GOAL_META,
  DEVTA_VALENCE_META,
  getDeduplicatedProductsForDevtas,
  pickRepresentativeDevta,
} from "../src/lib/devta-ui.ts";
import { PRACTICE_VERTICALS, PRIMARY_NAV_ITEMS } from "../src/data/navigation.ts";
import { VASTU_GUIDES } from "../src/data/guides.ts";
import { CONSULTATION_SERVICES } from "../src/data/catalog.ts";
import {
  BOOKING_PREP_CHECKLIST,
  CALCULATOR_DISCLAIMERS,
  evaluateBookingTierCompleteness,
  evaluatePdpCompleteness,
  getPdpOrderChecklist,
} from "../src/data/disclaimers-checklists.ts";
import {
  getDailyBlogFeedStatus,
  getPublishedGuideBySlug,
  ingestDailyBlogDraftStub,
  listPublishedGuides,
} from "../src/lib/daily-blog-service.ts";

test("Ayadi Shadvarga converts feet to Hastas (1 Hasta = 1.5 ft) and applies exact mod formulas", () => {
  // 15 ft x 12 ft -> 10 Hastas x 8 Hastas -> Area A = 80 sq. Hastas
  const res = calculateAyadiShadvarga(15, 12, "feet");
  assert.equal(res.lengthHastas, 10);
  assert.equal(res.widthHastas, 8);
  assert.equal(res.areaSqHastas, 80);
  assert.equal(res.aya, (80 * 8) % 12); // 640 % 12 = 4
  assert.equal(res.vyaya, (80 * 9) % 10); // 720 % 10 = 0
  assert.equal(res.riksh, (80 * 8) % 27); // 640 % 27 = 19
  assert.equal(res.yoni, (80 * 3) % 8); // 240 % 8 = 0
  assert.equal(res.vara, (80 * 9) % 7); // 720 % 7 = 6
  assert.equal(res.tithi, (80 * 9) % 30); // 720 % 30 = 0
  assert.equal(res.ayaExceedsVyaya, true);
  assert.equal(res.yoniAuspicious, false);
});

test("Ayadi Shadvarga identifies auspicious odd Yoni (1, 3, 5, 7)", () => {
  // 3 Hastas x 3 Hastas -> A = 9 -> Yoni = (9 * 3) % 8 = 27 % 8 = 3 (Simha, auspicious)
  const res = calculateAyadiShadvarga(3, 3, "hastas");
  assert.equal(res.yoni, 3);
  assert.equal(res.yoniAuspicious, true);
});

test("16-Zone Panch Tatva evaluates Toilet in NE as anti-element conflict", () => {
  const res = evaluateZoneColor("Toilet", "NE");
  assert.equal(res.element, "Water");
  assert.equal(res.status, "conflict");
  assert.ok(res.recommendedProductIds.includes("brass-vastu-strip"));
  assert.ok(res.recommendedProductIds.includes("aluminium-vastu-strip"));
});

test("60-Second Home Vastu Scorer awards +12.5 ideal, +6 neutral, 0 severe", () => {
  const allIdeal = scoreHomeVastuChecklist({
    mainEntrance: "NE",
    kitchen: "SE",
    masterBedroom: "SW",
    mandir: "NE",
    toilets: "NW",
    undergroundTank: "N",
    overheadTank: "SW",
    staircase: "S",
  });
  assert.equal(allIdeal.totalScore, 100);
  assert.equal(allIdeal.severeCount, 0);

  const mixed = scoreHomeVastuChecklist({
    mainEntrance: "SW", // severe -> 0
    kitchen: "NE", // severe -> 0
    masterBedroom: "SW", // ideal -> 12.5
    mandir: "NW", // neutral -> 6
    toilets: "NW", // ideal -> 12.5
    undergroundTank: "N", // ideal -> 12.5
    overheadTank: "SW", // ideal -> 12.5
    staircase: "S", // ideal -> 12.5
  });
  assert.equal(mixed.totalScore, 68.5);
  assert.equal(mixed.severeCount, 2);
});

test("Moolank & Bhagyank reduce birth dates to 1-9 and map ruling planets", () => {
  assert.equal(reduceToSingleDigit(28), 1);
  const num = calculateNumerology(28, 8, 1985); // 28->1; 2+8+8+1+9+8+5 = 41 -> 5
  assert.equal(num.moolank, 1);
  assert.equal(num.moolankProfile.planetEn, "Sun (Surya)");
  assert.equal(num.bhagyank, 5);
  assert.equal(num.bhagyankProfile.planetEn, "Mercury (Budha)");
});

test("Site config provides Jodhpur defaults and omits unconfigured contact fields when empty", () => {
  assert.equal(siteConfig.studioStreet, "201, Mudit Mansion, Pal Road, Jodhpur");
  assert.equal(siteConfig.studioHoursEn, "Mon–Sat, 10am–6pm");
  assert.equal(siteConfig.phoneNumber, "+91 96101 43666");
  assert.equal(siteConfig.contactEmail, "contact@themanishgupta.in");
  assert.equal(getStudioLocationLabel(), "201, Mudit Mansion, Pal Road, Jodhpur");

  const defaultSchema = buildLocalBusinessJsonLd();
  const defaultAddress = defaultSchema.address as Record<string, string>;
  assert.equal(defaultSchema.name, "THE MANISH GUPTA (Vastu · Numerology)");
  assert.equal(defaultAddress.addressLocality, "Jodhpur");
  assert.equal(defaultAddress.streetAddress, "201, Mudit Mansion, Pal Road, Jodhpur");
  assert.equal(defaultSchema.telephone, "+91 96101 43666");
  assert.equal(defaultSchema.email, "contact@themanishgupta.in");
  assert.equal(buildWhatsAppUrl("Hello"), "https://wa.me/919610143666?text=Hello");

  const unconfiguredSchema = buildLocalBusinessJsonLd({
    ...siteConfig,
    phoneNumber: "",
    whatsappNumber: "",
    contactEmail: "",
    studioStreet: "",
  });
  const unconfiguredAddress = unconfiguredSchema.address as Record<string, string>;
  assert.equal("telephone" in unconfiguredSchema, false);
  assert.equal("email" in unconfiguredSchema, false);
  assert.equal("streetAddress" in unconfiguredAddress, false);
  assert.equal(buildWhatsAppUrl("Hello", ""), null);
});

test("Razorpay HMAC-SHA256 payment signature verification", () => {
  const secret = "test_secret_123";
  const sig = createHmac("sha256", secret).update("order_1|pay_2").digest("hex");
  assert.equal(verifyRazorpayPaymentSignature("order_1", "pay_2", sig, secret), true);
  assert.equal(verifyRazorpayPaymentSignature("order_1", "pay_2", "bad_sig", secret), false);
});

test("DEVTAS_45 contains exact 1+12+32 Devtas with unique codes, valences, and valid product links", () => {
  assert.equal(DEVTAS_45.length, 45);

  const center = DEVTAS_45.filter((d) => d.ring === "center");
  const inner = DEVTAS_45.filter((d) => d.ring === "inner");
  const outer = DEVTAS_45.filter((d) => d.ring === "outer");
  assert.equal(center.length, 1);
  assert.equal(inner.length, 12);
  assert.equal(outer.length, 32);

  assert.equal(center[0].code, "C1");
  assert.equal(center[0].nameEn, "Brahma");
  assert.equal(center[0].valence, "core");
  assert.equal(center[0].angleIndex, null);
  assert.equal(center[0].arcDeg, null);

  const expectedInnerNames = [
    "Bhudhar",
    "Aapaha",
    "Apavatsa",
    "Aryama",
    "Savita",
    "Savitra",
    "Vivasvan",
    "Indra",
    "Jaya",
    "Mitra",
    "Rudra",
    "Rajyakshama",
  ];
  assert.deepEqual(
    inner.map((d) => d.nameEn),
    expectedInnerNames,
  );
  const normDeg = (deg: number) => ((deg % 360) + 360) % 360;
  for (const [idx, d] of inner.entries()) {
    assert.equal(d.valence, "core");
    assert.equal(d.angleIndex, idx);
    assert.ok(d.arcDeg !== null);
    assert.ok(d.arcDeg.endDeg > d.arcDeg.startDeg);
    const prev: DevtaCell = inner[(idx + inner.length - 1) % inner.length];
    assert.equal(
      normDeg(d.arcDeg.startDeg),
      normDeg(prev.arcDeg!.endDeg),
      `Inner sector gap/overlap before ${d.code}`,
    );
  }
  const innerSpanSum = inner.reduce((acc, d) => acc + (d.arcDeg!.endDeg - d.arcDeg!.startDeg), 0);
  assert.equal(innerSpanSum, 360);
  assert.deepEqual(
    inner.map((d) => `${d.nameEn}:${d.direction}`),
    [
      "Bhudhar:N",
      "Aapaha:NE",
      "Apavatsa:NE",
      "Aryama:E",
      "Savita:SE",
      "Savitra:SE",
      "Vivasvan:S",
      "Indra:SW",
      "Jaya:SW",
      "Mitra:W",
      "Rudra:NW",
      "Rajyakshama:NW",
    ],
  );

  const expectedOuterCodes = [
    ...Array.from({ length: 8 }, (_, i) => `N${i + 1}`),
    ...Array.from({ length: 8 }, (_, i) => `E${i + 1}`),
    ...Array.from({ length: 8 }, (_, i) => `S${i + 1}`),
    ...Array.from({ length: 8 }, (_, i) => `W${i + 1}`),
  ];
  assert.deepEqual(
    outer.map((d) => d.code),
    expectedOuterCodes,
  );

  const expectedOuterNames = [
    "Roga", "Naga", "Mukhya", "Bhallat", "Soma", "Bhujag", "Aditi", "Diti",
    "Sikhi", "Parjanya", "Jayant", "Mahendra", "Surya", "Satya", "Bhrisha", "Aakash",
    "Anil", "Pusha", "Vitatha", "Grihakshat", "Yama", "Gandharva", "Bhringraj", "Mrigah",
    "Pitra", "Dauwarik", "Sugreev", "Pushpdant", "Varun", "Asur", "Shosha", "Papyakshma",
  ];
  assert.deepEqual(
    outer.map((d) => d.nameEn),
    expectedOuterNames,
  );

  const auspiciousCodes = new Set(["N4", "N5", "N8", "E3", "E4", "S2", "S3", "S4", "W3", "W4"]);
  for (const [idx, d] of outer.entries()) {
    assert.equal(d.angleIndex, idx);
    assert.equal(d.valence, auspiciousCodes.has(d.code) ? "auspicious" : "caution");
    assert.ok(d.arcDeg !== null);
    assert.equal(d.arcDeg.endDeg - d.arcDeg.startDeg, 11.25);

    const prevOuter: DevtaCell = outer[(idx + outer.length - 1) % outer.length];
    assert.equal(
      normDeg(d.arcDeg.startDeg),
      normDeg(prevOuter.arcDeg!.endDeg),
      `Outer wedge gap/overlap before ${d.code}`,
    );

    const midDeg = normDeg((d.arcDeg.startDeg + d.arcDeg.endDeg) / 2);
    const dir8Idx = Math.floor(normDeg(midDeg + 22.5) / 45) % 8;
    const zone16Idx = Math.floor(normDeg(midDeg + 11.25) / 22.5) % 16;
    assert.equal(d.direction, VASTU_8_DIRECTIONS[dir8Idx], `Direction mismatch on ${d.code}`);
    assert.equal(
      d.element,
      ZONE_ELEMENT_MAP[VASTU_16_ZONES[zone16Idx]],
      `Element mismatch on ${d.code}`,
    );
  }
  const outerSpanSum = outer.reduce((acc, d) => acc + (d.arcDeg!.endDeg - d.arcDeg!.startDeg), 0);
  assert.equal(outerSpanSum, 360);
  assert.deepEqual(outer[0].arcDeg, { startDeg: 315, endDeg: 326.25 });
  assert.deepEqual(outer[31].arcDeg, { startDeg: 303.75, endDeg: 315 });

  const uniqueCodes = new Set(DEVTAS_45.map((d) => d.code));
  assert.equal(uniqueCodes.size, 45);

  const productIds = new Set(REMEDY_PRODUCTS.map((p) => p.id));
  for (const d of DEVTAS_45) {
    assert.ok(productIds.has(d.linkedProductId), `Invalid linkedProductId on ${d.code}: ${d.linkedProductId}`);
    assert.ok(d.goals.length > 0, `Missing goals on ${d.code}`);
    assert.ok(d.nameHi.trim().length > 0);
    assert.ok(d.elementEn.trim().length > 0);
    assert.ok(d.elementHi.trim().length > 0);
    assert.ok(d.guideSummaryEn.trim().length > 0);
    assert.ok(d.guideSummaryHi.trim().length > 0);
    assert.ok(d.placementRuleEn.trim().length > 0);
    assert.ok(d.placementRuleHi.trim().length > 0);
    assert.ok(d.remedyEn.trim().length > 0);
    assert.ok(d.remedyHi.trim().length > 0);
  }
});

test("DEVTAS_45 maps cleanly to an exact non-overlapping 9x9 = 81 Paramasayika grid", () => {
  const occupied = Array.from({ length: 9 }, () => Array<string | null>(9).fill(null));
  let totalCovered = 0;

  for (const devta of DEVTAS_45) {
    const { rowStart, colStart, rowSpan, colSpan } = devta.gridPos;
    assert.ok(rowStart >= 1 && colStart >= 1, `Out of bounds start for ${devta.code}`);
    assert.ok(rowSpan >= 1 && colSpan >= 1, `Invalid span for ${devta.code}`);
    assert.ok(rowStart + rowSpan - 1 <= 9, `Row overflow for ${devta.code}`);
    assert.ok(colStart + colSpan - 1 <= 9, `Col overflow for ${devta.code}`);

    for (let r = rowStart; r < rowStart + rowSpan; r++) {
      for (let c = colStart; c < colStart + colSpan; c++) {
        assert.equal(
          occupied[r - 1][c - 1],
          null,
          `Grid cell (${r},${c}) double-occupied by ${occupied[r - 1][c - 1]} and ${devta.code}`,
        );
        occupied[r - 1][c - 1] = devta.code;
        totalCovered++;
      }
    }
  }

  assert.equal(totalCovered, 81);
  assert.equal(occupied[3][3], "C1"); // row 4, col 4
  assert.equal(occupied[5][5], "C1"); // row 6, col 6
  assert.equal(occupied[0][0], "N1"); // row 1, col 1
  assert.equal(occupied[0][8], "E1"); // row 1, col 9
  assert.equal(occupied[8][8], "S1"); // row 9, col 9
  assert.equal(occupied[8][0], "W1"); // row 9, col 1

  const innerCardinalCodes = new Set(["IN1", "IN4", "IN7", "IN10"]);
  for (const d of DEVTAS_45) {
    const area = d.gridPos.rowSpan * d.gridPos.colSpan;
    if (d.ring === "center") assert.equal(area, 9);
    else if (d.ring === "inner") assert.equal(area, innerCardinalCodes.has(d.code) ? 6 : 2);
    else assert.equal(area, 1);
  }
});

test("REMEDY_PRODUCTS preserves core IDs and populates modular PDP metadata", () => {
  const productIds = new Set<string>(REMEDY_PRODUCTS.map((p) => p.id));
  const productSlugs = new Set(REMEDY_PRODUCTS.map((p) => p.slug));
  assert.equal(productIds.size, REMEDY_PRODUCTS.length);
  assert.equal(productSlugs.size, REMEDY_PRODUCTS.length);

  for (const requiredId of [
    "kuber-ji-brass-8in",
    "brass-shree-yantra",
    "kamdhenu-cow-1kg",
    "brass-owl-idol",
    "brass-vastu-strip",
    "copper-vastu-strip",
    "aluminium-vastu-strip",
    "panchdhatu-vastu-rods",
    "vastu-yantra-kit",
  ]) {
    assert.ok(productIds.has(requiredId), `Missing preserved product id: ${requiredId}`);
  }

  for (const p of REMEDY_PRODUCTS) {
    assert.match(p.slug, /^[a-z0-9-]+$/, `Invalid slug format on ${p.id}: ${p.slug}`);
    assert.equal(p.categoryLabelEn, CATEGORY_LABELS[p.category].en);
    assert.equal(p.categoryLabelHi, CATEGORY_LABELS[p.category].hi);
    assert.ok(p.nameEn.trim().length > 0);
    assert.ok(p.nameHi.trim().length > 0);
    assert.ok(p.puritySpec.trim().length > 0);
    assert.ok(p.weightLabel.trim().length > 0);
    assert.ok(p.zoneBadgeEn.trim().length > 0);
    assert.ok(p.zoneBadgeHi.trim().length > 0);
    assert.ok(p.descriptionEn.trim().length > 0);
    assert.ok(p.descriptionHi.trim().length > 0);
    assert.ok(p.outcomeSubtitleEn.trim().length > 0);
    assert.ok(p.outcomeSubtitleHi.trim().length > 0);
    assert.ok(p.planetGuidanceEn.trim().length > 0);
    assert.ok(p.planetGuidanceHi.trim().length > 0);
    assert.ok(p.scripturalNoteEn.trim().length > 0);
    assert.ok(p.scripturalNoteHi.trim().length > 0);
    assert.ok(p.dimensions.trim().length > 0, `Missing dimensions on ${p.id}`);
    assert.ok(p.dispatchNoteEn.trim().length > 0);
    assert.ok(p.dispatchNoteHi.trim().length > 0);
    assert.ok(p.symptomsEn.length >= 4, `Expected >=4 symptomsEn on ${p.id}`);
    assert.equal(p.symptomsHi.length, p.symptomsEn.length);
    assert.equal(p.installStepsEn.length, 5, `Expected 5 installStepsEn on ${p.id}`);
    assert.equal(p.installStepsHi.length, 5, `Expected 5 installStepsHi on ${p.id}`);
    assert.notEqual(p.pairWithProductId, p.id, `Self-pairing detected on ${p.id}`);
    assert.ok(productIds.has(p.pairWithProductId), `Invalid pairWithProductId on ${p.id}`);
    assert.ok(p.comparisonRows.length >= 4, `Expected >=4 comparisonRows on ${p.id}`);
    assert.ok(p.faqs.length >= 3, `Expected >=3 faqs on ${p.id}`);
    assert.ok(Number.isFinite(p.mrpInr) && Number.isFinite(p.priceInr));
    assert.ok(p.mrpInr >= p.priceInr && p.priceInr > 0);
    assert.ok(p.symptomsEn.every((s) => s.trim().length > 0));
    assert.ok(p.symptomsHi.every((s) => s.trim().length > 0));
    assert.ok(p.installStepsEn.every((s) => s.title.trim().length > 0 && s.detail.trim().length > 0));
    assert.ok(p.installStepsHi.every((s) => s.title.trim().length > 0 && s.detail.trim().length > 0));
    assert.ok(
      p.comparisonRows.every(
        (r) =>
          r.criterionEn.trim().length > 0 &&
          r.criterionHi.trim().length > 0 &&
          r.targetedEn.trim().length > 0 &&
          r.targetedHi.trim().length > 0 &&
          r.genericEn.trim().length > 0 &&
          r.genericHi.trim().length > 0,
      ),
    );
    assert.ok(
      p.faqs.every(
        (f) =>
          f.questionEn.trim().length > 0 &&
          f.questionHi.trim().length > 0 &&
          f.answerEn.trim().length > 0 &&
          f.answerHi.trim().length > 0,
      ),
    );
  }
});

test("Catalog and Devta lookup helpers resolve products, pairs, goals, and external recommendations", () => {
  for (const p of REMEDY_PRODUCTS) {
    assert.equal(getProductById(p.id)?.id, p.id);
    assert.equal(getProductBySlug(p.slug)?.id, p.id);
    const paired = getPairedProduct(p);
    assert.ok(paired !== null, `Missing paired product for ${p.id}`);
    assert.notEqual(paired.id, p.id);
  }
  assert.equal(getProductById("non-existent-id"), null);
  assert.equal(getProductBySlug("non-existent-slug"), null);

  assert.equal(getDevtaByCode("C1")?.nameEn, "Brahma");
  assert.equal(getDevtaByCode("IN1")?.nameEn, "Bhudhar");
  assert.equal(getDevtaByCode("N4")?.nameEn, "Bhallat");
  assert.equal(getDevtaByCode("NOPE"), null);

  const allGoals: DevtaGoal[] = [
    "career",
    "wealth",
    "harmony",
    "health",
    "peace",
    "business",
    "industrial",
    "protection",
  ];
  for (const goal of allGoals) {
    const matches = getDevtasForGoal(goal);
    assert.ok(matches.length > 0, `Expected Devtas matching goal ${goal}`);
    assert.ok(matches.every((d) => d.goals.includes(goal)));
  }

  for (const p of REMEDY_PRODUCTS) {
    const devtas = getDevtasForProduct(p.id);
    assert.ok(devtas.length > 0, `Expected at least one Devta linked to ${p.id}`);
    assert.ok(devtas.every((d) => d.linkedProductId === p.id));
  }
  assert.deepEqual(getDevtasForProduct("non-existent-id"), []);

  for (const dir of COMPASS_DIRECTIONS) {
    assert.ok(
      getProductBySlug(dir.productSlug) !== null,
      `COMPASS_DIRECTIONS.${dir.direction}.productSlug (${dir.productSlug}) not found`,
    );
  }

  const rooms: RoomType[] = ["Bedroom", "Kitchen", "Toilet", "Mandir", "Office"];
  for (const room of rooms) {
    for (const zone of VASTU_16_ZONES) {
      const evaluation = evaluateZoneColor(room, zone);
      for (const prodId of evaluation.recommendedProductIds) {
        assert.ok(
          getProductById(prodId) !== null,
          `evaluateZoneColor(${room}, ${zone}) returned unknown product ${prodId}`,
        );
      }
    }
  }
});

test("SVG geometry helpers map compass angles cleanly and build valid wedge paths for all DEVTAS_45 arcs", () => {
  const north = polarToCartesian(150, 150, 100, 0);
  const east = polarToCartesian(150, 150, 100, 90);
  const south = polarToCartesian(150, 150, 100, 180);
  const west = polarToCartesian(150, 150, 100, 270);

  assert.ok(Math.abs(north.x - 150) < 1e-6 && Math.abs(north.y - 50) < 1e-6);
  assert.ok(Math.abs(east.x - 250) < 1e-6 && Math.abs(east.y - 150) < 1e-6);
  assert.ok(Math.abs(south.x - 150) < 1e-6 && Math.abs(south.y - 250) < 1e-6);
  assert.ok(Math.abs(west.x - 50) < 1e-6 && Math.abs(west.y - 150) < 1e-6);

  const in1Path = wedgePath(280, 280, 70, 168, -22.5, 22.5);
  assert.ok(in1Path.startsWith("M "));
  assert.ok(in1Path.endsWith("Z"));
  assert.ok(in1Path.includes("A 168 168 0 0 1"));
  assert.ok(in1Path.includes("A 70 70 0 0 0"));
  assert.equal(/NaN|Infinity/.test(in1Path), false);

  for (const cell of DEVTAS_45) {
    if (!cell.arcDeg) continue;
    const d = wedgePath(280, 280, 70, 168, cell.arcDeg.startDeg, cell.arcDeg.endDeg);
    assert.ok(d.startsWith("M ") && d.endsWith("Z"));
    assert.equal(/NaN|Infinity/.test(d), false, `Invalid wedgePath for ${cell.code}`);
  }
});

test("Devta UI helpers cover all directions, goals, valences, and deduplicate remedies", () => {
  assert.equal(DEVTA_DIRECTION_CHIPS.length, 10);
  assert.equal(DEVTA_DIRECTION_CHIPS[0].id, "ALL");
  assert.deepEqual(
    DEVTA_DIRECTION_CHIPS.slice(1).map((c) => c.id),
    ["C", "N", "NE", "E", "SE", "S", "SW", "W", "NW"],
  );

  const expectedGoals: DevtaGoal[] = [
    "career",
    "wealth",
    "harmony",
    "health",
    "peace",
    "business",
    "industrial",
    "protection",
  ];
  assert.deepEqual(
    DEVTA_GOAL_META.map((g) => g.id),
    expectedGoals,
  );
  for (const goal of DEVTA_GOAL_META) {
    assert.ok(goal.labelEn.trim().length > 0 && goal.labelHi.trim().length > 0);
    assert.ok(goal.descEn.trim().length > 0 && goal.descHi.trim().length > 0);
  }

  for (const v of ["auspicious", "caution", "core"] as const) {
    assert.ok(DEVTA_VALENCE_META[v].labelEn.trim().length > 0);
    assert.ok(DEVTA_VALENCE_META[v].labelHi.trim().length > 0);
  }

  for (const dir of ["C", "N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const) {
    const rep = pickRepresentativeDevta(dir);
    assert.ok(rep !== null, `Missing representative Devta for ${dir}`);
    assert.equal(rep.direction, dir);
  }
  assert.equal(pickRepresentativeDevta("N")?.valence, "auspicious");
  assert.equal(pickRepresentativeDevta("E")?.valence, "auspicious");

  const wealthDevtas = getDevtasForGoal("wealth");
  const deduped = getDeduplicatedProductsForDevtas(wealthDevtas);
  assert.ok(deduped.length > 0 && deduped.length < wealthDevtas.length);
  const uniqueIds = new Set(deduped.map((p) => p.id));
  assert.equal(uniqueIds.size, deduped.length);
});

function collectTsxFiles(dirPath: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dirPath)) {
    const full = join(dirPath, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...collectTsxFiles(full));
    } else if (full.endsWith(".tsx")) {
      results.push(full);
    }
  }
  return results;
}

test("UI components and routes never expose internal config paths, env var names, or setup-pending developer strings", () => {
  const uiFiles = [
    ...collectTsxFiles(join(process.cwd(), "src", "components")),
    ...collectTsxFiles(join(process.cwd(), "src", "app")),
  ];
  assert.ok(uiFiles.length >= 20);

  const forbiddenPatterns = [
    /src\/config\/site\.ts/i,
    /NEXT_PUBLIC_/,
    /RAZORPAY_/,
    /Configure in\b/i,
    /Not yet configured/i,
    /pending configuration/i,
    /Setup Pending/i,
    /नंबर सेट करें/,
  ];

  for (const file of uiFiles) {
    const source = readFileSync(file, "utf8");
    for (const pattern of forbiddenPatterns) {
      assert.equal(
        pattern.test(source),
        false,
        `Exposed internal config/setup pattern ${pattern} found in ${file}`,
      );
    }
  }
});

test("Public contact href builders and inquiry fallbacks handle unset contact env vars cleanly", () => {
  assert.equal(buildPhoneHref(""), null);
  assert.equal(buildPhoneHref("123"), null);
  assert.equal(buildPhoneHref("+91 98290 12345"), "tel:+919829012345");

  assert.equal(buildMailtoHref(""), null);
  assert.equal(buildMailtoHref("not-an-email"), null);
  assert.equal(
    buildMailtoHref("studio@themanishgupta.in", "Vastu Consultation"),
    "mailto:studio@themanishgupta.in?subject=Vastu%20Consultation",
  );

  for (const loc of ["en", "hi"] as const) {
    const fb = getPublicContactFallbacks(loc);
    assert.ok(fb.studioAddressNote.trim().length > 10);
    assert.ok(fb.whatsappFallback.trim().length > 10);
    assert.ok(fb.phoneFallback.trim().length > 10);
    assert.ok(fb.emailFallback.trim().length > 10);
    assert.ok(fb.inquiryModalGuidance.trim().length > 10);
    const combined = Object.values(fb).join(" ");
    assert.equal(/site\.ts|NEXT_PUBLIC_|Configure|Pending/i.test(combined), false);
  }
});

test("Navigation hierarchy covers exact 5 verticals plus Knowledge Centre and About Manish Gupta", () => {
  assert.equal(PRACTICE_VERTICALS.length, 5);
  assert.deepEqual(
    PRACTICE_VERTICALS.map((v) => v.labelEn),
    ["Vastu & Astro-Vastu", "Numerology", "Consultations", "Shop", "Academy"],
  );
  assert.deepEqual(
    PRACTICE_VERTICALS.map((v) => v.href),
    ["/tools", "/numerology", "/consultation", "/shop/all", "/academy"],
  );

  assert.equal(PRIMARY_NAV_ITEMS.length, 7);
  assert.deepEqual(
    PRIMARY_NAV_ITEMS.map((item) => item.labelEn),
    [
      "Vastu & Astro-Vastu",
      "Numerology",
      "Consultations",
      "Shop",
      "Academy",
      "Knowledge Centre",
      "About Manish Gupta",
    ],
  );
  assert.equal(PRIMARY_NAV_ITEMS[5].href, "/guides");
  assert.equal(PRIMARY_NAV_ITEMS[6].href, "/about");

  for (const item of PRIMARY_NAV_ITEMS) {
    assert.ok(item.labelHi.trim().length > 0);
  }
});

test("Dedicated Numerology helpers evaluate property/house number harmony and Knowledge Centre includes Numerology guide", () => {
  assert.equal(Object.keys(NUMEROLOGY_PROFILES).length, 9);

  // "B-42": B=2, 4, 2 -> compound 8 -> root 8 (Saturn)
  const resB42 = evaluatePropertyNumberHarmony("B-42", 1, 5);
  assert.ok(resB42 !== null);
  assert.equal(resB42.compoundTotal, 8);
  assert.equal(resB42.rootNumber, 8);
  assert.equal(resB42.profile.planetEn, "Saturn (Shani)");
  assert.equal(resB42.compatibility, "needs_tuning");

  // "108": 1+0+8 = 9 (Mars), harmonious with Moolank 1 (Sun) / Bhagyank 3 (Jupiter)
  const res108 = evaluatePropertyNumberHarmony("108", 1, 3);
  assert.ok(res108 !== null);
  assert.equal(res108.compoundTotal, 9);
  assert.equal(res108.rootNumber, 9);
  assert.equal(res108.compatibility, "harmonious");

  assert.equal(evaluatePropertyNumberHarmony("   ", 1, 5), null);

  assert.ok(
    VASTU_GUIDES.some((g) => g.category === "Vedic Numerology"),
    "Expected Knowledge Centre guides to include a Vedic Numerology guide",
  );

  // Dedicated route files exist
  const numerologyPage = join(process.cwd(), "src", "app", "numerology", "page.tsx");
  const aboutPage = join(process.cwd(), "src", "app", "about", "page.tsx");
  assert.ok(statSync(numerologyPage).isFile());
  assert.ok(statSync(aboutPage).isFile());
});

test("Calculator methodology & limitation disclaimers cover all 5 interactive tools in English and Hindi", () => {
  const requiredKeys = [
    "general",
    "devta-mandala",
    "zone-color",
    "ayadi",
    "home-scorer",
    "numerology",
  ] as const;

  for (const key of requiredKeys) {
    const entry = CALCULATOR_DISCLAIMERS[key];
    assert.ok(entry, `Missing disclaimer entry for ${key}`);
    assert.ok(entry.methodologyEn.trim().length > 25, `Short methodologyEn on ${key}`);
    assert.ok(entry.methodologyHi.trim().length > 20, `Short methodologyHi on ${key}`);
    assert.ok(entry.limitationEn.trim().length > 25, `Short limitationEn on ${key}`);
    assert.ok(entry.limitationHi.trim().length > 20, `Short limitationHi on ${key}`);
  }

  const toolsSource = readFileSync(
    join(process.cwd(), "src", "components", "ToolsPageClient.tsx"),
    "utf8",
  );
  const calcSource = readFileSync(
    join(process.cwd(), "src", "components", "CalculatorsSuite.tsx"),
    "utf8",
  );
  assert.ok(toolsSource.includes("tools-general-disclaimer"));
  assert.ok(toolsSource.includes("disclaimer-devta-mandala"));
  assert.ok(calcSource.includes("disclaimer-zone-color"));
  assert.ok(calcSource.includes("disclaimer-ayadi"));
  assert.ok(calcSource.includes("disclaimer-home-scorer"));
  assert.ok(calcSource.includes("disclaimer-numerology"));
});

test("PDP and Consultation Booking completeness checklists validate catalog items and render in UI", () => {
  for (const product of REMEDY_PRODUCTS) {
    const report = evaluatePdpCompleteness(product);
    assert.equal(report.uiComplete, true, `Expected UI completeness on PDP ${product.id}`);
    assert.equal(report.missingUiFields.length, 0);
    assert.ok(report.launchGaps.length >= 2);

    const checklistEn = getPdpOrderChecklist(product, "en");
    const checklistHi = getPdpOrderChecklist(product, "hi");
    assert.equal(checklistEn.length, 4);
    assert.equal(checklistHi.length, 4);
    assert.ok(checklistEn[0].detail.includes(product.zoneBadgeEn));
  }

  assert.equal(BOOKING_PREP_CHECKLIST.length, 4);
  for (const svc of CONSULTATION_SERVICES) {
    const report = evaluateBookingTierCompleteness(svc);
    assert.equal(report.uiComplete, true, `Expected UI completeness on service ${svc.id}`);
    assert.equal(report.missingUiFields.length, 0);
    assert.ok(report.launchGaps.length >= 2);
  }

  const pdpSource = readFileSync(
    join(process.cwd(), "src", "components", "ProductDetailClient.tsx"),
    "utf8",
  );
  const consultSource = readFileSync(
    join(process.cwd(), "src", "components", "ConsultationClient.tsx"),
    "utf8",
  );
  assert.ok(pdpSource.includes("pdp-completeness-checklist"));
  assert.ok(consultSource.includes("booking-completeness-checklist"));
});

test("docs/launch-readiness.md documents backend, API, payment, storage, admin, and stakeholder gaps", () => {
  const docPath = join(process.cwd(), "docs", "launch-readiness.md");
  assert.ok(statSync(docPath).isFile());
  const content = readFileSync(docPath, "utf8");

  for (const requiredTopic of [
    "Backend & Database",
    "API Route Gaps",
    "Payment Gateway",
    "File & Media Storage",
    "Admin, Fulfilment",
    "PDP & Booking Completeness",
    "Uncle Inputs Required",
  ]) {
    assert.ok(
      content.includes(requiredTopic),
      `Expected docs/launch-readiness.md to cover "${requiredTopic}"`,
    );
  }
});

test("HomeClient follows the luxury consultancy band flow and delegates heavy widgets to dedicated routes", () => {
  const homeSource = readFileSync(
    join(process.cwd(), "src", "components", "HomeClient.tsx"),
    "utf8",
  );
  const footerSource = readFileSync(
    join(process.cwd(), "src", "components", "Footer.tsx"),
    "utf8",
  );

  // Homepage bands lead into the pre-footer maroon booking CTA in Footer.
  const expectedMarkers = [
    "home-band-hero",
    "home-band-paths",
    "home-band-about",
    "home-band-approach",
    "home-band-numerology",
    "home-band-tools",
    "home-band-remedies-learning",
    "home-band-process",
    "home-band-reviews",
  ];
  let lastIdx = -1;
  for (const marker of expectedMarkers) {
    const idx = homeSource.indexOf(marker);
    assert.ok(idx > lastIdx, `Expected ${marker} in order inside HomeClient.tsx`);
    lastIdx = idx;
  }

  assert.ok(homeSource.includes("CompassWatermark"), "Expected rotating CompassWatermark in Home hero");
  assert.ok(homeSource.includes("More about Manish"), "Expected a direct link to the consultant profile");
  assert.ok(homeSource.includes("object-contain"), "Expected uncropped homepage image framing");
  assert.ok(footerSource.includes("prefooter-booking-cta"), "Expected deep maroon booking CTA band above Footer");
  assert.ok(footerSource.includes("CompassWatermark"), "Expected rotating CompassWatermark in Footer");

  const aboutSource = readFileSync(
    join(process.cwd(), "src", "components", "AboutClient.tsx"),
    "utf8",
  );
  assert.ok(aboutSource.includes("/images/manish-gupta-portrait.webp"));

  // Must link Free Tools preview to /tools#devta-mandala and Hero CTA to /consultation
  assert.ok(homeSource.includes("/tools#devta-mandala"));
  assert.ok(homeSource.includes('href="/consultation"'));

  // Must NOT dump heavy interactive calculators, full product grids, or long checklists on homepage
  for (const heavySymbol of [
    "CompassHero",
    "CalculatorsSuite",
    "MandalaChakra45",
    "DevtaFinderWizard",
    "RemedyCard",
    "GuidedSelector",
    "ACADEMY_TIERS",
    "REMEDY_PRODUCTS",
    "BOOKING_PREP_CHECKLIST",
  ]) {
    assert.equal(
      homeSource.includes(heavySymbol),
      false,
      `Heavy widget/data "${heavySymbol}" must live on its dedicated route, not HomeClient.tsx`,
    );
  }

  // Dedicated routes still house the moved interactive experiences
  const toolsSource = readFileSync(
    join(process.cwd(), "src", "components", "ToolsPageClient.tsx"),
    "utf8",
  );
  const numerologySource = readFileSync(
    join(process.cwd(), "src", "components", "NumerologyClient.tsx"),
    "utf8",
  );
  const shopSource = readFileSync(
    join(process.cwd(), "src", "components", "ShopCategoryClient.tsx"),
    "utf8",
  );
  const consultSource = readFileSync(
    join(process.cwd(), "src", "components", "ConsultationClient.tsx"),
    "utf8",
  );

  assert.ok(toolsSource.includes("MandalaChakra45") && toolsSource.includes("CalculatorsSuite"));
  assert.ok(numerologySource.includes("numerology-workbench"));
  assert.ok(shopSource.includes("RemedyCard") && shopSource.includes("REMEDY_PRODUCTS"));
  assert.ok(
    consultSource.includes("GuidedSelector") &&
      consultSource.includes("booking-completeness-checklist"),
  );
});

test("Header omits desktop/mobile search inputs, ARIA listbox markup, and orphaned search state", () => {
  const headerSource = readFileSync(
    join(process.cwd(), "src", "components", "Header.tsx"),
    "utf8",
  );

  for (const removedToken of [
    "portal-predictive-search",
    'type="search"',
    'role="listbox"',
    "SearchHit",
    "searchHits",
    "searchFocused",
    "setQuery",
    "REMEDY_PRODUCTS",
    "VASTU_GUIDES",
    "COMPASS_DIRECTIONS",
  ]) {
    assert.equal(
      headerSource.includes(removedToken),
      false,
      `Expected "${removedToken}" to be removed from Header.tsx`,
    );
  }

  for (const preservedToken of [
    "primary-nav",
    "mobile-nav-drawer",
    "locale-toggle",
    "cart-open-button",
    "whitespace-nowrap",
  ]) {
    assert.ok(
      headerSource.includes(preservedToken),
      `Expected "${preservedToken}" to remain intact in Header.tsx`,
    );
  }
});

test("Universal 32-Pada facing rules and Universal Numerology cycle enforce Vastu entrance invariants", () => {
  for (const dir of VASTU_8_DIRECTIONS) {
    const rule = UNIVERSAL_FACING_RULES[dir];
    assert.ok(rule, `Missing UNIVERSAL_FACING_RULES for ${dir}`);
    assert.ok(rule.universalSummaryEn.trim().length > 15);
    assert.ok(rule.universalSummaryHi.trim().length > 15);
  }

  assert.equal(UNIVERSAL_FACING_RULES.N.universalVerdict, "auspicious");
  assert.equal(UNIVERSAL_FACING_RULES.E.universalVerdict, "auspicious");
  assert.equal(UNIVERSAL_FACING_RULES.S.universalVerdict, "pada_selective");
  assert.equal(UNIVERSAL_FACING_RULES.W.universalVerdict, "pada_selective");
  assert.equal(UNIVERSAL_FACING_RULES.SW.universalVerdict, "caution");
  assert.equal(UNIVERSAL_FACING_RULES.SW.auspiciousPadas.length, 0);

  // No personal Moolank/Bhagyank profile may recommend South-West as a main entrance facing
  for (const profile of Object.values(NUMEROLOGY_PROFILES)) {
    assert.equal(
      profile.favorableDirections.includes("South-West"),
      false,
      `Numerology profile ${profile.number} must not recommend South-West main entrance facing`,
    );
    assert.ok(profile.personalZoneFocusEn.trim().length > 10);
    assert.ok(profile.personalZoneFocusHi.trim().length > 10);
  }

  // Universal caution overrides personal Rahu (4) / Saturn (8) affinity on SW main entrances
  const swForRahu = evaluateFacingAlignment("SW", 4, 8);
  assert.equal(swForRahu.universalVerdict, "caution");
  assert.equal(swForRahu.personalResonance, "universal_override");

  // West entrance for Saturn (8) / Rahu (4) is pada-selective and personally harmonious
  const westForSaturn = evaluateFacingAlignment("W", 8, 4);
  assert.equal(westForSaturn.universalVerdict, "pada_selective");
  assert.equal(westForSaturn.personalResonance, "harmonious");
  assert.ok(westForSaturn.auspiciousPadas.length >= 2);

  // Universal mode without DOB
  const universalEast = evaluateFacingAlignment("E");
  assert.equal(universalEast.universalVerdict, "auspicious");
  assert.equal(universalEast.personalResonance, "universal_only");

  // Universal Numerology Cycle: 2026-12-26 -> Universal Year 2026 = 1 (Sun), DOB 28-08 -> 1 + 8 + 1 = 10 -> 1
  const cycle = calculateUniversalNumerologyCycle(new Date("2026-12-26T00:00:00Z"), 28, 8);
  assert.equal(cycle.referenceYear, 2026);
  assert.equal(cycle.universalYear, 1);
  assert.equal(cycle.universalYearProfile.planetEn, "Sun (Surya)");
  assert.equal(cycle.personalYear, 1);
  assert.ok(cycle.alignmentNoteEn.trim().length > 15);
  assert.ok(cycle.alignmentNoteHi.trim().length > 15);
});

test("Daily-blog ingestion service layer serves curated guides and safely stubs remote ingestion", () => {
  const guides = listPublishedGuides();
  assert.ok(guides.length >= 6);
  assert.equal(
    getPublishedGuideBySlug("45-devta-energy-field-basics")?.slug,
    "45-devta-energy-field-basics",
  );
  assert.equal(getPublishedGuideBySlug("missing-slug"), null);

  const status = getDailyBlogFeedStatus("en");
  assert.equal(status.mode, "seeded_curated");
  assert.equal(/site\.ts|NEXT_PUBLIC_|RAZORPAY_|Pending/i.test(status.publicNote), false);

  const stubResult = ingestDailyBlogDraftStub({
    slug: "daily-vastu-note",
    titleEn: "Daily Vastu Note",
    bodyEn: "Balanced North-East morning light.",
  });
  assert.equal(stubResult.accepted, false);
  assert.equal(stubResult.mode, "stub_disabled");
});

test("Review fixes enforce PDP sticky dock coordination and Consultation 48-72 hr SLA alignment", () => {
  const dockSource = readFileSync(
    join(process.cwd(), "src", "components", "StickyActionDock.tsx"),
    "utf8",
  );
  const pdpSource = readFileSync(
    join(process.cwd(), "src", "components", "ProductDetailClient.tsx"),
    "utf8",
  );
  const consultSource = readFileSync(
    join(process.cwd(), "src", "components", "ConsultationClient.tsx"),
    "utf8",
  );

  assert.ok(dockSource.includes("isPdpStickyActive"));
  assert.ok(pdpSource.includes("setIsPdpStickyActive"));
  assert.ok(consultSource.includes("48–72"));
});

// ---------------------------------------------------------------------------
// P1 regression suite (docs/pre-commit-review.md P1-01 .. P1-06)
// ---------------------------------------------------------------------------

function readComponent(name: string): string {
  return readFileSync(join(process.cwd(), "src", "components", name), "utf8");
}

test("[P1-01] PDP sticky tab bar follows the measured header height via --site-header-h", () => {
  const header = readComponent("Header.tsx");
  const pdp = readComponent("ProductDetailClient.tsx");
  const css = readFileSync(join(process.cwd(), "src", "app", "globals.css"), "utf8");

  assert.ok(header.includes("ResizeObserver"), "Header must observe its own rendered height");
  assert.ok(header.includes("--site-header-h"), "Header must publish --site-header-h");
  assert.ok(css.includes("--site-header-h"), "globals.css must declare a --site-header-h fallback");
  assert.ok(pdp.includes("top-[var(--site-header-h)]"), "PDP tab bar must use the measured offset");
  assert.equal(pdp.includes("top-[8.5rem]"), false, "Hardcoded 8.5rem offset must be gone");
});

test("Utility strip scrolls outside the measured sticky navbar", () => {
  const header = readComponent("Header.tsx");
  const utilityStart = header.indexOf('data-testid="header-utility-strip"');
  const refStart = header.indexOf("ref={headerRef}");
  const stickyStart = header.lastIndexOf("<header", refStart);

  assert.ok(utilityStart >= 0 && utilityStart < stickyStart);
  assert.ok(header.slice(stickyStart).includes("md:h-[4.5rem]"));
});

test("Anchored consultation, numerology, and Devta sections clear the sticky navbar", () => {
  const offset = "scroll-mt-[calc(var(--site-header-h)+1.5rem)]";

  assert.ok(readComponent("ConsultationClient.tsx").includes(offset));
  assert.ok(readComponent("NumerologyClient.tsx").includes(offset));
  assert.ok(readComponent("ToolsPageClient.tsx").includes(offset));
});

test("Floating and mobile quick actions stay breakpoint-specific and hide over modals", () => {
  const dock = readComponent("StickyActionDock.tsx");

  assert.ok(dock.includes("isPdpStickyActive || isCartOpen || inquiry.open"));
  assert.ok(dock.includes("md:hidden"));
  assert.ok(dock.includes("fixed bottom-5 right-5"));
  assert.match(dock, /hidden h-14 w-14[^"]*md:flex/);
});

test("[P1-02] Header brand wordmark never truncates and scales with viewport below 375px", () => {
  const header = readComponent("Header.tsx");
  const brandLine = header
    .split(/\r?\n/)
    .find((line) => line.includes("font-display") && line.includes("whitespace-nowrap"));
  assert.ok(brandLine, "Brand wordmark span must stay whitespace-nowrap");
  assert.equal(/\btruncate\b/.test(brandLine), false, "Brand wordmark must not use truncate");
  assert.ok(/vw\)/.test(brandLine), "Brand wordmark must use viewport-relative sizing below 375px");

  // Cart badge overlays the icon on mobile so the brand gets the reclaimed width
  assert.ok(header.includes("absolute -right-1.5 -top-1.5"), "Mobile cart badge must overlay the icon");
});

test("[P1-03] Facing chips, mode switches, and PDP Devta chips meet the 44px touch target", () => {
  for (const file of ["NumerologyClient.tsx", "CalculatorsSuite.tsx"]) {
    const src = readComponent(file);
    assert.equal(/\bmin-h-8\b/.test(src), false, `${file} still has a 32px (min-h-8) control`);
  }

  const pdp = readComponent("ProductDetailClient.tsx");
  const chipStart = pdp.indexOf("linkedDevtas.slice(0, 5)");
  const chipBlock = pdp.slice(chipStart, pdp.indexOf("</Link>", chipStart));
  assert.ok(chipStart > 0 && chipBlock.includes("min-h-11"), "PDP Devta chips must be min-h-11");
  assert.equal(chipBlock.includes("min-h-8"), false);
});

test("[P1-04] Consultation tier cards render unique DOM ids", () => {
  const consult = readComponent("ConsultationClient.tsx");
  assert.equal(consult.includes("id={svc.category}"), false, "Category ids collide (residential x2)");
  assert.ok(consult.includes("id={svc.id}"));
  const ids = CONSULTATION_SERVICES.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length, "CONSULTATION_SERVICES ids must be unique");
});

test("[P1-05] Numerology math rejects NaN / invalid dates and computes calendar in IST", () => {
  // Explicit RangeError instead of silent NaN or downstream TypeError
  assert.throws(() => reduceToSingleDigit(Number.NaN), RangeError);
  assert.throws(() => reduceToSingleDigit(Number.POSITIVE_INFINITY), RangeError);
  assert.throws(() => calculateNumerology(Number.NaN, 8, 1985), RangeError);
  assert.throws(() => calculateUniversalNumerologyCycle(new Date("invalid")), RangeError);
  assert.throws(
    () => calculateUniversalNumerologyCycle(new Date("2026-12-26T00:00:00Z"), Number.NaN, 8),
    RangeError,
  );
  assert.throws(() => evaluateFacingAlignment("SW", Number.NaN), RangeError);
  assert.throws(() => getIstCalendarParts(new Date("invalid")), RangeError);

  // Existing behaviour preserved for valid inputs
  assert.equal(reduceToSingleDigit(0), 9);
  assert.equal(reduceToSingleDigit(-28), 1);

  // 2026-12-31T18:45Z is 2027-01-01 00:15 IST -> must not drift back to 2026
  assert.deepEqual(getIstCalendarParts(new Date("2026-12-31T18:45:00Z")), {
    year: 2027,
    month: 1,
    day: 1,
  });
  // 05:29 IST boundary still the same IST day; 18:29Z is 23:59 IST
  assert.deepEqual(getIstCalendarParts(new Date("2027-01-01T05:29:00+05:30")), {
    year: 2027,
    month: 1,
    day: 1,
  });
  assert.deepEqual(getIstCalendarParts(new Date("2026-12-31T18:29:00Z")), {
    year: 2026,
    month: 12,
    day: 31,
  });

  const newYearIst = calculateUniversalNumerologyCycle(
    new Date("2027-01-01T00:15:00+05:30"),
    28,
    8,
  );
  assert.equal(newYearIst.referenceYear, 2027);
  assert.equal(newYearIst.universalYear, 2); // 2+0+2+7 = 11 -> 2
  assert.equal(newYearIst.universalDay, reduceToSingleDigit(1 + 1 + 2));

  // Components must not compute "now" during render (static /numerology SSR vs hydration drift)
  for (const file of ["CalculatorsSuite.tsx", "NumerologyClient.tsx"]) {
    const src = readComponent(file);
    assert.equal(
      src.includes("calculateUniversalNumerologyCycle(new Date()"),
      false,
      `${file} must not call new Date() during render`,
    );
    assert.ok(src.includes("useClientReferenceDate"), `${file} must use the client reference date hook`);
  }
});

test("[P1-06] PDP linked Devta chips deep-link the exact Devta cell on /tools", () => {
  const pdp = readComponent("ProductDetailClient.tsx");
  assert.ok(
    pdp.includes("&devta=${cell.code}#devta-mandala"),
    "PDP Devta chip href must carry &devta=${cell.code}",
  );
});

test("Cart localStorage validation keeps only known valid integer quantities", () => {
  const known = new Set(["kuber-ji-brass-8in", "brass-shree-yantra"]);
  assert.deepEqual(
    validateStoredCart(
      {
        "kuber-ji-brass-8in": 3,
        "brass-shree-yantra": 250,
        unknown: 2,
        zero: 0,
        negative: -2,
        decimal: 1.5,
        infinite: Number.POSITIVE_INFINITY,
        text: "4",
      },
      known,
    ),
    {
      "kuber-ji-brass-8in": 3,
      "brass-shree-yantra": 99,
    },
  );
  assert.deepEqual(validateStoredCart(null, known), {});
  assert.deepEqual(validateStoredCart([], known), {});
});

test("Panchang returns no festival after the final hardcoded date", () => {
  const festivals = [
    { dateIso: "2027-01-14" },
    { dateIso: "2027-05-09" },
  ];
  assert.equal(findUpcomingFestival(festivals, new Date("2027-05-10T00:00:00+05:30")), null);

  const today = findUpcomingFestival(
    festivals,
    new Date("2027-01-14T10:00:00+05:30"),
  );
  assert.deepEqual(today, { festival: festivals[0], diffDays: 0 });
});

test("Production site URL resolution follows explicit, Vercel, and local fallback order", () => {
  assert.equal(
    resolveSiteUrl({
      NEXT_PUBLIC_SITE_URL: "https://example.com///",
      VERCEL_PROJECT_PRODUCTION_URL: "ignored.vercel.app",
    }),
    "https://example.com",
  );
  assert.equal(
    resolveSiteUrl({
      NEXT_PUBLIC_SITE_URL: "",
      VERCEL_PROJECT_PRODUCTION_URL: "vastu.vercel.app/",
    }),
    "https://vastu.vercel.app",
  );
  assert.equal(resolveSiteUrl({}), "http://localhost:3000");
});
