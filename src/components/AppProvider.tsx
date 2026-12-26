"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { REMEDY_PRODUCTS, type RemedyProduct } from "@/data/catalog";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { MAX_CART_QUANTITY, validateStoredCart } from "@/lib/cart-storage";

export interface CartItem {
  product: RemedyProduct;
  quantity: number;
}

interface InquiryState {
  open: boolean;
  subject: string;
  summary: string;
}

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  items: CartItem[];
  itemCount: number;
  subtotalInr: number;
  bundleDiscountInr: number;
  finalTotalInr: number;
  freeShippingProgressPct: number;
  remainingForFreeShippingInr: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (productId: string, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  inquiry: InquiryState;
  openInquiry: (subject: string, summary: string) => void;
  closeInquiry: () => void;
  isPdpStickyActive: boolean;
  setIsPdpStickyActive: (active: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const CART_STORAGE_KEY = "tmg_vastu_cart_v1";
const LOCALE_STORAGE_KEY = "tmg_vastu_locale_v1";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [cartMap, setCartMap] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPdpStickyActive, setIsPdpStickyActive] = useState(false);
  const [inquiry, setInquiry] = useState<InquiryState>({
    open: false,
    subject: "",
    summary: "",
  });

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (savedLocale === "en" || savedLocale === "hi") {
        setLocaleState(savedLocale);
      }
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as unknown;
        const knownIds = new Set(REMEDY_PRODUCTS.map((product) => product.id));
        setCartMap(validateStoredCart(parsed, knownIds));
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartMap));
    } catch {
      // Ignore write failures
    }
  }, [cartMap, hydrated]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore write failures
    }
  };

  const toggleLocale = () => setLocale(locale === "en" ? "hi" : "en");

  const addToCart = (productId: string, openDrawer = true) => {
    const exists = REMEDY_PRODUCTS.some((p) => p.id === productId);
    if (!exists) return;
    setCartMap((prev) => ({
      ...prev,
      [productId]: Math.min((prev[productId] ?? 0) + 1, MAX_CART_QUANTITY),
    }));
    if (openDrawer) setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartMap((prev) => {
      const nextQty = (prev[productId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: Math.min(nextQty, MAX_CART_QUANTITY) };
    });
  };

  const removeFromCart = (productId: string) => {
    setCartMap((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const clearCart = () => setCartMap({});

  const items = useMemo<CartItem[]>(() => {
    return Object.entries(cartMap)
      .map(([id, quantity]) => {
        const product = REMEDY_PRODUCTS.find((p) => p.id === id);
        return product && quantity > 0 ? { product, quantity } : null;
      })
      .filter((entry): entry is CartItem => entry !== null);
  }, [cartMap]);

  const itemCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items],
  );

  const subtotalInr = useMemo(
    () => items.reduce((acc, item) => acc + item.product.priceInr * item.quantity, 0),
    [items],
  );

  // 10% bundle discount when 2+ remedies are combined in the drawer
  const bundleDiscountInr = useMemo(
    () => (itemCount >= 2 ? Math.round(subtotalInr * 0.1) : 0),
    [itemCount, subtotalInr],
  );

  const finalTotalInr = Math.max(0, subtotalInr - bundleDiscountInr);
  const threshold = siteConfig.freeShippingThresholdInr;
  const remainingForFreeShippingInr = Math.max(0, threshold - finalTotalInr);
  const freeShippingProgressPct = Math.min(100, Math.round((finalTotalInr / threshold) * 100));

  const openInquiry = (subject: string, summary: string) => {
    setInquiry({ open: true, subject, summary });
  };

  const closeInquiry = () => {
    setInquiry((prev) => ({ ...prev, open: false }));
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        items,
        itemCount,
        subtotalInr,
        bundleDiscountInr,
        finalTotalInr,
        freeShippingProgressPct,
        remainingForFreeShippingInr,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        inquiry,
        openInquiry,
        closeInquiry,
        isPdpStickyActive,
        setIsPdpStickyActive,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
