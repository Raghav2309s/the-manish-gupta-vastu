# Interactive 45-Devta Chakra, Devta/Product PDP & Calculator Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade **THE MANISH GUPTA (Vastu · Numerology, Jodhpur)** portal in `D:\Projects\Vastu` with the complete interactive 45-Devta Mandala (both Concentric Radial Chakra and 9×9 Paramasayika Grid with live inspector drawer & 30-second goal finder), modular Devta/Remedy Product Detail Pages (`/shop/product/[slug]`), enhanced `CartDrawer` milestones, and upgraded calculator UX—strictly styled in the Architectural Sanctuary palette (`#FAF7F2`, `#FFFFFF` + `#E5DEC9`, `#13382C`, `#C26D2D`, `#D4A84B`) and driven by modular data in `src/data/catalog.ts` and `src/data/devtas.ts`.

**Architecture:** All 45 Devta cells, symptoms, installation steps, comparisons, and FAQs live in typed data modules (`src/data/devtas.ts` and `src/data/catalog.ts`), allowing the client/owner to swap products, prices, weights, and bundle pairings in one place without touching UI components. The interactive Chakra component supports keyboard/touch/hover selection into a persistent live inspector panel (solving the mobile text-overlap and hover-only tooltip gaps observed on the reference site) while linking each cell directly to its dedicated `/shop/product/[slug]` detail route.

**Architecture Diagram:**
```mermaid
graph TD
    subgraph "Modular Data Layer"
        D[src/data/devtas.ts<br/>45 Devtas: Rings, Padas, Valence, Symptoms]
        C[src/data/catalog.ts<br/>Products, Bundles, Comparisons, FAQs]
        M[src/lib/vastu-math.ts<br/>16-Zone, Ayadi, Home Scorer, Numerology]
    end
    subgraph "Interactive UI Layer"
        CH[src/components/MandalaChakra45.tsx<br/>Radial + 9x9 Paramasayika Toggle & Inspector]
        WZ[src/components/DevtaFinderWizard.tsx<br/>Goal-to-Devta 2-Step Filter]
        PD[src/components/ProductDetailClient.tsx<br/>Above-Fold, Tabs, Symptoms, Steps, Bundle, FAQ]
        CA[src/components/CalculatorsSuite.tsx<br/>Example Presets + Project Type Chips]
    end
    D --> CH
    D --> WZ
    C --> CH
    C --> PD
    M --> CA
    CH -->|Select Devta / Link| PD
    WZ -->|Filter / Select| PD
```

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4 (`@theme inline`), Lucide icons, Node native test runner (`node --experimental-strip-types --test`), Playwright MCP.

**Spec:** [reference-ux-breakdown.md](file:///D:/Projects/Vastu/docs/reference-ux-breakdown.md)

## Global Constraints

- Brand & identity locked via [site.ts](file:///D:/Projects/Vastu/src/config/site.ts): `THE MANISH GUPTA` (`Vastu · Numerology`), practitioner `Manish Gupta`, city `Jodhpur`.
- Unconfigured contact fields (`whatsappNumber`, `phoneNumber`, `contactEmail`, `studioStreet`) MUST remain empty/env-driven with graceful UI fallbacks and MUST be omitted from JSON-LD when empty.
- Strict palette adherence: `#FAF7F2` (Warm Sandstone canvas), `#FFFFFF` (Pure Alabaster surfaces) with `1px solid #E5DEC9` borders, `#13382C` (Deep Temple Emerald), `#C26D2D` (Terracotta Copper), `#D4A84B` (Muted Brass Gold). Semantic valence tints for the 45-Devta outer ring must harmonize gently within this warm sanctuary palette (emerald-tinted `#ECF5F0` / `#13382C` for auspicious padas; muted terracotta `#FDF2EC` / `#C26D2D` for caution padas).
- Zero horizontal overflow at `1440×900`, `390×844`, and `320×700`; ≥44px touch targets; no competitor names, copy, phone numbers, or assets copied verbatim.

## Review Focus

- Clicking or keyboard-activating any of the 45 SVG cells (Center `C1`, 12 inner ring Devtas, 32 outer ring padas `N1–N8`, `E1–E8`, `S1–S8`, `W1–W8`) updates the live inspector without breaking mobile `390px` layout or clipping wedge labels.
- Swapping or removing a product entry in `src/data/catalog.ts` cleanly updates both `RemedyCard`, `/shop/[category]`, `/shop/product/[slug]`, Smart Pair bundles, and `CartDrawer` without broken links or NaN totals.
- Next.js 15 dynamic route `/shop/product/[slug]` awaits `params: Promise<{ slug: string }>` cleanly, pre-renders via `generateStaticParams`, and returns `notFound()` on unknown slugs.
- Symptom checkboxes, installation step tabs, and FAQ `<details>` accordions remain accessible via keyboard and screen readers with no focus-obscuring sticky bar overlap.
- All bilingual English / हिंदी labels toggle seamlessly across the new 45-Devta inspector and product sections.

---

### Task 1: Modular 45-Devta & Product Detail Data Layer (`src/data/devtas.ts`, `src/data/catalog.ts`)

**Files:**
- Create: `src/data/devtas.ts`
- Modify: `src/data/catalog.ts`
- Test: `tests/vastu-math.test.ts` (add structural integrity assertions for all 45 Devtas and product slugs)

**Interfaces:**
- Produces: `DEVTAS_45: DevtaCell[]` (exact 45 entries: 1 center `C1`, 12 inner `inner`, 32 outer `N1–N8`, `E1–E8`, `S1–S8`, `W1–W8` with `code`, `ring`, `gridPos` for 9×9 Paramasayika layout, `angleIndex`, `valence: 'auspicious' | 'caution' | 'core'`, `nameEn`, `nameHi`, `direction`, `element`, `goals`, `guideSummaryEn`, `guideSummaryHi`, `remedyEn`, `remedyHi`, `linkedProductId`) and extended `RemedyProduct` fields (`dimensions`, `dispatchNoteEn`, `symptomsEn/Hi`, `installStepsEn/Hi`, `pairWithProductId`, `comparisonRows`, `faqs`).

- [ ] **Step 1: Write failing integrity test in `tests/vastu-math.test.ts`**
  Assert `DEVTAS_45.length === 45` (`1` center + `12` inner + `32` outer), every outer code `N1..N8`, `E1..E8`, `S1..S8`, `W1..W8` is unique, and every `linkedProductId` / `pairWithProductId` resolves in `REMEDY_PRODUCTS`.
- [ ] **Step 2: Run test to verify it fails**
  Run: `npm test` -> FAIL (`src/data/devtas.ts` not found).
- [ ] **Step 3: Implement `src/data/devtas.ts` and extend `src/data/catalog.ts`**
  Store all 45 Devta cells, bilingual attributes, 9×9 grid coordinates, goal tags (`career`, `wealth`, `harmony`, `health`, `peace`, `business`, `industrial`), and modular PDP metadata (`symptoms`, `installSteps`, `pairWithProductId`, `comparisonRows`, `faqs`) so products can be swapped in one array.
- [ ] **Step 4: Run tests and typecheck**
  Run in PowerShell: `npm test; if ($LASTEXITCODE -eq 0) { npm run typecheck }` -> PASS (`0` errors).

---

### Task 2: Interactive 45-Devta Mandala (`MandalaChakra45.tsx`) & 30s Goal Finder (`DevtaFinderWizard.tsx`)

**Files:**
- Create: `src/components/MandalaChakra45.tsx`
- Create: `src/components/DevtaFinderWizard.tsx`
- Modify: `src/components/CompassHero.tsx` (keep 8-direction quick hero + add direct toggle/jump into full 45-Devta Mandala explorer)

**Interfaces:**
- Consumes: `DEVTAS_45`, `REMEDY_PRODUCTS`, `useApp()`
- Produces: `<MandalaChakra45 />` supporting view toggle (`Radial 45-Devta Chakra` ↔ `9×9 Paramasayika Grid`), direction filter chips (`All 45`, `N`, `NE`, `E`, `SE`, `S`, `SW`, `W`, `NW`, `Center`), compact mobile wedge codes (`N1–W8`) to prevent label overlap, and an adjacent live Inspector Panel showing active Devta specs, placement rule, guide link, and `View Product / Add Remedy` CTA.

- [ ] **Step 1: Build `MandalaChakra45.tsx` with synchronized Radial SVG + 9×9 Paramasayika Grid**
  Ensure every cell is a `<button>` (or focusable SVG element with `role="button"`, `tabIndex={0}`, `aria-pressed`) updating the live Inspector Panel (`aria-live="polite"`) rather than navigating away abruptly on first tap.
- [ ] **Step 2: Build `DevtaFinderWizard.tsx`**
  2-step goal & zone selector (`Goal -> Optional Direction -> Matching Devtas & Modular Remedies`) usable inline or as a modal dialog with Escape close.
- [ ] **Step 3: Verify typecheck cleanly**
  Run: `npm run typecheck`.

---

### Task 3: Modular Product & Devta Booster Detail Page (`/shop/product/[slug]`)

**Files:**
- Create: `src/app/shop/product/[slug]/page.tsx`
- Create: `src/components/ProductDetailClient.tsx`
- Modify: `src/components/RemedyCard.tsx` (add `"View Details"` link alongside `"Add to Cart"`)
- Modify: `src/components/CartDrawer.tsx` (upgrade progress bar to show multi-tier milestones: `10% Bundle (2+ items)` + `₹4,000 Free Shipping`)
- Modify: `src/app/sitemap.ts` (include all `/shop/product/[slug]` URLs)

**Interfaces:**
- Consumes: `REMEDY_PRODUCTS`, `DEVTAS_45`, `CASE_STUDIES`, `useApp()`
- Produces: Full modular PDP template matching Section 2 of `docs/reference-ux-breakdown.md`:
  1. Breadcrumb + 2-column Hero (SVG geometric gallery / emblem + specs `Purity`, `Dimensions`, `Weight` + Practitioner Authority card `Manish Gupta · Jodhpur` + Quantity stepper + `Add to Cart` & `Buy / Brief` CTAs + 4-item trust badges)
  2. Sticky Section Anchor Tabs (`Why this`, `Placement & Gita`, `Installation`, `Bundle`, `Outcomes`, `Compare`, `FAQ`)
  3. Interactive Symptom Checklist (clickable `<input type="checkbox">` cards with live counter *"X of 4 match your concern"*)
  4. 5-Step Installation Protocol (`Direction Verify`, `Muhurta`, `Purification`, `Placement`, `21-Day Routine`)
  5. Smart Pair Bundle Box (`Current Item + Complementary Item` with automatic savings & 1-click `"Add Pair to Cart"`)
  6. Illustrative Outcome Patterns + `Target Remedy vs Generic` Comparison Table + `<details>` FAQ Accordion (with `FAQPage` / `Product` JSON-LD)
  7. Scroll-activated Sticky Purchase Bar above/merged cleanly with `StickyActionDock` (zero mobile overlap).

- [ ] **Step 1: Implement `ProductDetailClient.tsx` and `/shop/product/[slug]/page.tsx`**
  Use `await params` (`Promise<{ slug: string }>`) and `generateStaticParams()` for all catalog products.
- [ ] **Step 2: Wire `RemedyCard.tsx` link + multi-milestone `CartDrawer.tsx` progress indicator**
- [ ] **Step 3: Run typecheck and production build**
  Run in PowerShell: `npm run typecheck; if ($LASTEXITCODE -eq 0) { npm run build }`
  Confirm all product routes generate statically (`● (SSG)`).

---

### Task 4: Calculators UX & Navigation Enhancements

**Files:**
- Modify: `src/components/CalculatorsSuite.tsx`
- Modify: `src/components/Header.tsx`
- Modify: `src/components/HomeClient.tsx` (integrate `<MandalaChakra45 />` preview/section & link directly to `/tools` and `/shop/product/[slug]`)
- Modify: `src/app/tools/page.tsx`

**Interfaces:**
- Enhances `CalculatorsSuite.tsx` with:
  - **4 Project Type Chips** (`Home`, `Shop / Office`, `Plot / Land`, `Factory`) + `"Load Example"` presets on the Home/Space Scorer & Ayadi calculator
  - **8-Direction Visual Selector + 16-Zone Toggle** in the Color Calculator matching the easy 8-direction card layout observed on `/vastu-color-calculator/` while keeping 16-zone precision
  - **Optional 45-Devta Mandala Hub tab/route** (`/tools#devta-mandala` or dedicated `/devtas` route linked from Header)

- [ ] **Step 1: Add `"Load Example"` + Project Type selector (`Home / Office / Plot / Factory`) to `CalculatorsSuite.tsx`**
- [ ] **Step 2: Add `45-Devta Chakra` navigation entry in `Header.tsx` and showcase on `HomeClient.tsx`**
- [ ] **Step 3: Run full verification suite**
  Run in PowerShell: `npm test; if ($LASTEXITCODE -eq 0) { npm run typecheck }; if ($LASTEXITCODE -eq 0) { npm run build }` -> PASS (`0` errors).
- [ ] **Step 4: Run Playwright MCP verification across Desktop (`1440×900`) and Mobile (`390×844` & `320×700`)**
  Test: clicking multiple cells in both Radial & 9×9 Mandala views, running the Goal Wizard, opening `/shop/product/kuber-ji-brass-8in` & checking symptom boxes + `"Add Pair to Cart"`, testing `"Load Example"` on `/tools`, verifying `0` console errors and `overflow === false`.
