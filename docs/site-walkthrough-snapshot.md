# Website Walkthrough Snapshot — THE MANISH GUPTA (Vastu · Numerology, Jodhpur)

**Branch:** `main`  
**Build Baseline:** Next.js 15.5.29 (`35/35` routes generated, `21/21` unit tests passing, `0` TypeScript errors)  
**Audit Scope:** Live production build inspection (`1440×900`, `390×844`, `320×568`, EN & हिंदी) + code audit of `src/app/` and core UI components.

---

## 1. Complete `src/app/` Route Inventory

| Route | File & Primary Component | Status | Notes / Dependencies |
|---|---|---|---|
| `/` | `src/app/page.tsx` → `HomeClient` | **Complete UI (Awaiting Client Data)** | Calm 5-band editorial overview; inquiry CTAs use copyable brief fallback until `NEXT_PUBLIC_WHATSAPP_NUMBER` is set; portrait uses `MG` monogram and reviews are representative seeded quotes. |
| `/tools` | `src/app/tools/page.tsx` → `ToolsPageClient` (`MandalaChakra45`, `CalculatorsSuite`, `PanchangStrip`) | **Complete (Client-Interactive)** | Interactive 45-Devta Radial/9×9 Mandala, 30s Devta Finder modal, Zone Color, Ayadi Hasta, 60s Home Scorer, Moolank/Bhagyank, Panch Tatva table, seasonal Panchang strip, and bilingual methodology/limitation disclaimers. |
| `/numerology` | `src/app/numerology/page.tsx` → `NumerologyClient` | **Complete UI (Awaiting Contact/Booking Backend)** | Live Moolank, Bhagyank & alphanumeric House/Unit Number harmony workbench (`B-42`, `108`), 1–9 Navagraha grid, `Service` JSON-LD, and methodology disclaimer; inquiry uses WhatsApp/copyable brief fallback. |
| `/consultation` | `src/app/consultation/page.tsx` → `ConsultationClient` (`GuidedSelector`) | **UI Complete, Awaiting Backend/Storage/Payment** | 5 priced tiers (`₹2,100–₹15,500`), 3-step Guided Selector, and 4-item Pre-Booking Checklist work live; `<input type="file">` captures filename only (no binary upload) and submit prepares a text brief (no slot calendar or Razorpay charge). |
| `/shop` | `src/app/shop/page.tsx` → `ShopIndexRedirect` | **Complete (Redirect)** | Server redirect to `/shop/all`. |
| `/shop/[category]` | `src/app/shop/[category]/page.tsx` → `ShopCategoryClient` (`RemedyCard`) | **UI Complete, Awaiting Photos & Checkout Backend** | 5 SSG routes (`all`, `idols`, `yantras`, `strips-rods`, `remedies`) across 9 SKUs + `ItemList` JSON-LD + `localStorage` cart (`10%` 2+ bundle & `₹4,000+` free-shipping bar); uses geometric SVG product placeholders and inquiry-brief checkout. |
| `/shop/product/[slug]` | `src/app/shop/product/[slug]/page.tsx` → `ProductDetailClient` | **UI Complete, Awaiting Photos, Policies & Checkout** | 9 SSG PDPs with `Product` + `FAQPage` JSON-LD, specs, symptom self-check, 5-step install guide, pre-order completeness checklist, smart pair bundle, comparison table, FAQs, and sticky buy bar; uses SVG product placeholders. |
| `/academy` | `src/app/academy/page.tsx` → `AcademyClient` | **UI Complete, Awaiting Batch Dates & Payment** | 3 live cohort tiers (`₹22,500` / `₹22,500` / `₹70,000`) + `₹99,000` Mastery Bundle + `Course` JSON-LD; `₹4,500` seat-deposit CTAs prepare WhatsApp/copyable briefs without live Razorpay capture or published cohort dates. |
| `/guides` | `src/app/guides/page.tsx` → `GuidesIndexPage` (Server) | **Complete (6 Seeded Guides)** | Lists 6 study guides (45-Devta, Panch Tatva, Industrial Vastu, Ayadi, Bhagavad Gita, Vedic Numerology). Server-rendered body stays in English when `हिंदी` is toggled. |
| `/guides/[slug]` | `src/app/guides/[slug]/page.tsx` → `GuideDetailPage` (`GuideQuiz`) | **Complete (6 Seeded Guides + Quiz)** | 6 SSG articles with `Article` JSON-LD and interactive `+10 pt` quiz (quiz questions switch EN/हिंदी; article body and explanations remain English). |
| `/about` | `src/app/about/page.tsx` → `AboutClient` | **UI Complete, Awaiting Portrait Photo** | Bilingual bio, `Person` JSON-LD, ethical charter, 4-step consultation protocol, and 5-vertical directory; uses `MG` monogram avatar. |
| `/contact` | `src/app/contact/page.tsx` → `ContactClient` | **UI Complete, Awaiting Contact Env Vars & Lead API** | Jodhpur location panel + inquiry form with clean user-facing appointment fallbacks when contact env vars are unset; submits to WhatsApp or copyable brief modal. |
| `/robots.txt` | `src/app/robots.ts` → `robots()` | **Complete, Awaiting `NEXT_PUBLIC_SITE_URL`** | Allows search & AI crawlers; sitemap URL defaults to `http://localhost:3000/sitemap.xml` until production URL env var is configured. |
| `/sitemap.xml` | `src/app/sitemap.ts` → `sitemap()` | **Complete, Awaiting `NEXT_PUBLIC_SITE_URL`** | Emits 29 URLs (14 static/category + 9 PDPs + 6 guides); base domain defaults to `http://localhost:3000` until configured. |
| *App Shell* | `src/app/layout.tsx`, `globals.css`, `icon.svg` | **Complete, Awaiting `NEXT_PUBLIC_SITE_URL`** | Google Fonts (`Eczar`, `Manrope`, `Noto Sans Devanagari`), `ProfessionalService` JSON-LD (omits unset phone/email/street), `Header`, `Footer`, `CartDrawer`, `StickyActionDock`. |

---

## 2. Targeted Component Audit (Search, Config Hygiene & Trust Claims)

- **Dead Search Inputs (`0` found):**
  - `Header.tsx` renders live predictive search on both desktop (`#portal-predictive-search`) and mobile (`<md`), filtering verticals, 9 products, 8 compass/Devta directions, and 6 guides into an interactive `role="listbox"` dropdown (verified live with `"Numerology"` and `"Kuber"` in EN and हिंदी). *Note: pressing `Enter` does not navigate to a standalone `/search` page; users pick from the live suggestions.*
  - `Footer.tsx`, `HomeClient.tsx`, `ToolsPageClient.tsx`, `NumerologyClient.tsx`, `ConsultationClient.tsx`, and `ProductDetailClient.tsx` have zero dead inputs.
- **Exposed Internal Config / Path Strings (`0` found):**
  - Zero occurrences of `src/config/site.ts`, `NEXT_PUBLIC_*`, `RAZORPAY_*`, `"Configure in"`, `"Not yet configured"`, or `"Setup Pending"` across any UI component (enforced by automated test #14). Unset contact env vars render appointment-only guidance and the copyable inquiry brief modal.
- **Unverified Trust Claims & Placeholders to Confirm With Manish Gupta Before Public Launch:**
  - `Header.tsx` & `Footer.tsx`: `"100% Authentic Items"`, `"Free Shipping ₹4,000+"`, `"30-Day Returns"`, and `"1,000+ Families Guided"` — require stakeholder verification plus dedicated `/returns` and `/terms` legal policy routes.
  - `HomeClient.tsx`: `"10+ Yrs"` tenure, `"48 Hrs"` written report SLA, `MG` monogram avatar, and 3 concise seeded client reviews (`R. Sharma · Jodhpur`, `A. Kothari · Jaipur`, `V. Mehta · Marwar`) — replace or sign off with consented client testimonials and real portrait photography.
  - `ToolsPageClient.tsx` & `NumerologyClient.tsx`: Explicit bilingual **Methodology & Practical Limitations** banners frame outputs as preliminary educational/cultural guidance (no miracle guarantees).
  - `ConsultationClient.tsx`: Intro text says `"delivered within 48 hours"` while the Industrial card specifies `"48–72 Hr CAD Overlay Report"`; floor-plan picker says `"Attach Floor Plan"` in heading while only capturing the filename string until storage upload APIs are added.
  - `ProductDetailClient.tsx`: Metallurgy/dispatch claims (`"100% Virgin Brass"`, `"Solid Panchdhatu"`, `"Dispatched in 24–48 hrs from Jodhpur"`, `"30-Day Support"`) and sacred-geometry SVG placeholders need supplier assay sign-off, live stock readiness, and real product photography (`#outcomes` transparently labels case cards as `"Illustrative Practice Pattern"`).

---

## 3. Live Responsive & Bilingual UI State Summary

Verified against the production Next.js server (`next start`):

1. **Desktop (`1440×900`, EN & हिंदी):**
   - **Zero horizontal overflow** across `/`, `/tools`, `/numerology`, `/consultation`, and `/shop/product/kuber-ji-brass-8in` (`html`/`body` width `1424.67px` inside `1440px` viewport).
   - 2-row sticky Header (`141.33px` tall) cleanly separates Brand + Predictive Search + Locale/Cart controls from the 5 Practice Verticals + `Knowledge Centre` + `About Manish Gupta` + `Jodhpur Studio` nav bar and 4-item Emerald Trust Strip.
   - All 5 editorial bands on `/` render in order with balanced vertical rhythm; `StickyActionDock` sits fixed bottom-right (`411×57px`, `20px` bottom clearance).
2. **Mobile (`390×844` & Narrow `320×568`, EN & हिंदी):**
   - **Zero page-level horizontal overflow** on all 5 tested routes (`374.67/390px` and `304.67/320px`; wide reference/comparison tables on `/tools` and PDP scroll horizontally inside local `overflow-x-auto` containers).
   - Hamburger drawer opens all 8 grouped links cleanly; mobile predictive search returns bilingual hits.
   - **PDP Sticky Bar Clearance:** After scrolling `>600px` on `/shop/product/kuber-ji-brass-8in`, `[data-testid="pdp-sticky-bar"]` stacks cleanly above `[data-testid="sticky-action-dock"]` with a **`6.67px` vertical gap** (zero overlap) at both `390px` and `320px`.
   - **Minor `320px` Wrapping Note:** At `320px` viewport width, `"THE MANISH GUPTA"` wraps onto 3 lines in the top header bar next to the menu button, locale toggle, and cart button.
3. **EN ↔ `हिंदी` Toggle Behavior:**
   - Persists across routes via `localStorage` (`tmg_vastu_locale_v1`). On `/`, Devanagari headings and body copy render with clean matra clearance and intact shirorekha (`tracking-normal`).
   - **Partial-Translation Caveats:** `/guides` (server component) and `/guides/[slug]` article prose stay in English while Header/Footer switch to Hindi; on `/consultation` and `/tools`, primary headings, tier titles, deliverables, checklists, and disclaimers switch to Hindi while several form labels, duration strings, and the 16-zone table column headers remain English.
