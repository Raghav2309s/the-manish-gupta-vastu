import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { StickyActionDock } from "@/components/StickyActionDock";
import { Footer } from "@/components/Footer";
import { buildLocalBusinessJsonLd, siteConfig } from "@/config/site";

const eczar = localFont({
  src: "./fonts/eczar-latin.woff2",
  display: "swap",
  weight: "500 700",
  variable: "--font-eczar",
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Eczar" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const eczarDevanagari = localFont({
  src: "./fonts/eczar-devanagari.woff2",
  display: "swap",
  weight: "500 700",
  variable: "--font-eczar",
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Eczar" },
    {
      prop: "unicode-range",
      value:
        "U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A",
    },
  ],
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  display: "swap",
  weight: "400 700",
  variable: "--font-manrope",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const notoDevanagari = localFont({
  src: "./fonts/noto-sans-devanagari-devanagari.woff2",
  display: "swap",
  weight: "400 700",
  variable: "--font-devanagari",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | ${siteConfig.taglineEn} — ${siteConfig.city}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Ethical, non-demolition Residential, Commercial & Industrial Factory Vastu Shastra, 45-Devta remedies, Vedic Numerology, and free Vastu calculators led by Manish Gupta in Jodhpur.",
  openGraph: {
    title: `${siteConfig.brandName} (${siteConfig.taglineEn})`,
    description:
      "Align your home, office, or factory without breaking a single wall. 45-Devta Vastu consultations, virgin brass remedies, and free Panch Tatva & Ayadi tools.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en"
      className={`${eczar.variable} ${eczarDevanagari.variable} ${manrope.variable} ${notoDevanagari.variable}`}
    >
      <body className="font-sans antialiased bg-[#FAF8F5] text-[#23150F] selection:bg-[#6E1D1B] selection:text-[#FAF8F5]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#6E1D1B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#FAF8F5]"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        <AppProvider>
          <div className="flex min-h-dvh flex-col">
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <CartDrawer />
            <StickyActionDock />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
