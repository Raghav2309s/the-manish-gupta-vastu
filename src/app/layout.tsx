import type { Metadata } from "next";
import { Eczar, Manrope, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { StickyActionDock } from "@/components/StickyActionDock";
import { Footer } from "@/components/Footer";
import { buildLocalBusinessJsonLd, siteConfig } from "@/config/site";

const eczar = Eczar({
  subsets: ["latin", "devanagari"],
  weight: ["500", "600", "700"],
  variable: "--font-eczar",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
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
      className={`${eczar.variable} ${manrope.variable} ${notoDevanagari.variable}`}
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
