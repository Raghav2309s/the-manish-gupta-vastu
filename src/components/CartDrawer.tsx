"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, getPublicContactFallbacks, siteConfig } from "@/config/site";

export function CartDrawer() {
  const {
    locale,
    items,
    itemCount,
    subtotalInr,
    bundleDiscountInr,
    finalTotalInr,
    freeShippingProgressPct,
    remainingForFreeShippingInr,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    inquiry,
    closeInquiry,
  } = useApp();

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isCartOpen) setIsCartOpen(false);
        if (inquiry.open) closeInquiry();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, setIsCartOpen, inquiry.open, closeInquiry]);

  const cartSummaryText = [
    `Order Inquiry — ${siteConfig.brandName} (${siteConfig.city})`,
    ...items.map(
      (i) => `- ${i.product.nameEn} x${i.quantity} (₹${(i.product.priceInr * i.quantity).toLocaleString("en-IN")})`,
    ),
    bundleDiscountInr > 0 ? `10% Multi-Remedy Bundle Savings: -₹${bundleDiscountInr.toLocaleString("en-IN")}` : "",
    `Total Payable: ₹${finalTotalInr.toLocaleString("en-IN")}`,
    remainingForFreeShippingInr === 0 ? "Shipping: FREE (₹4,000+ unlocked)" : "Standard Shipping",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappCartUrl = buildWhatsAppUrl(cartSummaryText);
  const contactFallbacks = getPublicContactFallbacks(locale);

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#13382C]/45">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Remedy shopping cart"
            data-testid="cart-drawer"
            className="flex h-full w-full max-w-md flex-col border-l border-[#E5DEC9] bg-[#FAF7F2]"
          >
            <div className="flex items-center justify-between border-b border-[#E5DEC9] bg-[#FFFFFF] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#13382C]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#13382C]">
                  {locale === "hi" ? `रेमेडी कार्ट (${itemCount})` : `Remedy Cart (${itemCount})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart drawer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[#E5DEC9] text-[#13382C] hover:border-[#13382C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Multi-Tier Milestones: 10% Bundle (2+ items) + Free Shipping (₹4,000+) */}
            <div className="border-b border-[#E5DEC9] bg-[#FFFFFF] px-5 py-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  data-testid="cart-bundle-milestone"
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                    itemCount >= 2
                      ? "bg-[#ECF5F0] text-[#13382C]"
                      : "border border-[#E5DEC9] bg-[#FAF7F2] text-[#3D5248]"
                  }`}
                >
                  {itemCount >= 2 ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#13382C]" aria-hidden="true" />
                      {locale === "hi" ? "10% बंडल छूट सक्रिय" : "Tier 1: 10% Bundle Active"}
                    </>
                  ) : locale === "hi" ? (
                    "10% बंडल के लिए 2+ आइटम जोड़ें"
                  ) : (
                    "Tier 1: Add 2+ items for 10% Bundle"
                  )}
                </span>
                <span
                  data-testid="cart-shipping-milestone"
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                    remainingForFreeShippingInr === 0
                      ? "bg-[#ECF5F0] text-[#13382C]"
                      : "border border-[#E5DEC9] bg-[#FAF7F2] text-[#9A4D16]"
                  }`}
                >
                  {remainingForFreeShippingInr === 0
                    ? locale === "hi"
                      ? "मुफ्त शिपिंग सक्रिय"
                      : "Tier 2: Free Shipping"
                    : locale === "hi"
                      ? `₹${siteConfig.freeShippingThresholdInr.toLocaleString("en-IN")}+ लक्ष्य`
                      : `Tier 2: ₹${siteConfig.freeShippingThresholdInr.toLocaleString("en-IN")}+`}
                </span>
              </div>

              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#13382C]">
                {remainingForFreeShippingInr === 0 ? (
                  <span className="flex items-center gap-1.5 text-[#13382C]">
                    <Sparkles className="h-4 w-4 text-[#C26D2D]" aria-hidden="true" />
                    {locale === "hi"
                      ? `₹${siteConfig.freeShippingThresholdInr.toLocaleString("en-IN")}+ पर मुफ्त शिपिंग अनलॉक हो गई!`
                      : `Free Shipping (₹${siteConfig.freeShippingThresholdInr.toLocaleString("en-IN")}+) unlocked!`}
                  </span>
                ) : (
                  <span>
                    {locale === "hi"
                      ? `मुफ्त शिपिंग के लिए ₹${remainingForFreeShippingInr.toLocaleString("en-IN")} और जोड़ें`
                      : `Add ₹${remainingForFreeShippingInr.toLocaleString("en-IN")} more for Free Shipping`}
                  </span>
                )}
                <span className="tabular-nums text-[#56685F]">{freeShippingProgressPct}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={freeShippingProgressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 w-full overflow-hidden rounded-full border border-[#E5DEC9] bg-[#FAF7F2]"
              >
                <div
                  className="h-full rounded-full bg-[#13382C] transition-all duration-300"
                  style={{ width: `${freeShippingProgressPct}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 text-center">
                  <p className="font-display text-base font-semibold text-[#13382C]">
                    {locale === "hi" ? "आपका कार्ट खाली है" : "Your remedy cart is empty"}
                  </p>
                  <p className="mt-1.5 text-sm text-[#3D5248]">
                    {locale === "hi"
                      ? "उत्तर के लिए कुबेर जी या ईशान के लिए श्री यंत्र जोड़ें।"
                      : "Add brass idols, energized yantras, or non-demolition strips aligned to your zones."}
                  </p>
                  <Link
                    href="/shop/all"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#13382C] px-4 text-sm font-semibold text-[#FAF7F2]"
                  >
                    {locale === "hi" ? "उपाय स्टोर देखें" : "Explore Remedy Store"}
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-block rounded-md border border-[#D4A84B] bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-semibold text-[#13382C]">
                            {locale === "hi" ? product.zoneBadgeHi : product.zoneBadgeEn}
                          </span>
                          <h3 className="mt-1.5 font-display text-base font-bold text-[#13382C]">
                            <Link
                              href={`/shop/product/${product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="hover:text-[#C26D2D]"
                            >
                              {locale === "hi" ? product.nameHi : product.nameEn}
                            </Link>
                          </h3>
                          <p className="text-xs text-[#56685F]">
                            {product.puritySpec} · {product.weightLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.nameEn}`}
                          className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-[#E5DEC9] text-[#56685F] hover:border-[#C26D2D] hover:text-[#C26D2D] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#E5DEC9]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.nameEn}`}
                            className="inline-flex min-h-9 min-w-9 items-center justify-center text-[#13382C] hover:bg-[#FAF7F2] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums px-3 text-sm font-semibold text-[#13382C]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label={`Increase quantity of ${product.nameEn}`}
                            className="inline-flex min-h-9 min-w-9 items-center justify-center text-[#13382C] hover:bg-[#FAF7F2] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="tabular-nums text-base font-bold text-[#13382C]">
                          ₹{(product.priceInr * quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-[#E5DEC9] bg-[#FFFFFF] px-5 py-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#3D5248]">
                    <span>{locale === "hi" ? "उप-योग" : "Subtotal"}</span>
                    <span className="tabular-nums">₹{subtotalInr.toLocaleString("en-IN")}</span>
                  </div>
                  {bundleDiscountInr > 0 && (
                    <div className="flex justify-between font-semibold text-[#13382C]">
                      <span>{locale === "hi" ? "बंडल बचत (10%)" : "10% Multi-Remedy Bundle"}</span>
                      <span className="tabular-nums">-₹{bundleDiscountInr.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#E5DEC9] pt-2 text-base font-bold text-[#13382C]">
                    <span>{locale === "hi" ? "कुल राशि" : "Total"}</span>
                    <span className="tabular-nums" data-testid="cart-final-total">
                      ₹{finalTotalInr.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  {whatsappCartUrl ? (
                    <a
                      href={whatsappCartUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#C26D2D] px-4 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B]"
                    >
                      {locale === "hi" ? "WhatsApp द्वारा ऑर्डर करें" : "Proceed via WhatsApp Order"}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCopyText(cartSummaryText)}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#C26D2D] px-4 text-sm font-bold text-[#FFFFFF] hover:bg-[#A6551B] cursor-pointer"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      <span>
                        {copied
                          ? locale === "hi"
                            ? "ऑर्डर विवरण कॉपी हो गया"
                            : "Order Summary Copied"
                          : locale === "hi"
                            ? "ऑर्डर सारांश कॉपी करें"
                            : "Copy Order Brief"}
                      </span>
                    </button>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href="/consultation"
                      onClick={() => setIsCartOpen(false)}
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-[#13382C] px-3 text-sm font-semibold text-[#13382C] hover:bg-[#FAF7F2]"
                    >
                      {locale === "hi" ? "परामर्श के साथ जोड़ें" : "Pair with Consultation"}
                    </Link>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#E5DEC9] px-3 text-xs font-semibold text-[#56685F] hover:border-[#C26D2D] cursor-pointer"
                    >
                      {locale === "hi" ? "खाली करें" : "Clear"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Graceful Direct Inquiry Fallback Dialog when WhatsApp number is not configured yet */}
      {inquiry.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#13382C]/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={inquiry.subject}
            className="w-full max-w-lg rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[#13382C]">
                  {inquiry.subject}
                </h2>
                <p className="mt-1 text-sm text-[#3D5248]">
                  {whatsappCartUrl || buildWhatsAppUrl(inquiry.summary)
                    ? locale === "hi"
                      ? `${siteConfig.practitionerName} को यह संरचित विवरण सीधे भेजें।`
                      : `Send this structured brief directly to ${siteConfig.practitionerName}.`
                    : contactFallbacks.inquiryModalGuidance}
                </p>
              </div>
              <button
                type="button"
                onClick={closeInquiry}
                aria-label="Close inquiry modal"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[#E5DEC9] text-[#13382C] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-3.5 text-xs text-[#13382C]">
              {inquiry.summary}
            </pre>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {buildWhatsAppUrl(inquiry.summary) && (
                <a
                  href={buildWhatsAppUrl(inquiry.summary) ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#C26D2D] px-4 text-sm font-bold text-[#FFFFFF]"
                >
                  Open WhatsApp
                </a>
              )}
              <button
                type="button"
                onClick={() => handleCopyText(inquiry.summary)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#13382C] px-4 text-sm font-semibold text-[#FAF7F2] cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? "Copied" : "Copy Inquiry Brief"}</span>
              </button>
              <Link
                href="/contact"
                onClick={closeInquiry}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#E5DEC9] px-4 text-sm font-semibold text-[#13382C] hover:border-[#C26D2D]"
              >
                {locale === "hi" ? "स्टूडियो संपर्क फॉर्म" : "Contact Studio"}
              </Link>
              <Link
                href="/consultation"
                onClick={closeInquiry}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#E5DEC9] px-4 text-sm font-semibold text-[#13382C] hover:border-[#13382C]"
              >
                {locale === "hi" ? "परामर्श बुकिंग फॉर्म" : "Go to Booking Form"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
