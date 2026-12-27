"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { buildWhatsAppUrl, getPublicContactFallbacks, siteConfig } from "@/config/site";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useDialogAccessibility(
  open: boolean,
  dialogRef: React.RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const previousActive =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0);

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
    };

    window.addEventListener("keydown", handleKeyDown);
    const frame = window.requestAnimationFrame(() => {
      const first = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      (first ?? dialogRef.current)?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActive?.isConnected) previousActive.focus();
    };
  }, [open, dialogRef]);
}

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
  const cartDialogRef = useRef<HTMLDivElement | null>(null);
  const inquiryDialogRef = useRef<HTMLDivElement | null>(null);

  useDialogAccessibility(isCartOpen, cartDialogRef, () => setIsCartOpen(false));
  useDialogAccessibility(inquiry.open, inquiryDialogRef, closeInquiry);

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
        <div className="fixed inset-0 z-50 flex justify-end bg-[#23150F]/50">
          <div
            ref={cartDialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Remedy shopping cart"
            data-testid="cart-drawer"
            className="flex h-full w-full max-w-md flex-col border-l border-[#E6DFD3] bg-[#FAF8F5]"
          >
            <div className="flex items-center justify-between border-b border-[#E6DFD3] bg-[#FFFFFF] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#6E1D1B]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#23150F]">
                  {locale === "hi" ? `रेमेडी कार्ट (${itemCount})` : `Remedy Cart (${itemCount})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart drawer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] border border-[#E6DFD3] text-[#23150F] hover:border-[#6E1D1B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Multi-Tier Milestones: 10% Bundle (2+ items) + Free Shipping (₹4,000+) */}
            <div className="border-b border-[#E6DFD3] bg-[#FFFFFF] px-5 py-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  data-testid="cart-bundle-milestone"
                  className={`inline-flex items-center gap-1 rounded-[4px] px-2.5 py-0.5 font-bold ${
                    itemCount >= 2
                      ? "bg-[#6E1D1B] text-[#FAF8F5]"
                      : "border border-[#E6DFD3] bg-[#FAF8F5] text-[#55443B]"
                  }`}
                >
                  {itemCount >= 2 ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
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
                  className={`inline-flex items-center gap-1 rounded-[4px] px-2.5 py-0.5 font-bold ${
                    remainingForFreeShippingInr === 0
                      ? "bg-[#6E1D1B] text-[#FAF8F5]"
                      : "border border-[#E6DFD3] bg-[#FAF8F5] text-[#6E1D1B]"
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

              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#23150F]">
                {remainingForFreeShippingInr === 0 ? (
                  <span className="flex items-center gap-1.5 text-[#6E1D1B]">
                    <Sparkles className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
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
                <span className="tabular-nums text-[#6E5B50]">{freeShippingProgressPct}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={freeShippingProgressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 w-full overflow-hidden rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5]"
              >
                <div
                  className="h-full rounded-[4px] bg-[#6E1D1B] transition-all duration-300"
                  style={{ width: `${freeShippingProgressPct}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-6 text-center">
                  <p className="font-display text-base font-semibold text-[#23150F]">
                    {locale === "hi" ? "आपका कार्ट खाली है" : "Your remedy cart is empty"}
                  </p>
                  <p className="mt-1.5 text-sm text-[#55443B]">
                    {locale === "hi"
                      ? "उत्तर के लिए कुबेर जी या ईशान के लिए श्री यंत्र जोड़ें।"
                      : "Add brass idols, energized yantras, or non-demolition strips aligned to your zones."}
                  </p>
                  <Link
                    href="/shop/all"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-semibold text-[#FAF8F5]"
                  >
                    {locale === "hi" ? "उपाय स्टोर देखें" : "Explore Remedy Store"}
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-block rounded-md border border-[#C8A25A]/55 bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-semibold text-[#23150F]">
                            {locale === "hi" ? product.zoneBadgeHi : product.zoneBadgeEn}
                          </span>
                          <h3 className="mt-1.5 font-display text-base font-bold text-[#23150F]">
                            <Link
                              href={`/shop/product/${product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="hover:text-[#6E1D1B]"
                            >
                              {locale === "hi" ? product.nameHi : product.nameEn}
                            </Link>
                          </h3>
                          <p className="text-xs text-[#6E5B50]">
                            {product.puritySpec} · {product.weightLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.nameEn}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] border border-[#E6DFD3] text-[#6E5B50] hover:border-[#6E1D1B] hover:text-[#6E1D1B] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-[4px] border border-[#E6DFD3]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.nameEn}`}
                            className="inline-flex min-h-11 min-w-11 items-center justify-center text-[#23150F] hover:bg-[#FAF8F5] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums px-3 text-sm font-semibold text-[#23150F]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label={`Increase quantity of ${product.nameEn}`}
                            className="inline-flex min-h-11 min-w-11 items-center justify-center text-[#23150F] hover:bg-[#FAF8F5] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="tabular-nums text-base font-bold text-[#23150F]">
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
              <div className="border-t border-[#E6DFD3] bg-[#FFFFFF] px-5 py-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#55443B]">
                    <span>{locale === "hi" ? "उप-योग" : "Subtotal"}</span>
                    <span className="tabular-nums">₹{subtotalInr.toLocaleString("en-IN")}</span>
                  </div>
                  {bundleDiscountInr > 0 && (
                    <div className="flex justify-between font-semibold text-[#6E1D1B]">
                      <span>{locale === "hi" ? "बंडल बचत (10%)" : "10% Multi-Remedy Bundle"}</span>
                      <span className="tabular-nums">-₹{bundleDiscountInr.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#E6DFD3] pt-2 text-base font-bold text-[#23150F]">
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
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-bold text-[#FAF8F5] hover:bg-[#7A1F1D]"
                    >
                      {locale === "hi" ? "WhatsApp द्वारा ऑर्डर करें" : "Proceed via WhatsApp Order"}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCopyText(cartSummaryText)}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-bold text-[#FAF8F5] hover:bg-[#7A1F1D] cursor-pointer"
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
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[4px] border border-[#6E1D1B] px-3 text-sm font-semibold text-[#6E1D1B] hover:bg-[#FAF8F5]"
                    >
                      {locale === "hi" ? "परामर्श के साथ जोड़ें" : "Pair with Consultation"}
                    </Link>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex min-h-11 items-center justify-center rounded-[4px] border border-[#E6DFD3] px-3 text-xs font-semibold text-[#6E5B50] hover:border-[#6E1D1B] cursor-pointer"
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

      {/* Inquiry Brief Dialog */}
      {inquiry.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#23150F]/55 p-4">
          <div
            ref={inquiryDialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={inquiry.subject}
            className="w-full max-w-lg rounded-[4px] border border-[#E6DFD3] bg-[#FFFFFF] p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[#23150F]">
                  {inquiry.subject}
                </h2>
                <p className="mt-1 text-sm text-[#55443B]">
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
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-[4px] border border-[#E6DFD3] text-[#23150F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-3.5 text-xs text-[#23150F]">
              {inquiry.summary}
            </pre>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {buildWhatsAppUrl(inquiry.summary) && (
                <a
                  href={buildWhatsAppUrl(inquiry.summary) ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#6E1D1B] px-4 text-sm font-bold text-[#FAF8F5]"
                >
                  Open WhatsApp
                </a>
              )}
              <button
                type="button"
                onClick={() => handleCopyText(inquiry.summary)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-[#23150F] px-4 text-sm font-semibold text-[#FAF8F5] cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? "Copied" : "Copy Inquiry Brief"}</span>
              </button>
              <Link
                href="/contact"
                onClick={closeInquiry}
                className="inline-flex min-h-11 items-center justify-center rounded-[4px] border border-[#E6DFD3] px-4 text-sm font-semibold text-[#23150F] hover:border-[#6E1D1B]"
              >
                {locale === "hi" ? "स्टूडियो संपर्क फॉर्म" : "Contact Studio"}
              </Link>
              <Link
                href="/consultation"
                onClick={closeInquiry}
                className="inline-flex min-h-11 items-center justify-center rounded-[4px] border border-[#E6DFD3] px-4 text-sm font-semibold text-[#23150F] hover:border-[#6E1D1B]"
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
