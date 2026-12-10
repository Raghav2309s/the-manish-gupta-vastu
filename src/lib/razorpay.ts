import { createHmac, timingSafeEqual } from "crypto";

export interface RazorpayOrderPayload {
  amountInPaise: number;
  currency: "INR";
  receipt: string;
  notes: Record<string, string>;
}

/** Converts an INR price into Razorpay integer paise. */
export function buildRazorpayOrderPayload(
  amountInr: number,
  receipt: string,
  notes: Record<string, string> = {},
): RazorpayOrderPayload {
  return {
    amountInPaise: Math.round(amountInr * 100),
    currency: "INR",
    receipt,
    notes,
  };
}

/** Verifies Razorpay Checkout callback signature (order_id|payment_id). */
export function verifyRazorpayPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string,
  keySecret = process.env.RAZORPAY_KEY_SECRET ?? "",
): boolean {
  if (!keySecret || !orderId || !paymentId || !signature) return false;
  const expected = createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return timingSafeEqualHex(expected, signature);
}

/** Verifies X-Razorpay-Signature header on raw webhook request body. */
export function verifyRazorpayWebhookSignature(
  rawBody: string,
  signatureHeader: string,
  webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "",
): boolean {
  if (!webhookSecret || !rawBody || !signatureHeader) return false;
  const expected = createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
  return timingSafeEqualHex(expected, signatureHeader);
}

function timingSafeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}
