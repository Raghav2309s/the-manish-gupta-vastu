import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import {
  calculateAyadiShadvarga,
  calculateNumerology,
  evaluateZoneColor,
  reduceToSingleDigit,
  scoreHomeVastuChecklist,
} from "../src/lib/vastu-math.ts";
import { buildLocalBusinessJsonLd, buildWhatsAppUrl } from "../src/config/site.ts";
import { verifyRazorpayPaymentSignature } from "../src/lib/razorpay.ts";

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

test("Site config omits unconfigured phone, email, and streetAddress from JSON-LD", () => {
  const schema = buildLocalBusinessJsonLd();
  const address = schema.address as Record<string, string>;
  assert.equal(schema.name, "THE MANISH GUPTA (Vastu · Numerology)");
  assert.equal(address.addressLocality, "Jodhpur");
  assert.equal("telephone" in schema, false);
  assert.equal("email" in schema, false);
  assert.equal("streetAddress" in address, false);
  assert.equal(buildWhatsAppUrl("Hello"), null);
});

test("Razorpay HMAC-SHA256 payment signature verification", () => {
  const secret = "test_secret_123";
  const sig = createHmac("sha256", secret).update("order_1|pay_2").digest("hex");
  assert.equal(verifyRazorpayPaymentSignature("order_1", "pay_2", sig, secret), true);
  assert.equal(verifyRazorpayPaymentSignature("order_1", "pay_2", "bad_sig", secret), false);
});
