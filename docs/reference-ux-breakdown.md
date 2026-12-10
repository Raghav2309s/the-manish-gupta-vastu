# Reference Platform UI/UX & Interaction Breakdown

> **Purpose:** Structural, cell-by-cell UX, information architecture, and interaction audit gathered via Playwright inspection across desktop (`1440×900`) and mobile (`390×844`) viewports. All brand names, copy, pricing strings, phone numbers, and visual assets from the external site are omitted or abstracted; only architectural patterns, interaction mechanics, layout geometry, and conversion flows are documented for adaptation into **THE MANISH GUPTA (Vastu · Numerology, Jodhpur)** under the Architectural Sanctuary design system.

---

## 1. Interactive 45-Devta / Vastu Purusha Chakra (Two Complementary Views)

The reference system renders the 45-Devta Mandala in **two distinct visual representations** across its Devta hub and product finder pages:

### 1A. Concentric Radial Chakra (`viewBox="0 0 520 520"` & Compact `240×240`)
Observed on the Devta Booster Catalog hub (`<svg class="vbg-chakra">`):

| Ring | Radius / Geometry | Cell Count | Sectors & Labels | Interaction & Link Behavior |
|---|---|---|---|---|
| **Ring 0 — Center Bindu** | Central circle (`r ≈ 67` on 520px canvas) | 1 | **Brahma** (Brahmasthan / Center) | Anchor wraps `<circle>` + bilingual label; links directly to the Center Devta booster detail page. |
| **Ring 1 — Inner Mandala Ring** | Middle annulus split into 4 broad cardinal arcs + 8 corner arcs (`12` total segments) | 12 | **4 Cardinal Inner Devtas** (with `★` star marker): `Bhudhar` (N), `Aryama` (E), `Vivasvan` (S), `Mitra` (W).<br>**8 Corner/Intermediate Devtas** (with `◆` marker): `Aapaha`, `Apavatsa` (NE); `Savita`, `Savitra` (SE); `Indra`, `Jaya` (SW); `Rudra`, `Rajyakshama` (NW). | Amber/gold shaded sectors; clicking navigates directly to that Devta's dedicated booster/detail page; hover relies on native SVG `<title>` tooltips. |
| **Ring 2 — Outer 32-Pada Ring** | Outer annulus (`r_inner ≈ 187.2`, `r_outer ≈ 247`) divided into 32 uniform `11.25°` angular wedges (`8` per cardinal direction) | 32 | **North (`N1–N8`):** `Roga`, `Naga`, `Mukhya`, `Bhallat`, `Soma`, `Bhujag`, `Aditi`, `Diti`<br>**East (`E1–E8`):** `Sikhi`, `Parjanya`, `Jayant`, `Mahendra`, `Surya`, `Satya`, `Bhrisha`, `Aakash`<br>**South (`S1–S8`):** `Anil`, `Pusha`, `Vitatha`, `Grihakshat`, `Yama`, `Gandharva`, `Bhringraj`, `Mrigah`<br>**West (`W1–W8`):** `Pitra`, `Dauwarik`, `Sugreev`, `Pushpdant`, `Varun`, `Asur`, `Shosha`, `Papyakshma` | **Valence Color Coding:** Entrance-favorable padas (`N4`, `N5`, `N8`, `E3`, `E4`, `S2`, `S3`, `S4`, `W3`, `W4`) use soft green fill/stroke (`✓` prefix in tooltip); caution/defect padas use soft red fill/stroke (`⚠` prefix in tooltip). Each `<path>` + two rotated `<text>` nodes (Name + Pada Code) sits inside an `<a xlink:href="...">` linking directly to that Devta's detail/remedy route. |

**Observed Usability Friction to Fix in Our Build:**
- On mobile (`307×307` scaled SVG), long Devta names (`Papyakshma`, `Rajyakshama`, `Grihakshat`, `Bhringraj`) collide with adjacent `11.25°` wedge text.
- Hovering uses only native `<title>` tooltips and clicking immediately navigates away—there is **no live inline inspector drawer/panel** next to the wheel on tap/focus, and no keyboard `aria-pressed` selection state.

### 1B. Paramasayika 9×9 Grid (`viewBox="0 0 700 770"`)
Observed on the Vastu Devta guide hub (`<figure class="dp-map">`):

| Zone Tier | Grid Footprints (9×9 = 81 Padas) | Count | Cell Visuals & Behavior |
|---|---|---|---|
| **Center** | `3×3` central square (`216×216` px) | 1 | Brahma (`Brahmasthan`), warm gold highlight; cardinal labels (`NORTH` top, `EAST` right, `SOUTH` bottom, `WEST` left). |
| **Inner Cardinal** | Four `3×1` / `1×3` rectangles (`Bhudhar`, `Aryama`, `Vivaswan`, `Mitra`) | 4 | Pale element-tinted fills (Water/Air/Fire/Earth/Space) with gold cell borders. |
| **Inner Corner** | Eight `1×1` cells (`Rudra`, `Rajyakshama`, `Aapaha`, `Apavatsa`, `Savita`, `Savitra`, `Indra`, `Jaya`) | 8 | Diagonal corner anchors connecting center to perimeter. |
| **Outer Boundary** | Four `1×1` outer corners + twenty-eight `1×2` / `2×1` edge cells (`N1–N8`, `E1–E8`, `S1–S8`, `W1–W8`) | 32 | All 45 `<rect>` nodes sit inside `<a href="...">` with `<title>` hints (`Name · Direction · Function`). Below the diagram, direction filter pills (`All 45`, `North` … `Center`) reveal `.vd-card-details` blocks containing: practical placement rule, deep guide link, and `.vd-remedy-cta` linking straight to the matching Devta remedy product. |

### 1C. 30-Second Guided "Help Me Choose" Devta Finder & Filter Grid
Observed on the Devta Booster Catalog page:
- **Intent Pills + 30-Second Modal Wizard (`#vdfWizard`):** Step 1 presents an 8-goal grid (`Career growth`, `Money / wealth`, `Family harmony`, `Health`, `Relationships`, `Peace / sleep`, `Business growth`, `Protection`); Step 2 offers optional zone refinement (`Not sure — recommend best` or `C / E / SE / S / SW / W / NW / N / NE`) and filters/recommends matching Devta remedies.
- **Filter Controls:** Live text search (`#vdfSearch`) + sort dropdown (`Top picks first`, `Direction order`, `Pada code`) + reset button (`#vdfReset`) + 2-action cards (`Details` modal trigger + `Quick Buy →` cart action).

---

## 2. Product Detail Pages (Devta Boosters vs. Standard Brass Idols)

Both product families share a high-conversion top-to-bottom architecture, with Devta Boosters adding a deeper guided ritual/comparison funnel:

| Block # | Section / Component | Devta Field Booster Page Pattern | Brass Idol Product Page Pattern |
|---|---|---|---|
| **01** | **Breadcrumb & Above-the-Fold 2-Column Hero** | Left: Single large zoomable product canvas + modal zoom trigger.<br>Right: Pada code pill (`N5`) + Direction badge, H1 title, 1-line outcome subtitle, large sale price + strikethrough MRP + `% off` pill, tax & free-shipping line, physical spec bar (weight/dimensions/unit count), dispatch ETA pill, quantity stepper (`−` / `+`), dual CTAs (`Add to Cart` + `Buy Now`), WhatsApp expert prompt, and 4-icon micro-trust row (`Free Ship`, `Same-day dispatch`, `Secure pay`, `Expert help`). | Left: Main gallery frame + horizontal thumbnail strip (with video play thumbnails).<br>Right: Category pill, H1 title, 1-line benefit summary, rating line, bordered price box (`Sale Price`, `MRP`, `Save ₹X (% off)`), stock/dispatch line, 3 spec pills (`Material`, `Dimensions`, `Weight`), practitioner authority callout card (`Avatar + Years + Subscriber/Family count`), full-width stacked CTAs (`Add to Cart`, `Buy Now`), 6-tile trust grid, and WhatsApp query button. |
| **02** | **Sticky Section Anchor Tabs (`#dv3TabNav`)** | Horizontal sticky jump navigation: `Why this`, `Installation`, `Bundle`, `Outcomes`, `FAQ`, `More Devtas`, plus a utility `Quote` button. | Vertical scroll sections directly without tab bar (`Why this`, `About`, `Reviews`, `FAQ`, `Frequently bought together`). |
| **03** | **Astrology Kosht + Scriptural Anchor + Mega Bundle Row** | 3-column guidance triad (`#placement-guidance`): (1) Astrology Kosht/Planet mapping + free chart check prompt; (2) Related Bhagavad Gita chapter/verse theme card; (3) Multi-item Mega Bundle cross-sell card with net savings figure. | Summarized inside the 3-spec summary strip + practitioner advisory box. |
| **04** | **Interactive Symptom Checklist (`#why`)** | Heading *"If 2 or more apply to you"* + 4 clickable `<label><input type="checkbox">` cards describing zone-specific problems (cashflow spikes, stuck payments, low savings, stalled opportunities) for visitor self-diagnosis. | Numbered `01–05` bullet list of practical suitability use cases. |
| **05** | **60-Second Installation Walkthrough (`#install`)** | Video walkthrough cards + numbered **5-step installation protocol** (`1. Direction Verification`, `2. Auspicious Muhurta`, `3. Purification`, `4. Eye-Level Placement`, `5. 21-Day Consistency Routine`). | Covered in prose ("clean, eye-level placement, clutter-free zone") and FAQ accordion. |
| **06** | **Smart Pair Bundle Box (`#bundle`)** | 2-product horizontal pairing card (`Current Devta + Complementary Zone Devta`) showing combined strikethrough total vs. bundled total + `Save ₹X` badge + single `Add both` button. | `Frequently bought together` cross-sell module at page bottom. |
| **07** | **Client Outcome Cards (`#outcomes`)** | 3-column social-proof cards showing `Initials · City`, outcome quote, install date (`YYYY-MM`), and an explicit results-may-vary disclaimer beneath. | `Reviews` section with write-a-review action. |
| **08** | **Comparison Table** | Clean 3-column table (`Attribute` / `Targeted Devta Booster` / `Generic Yantra`) comparing 5 criteria: Targeting, Vastu Logic, Installation Clarity, Expert Support, and Long-Term Stability. | Not present on standard idol pages. |
| **09** | **About + Story + FAQ Accordion (`#faq`) + Same-Zone Cross-Sell (`#more`)** | Deep conceptual write-up, `<details>`/`<summary>` FAQ accordion (with `FAQPage` JSON-LD), link to deeper story guide, and 4-card grid of sibling Devtas in the same compass direction. | `About this idol` prose, `<details>` FAQs, and `Frequently bought together`. |
| **10** | **Persistent Bottom Sticky Buy Bar (`#dv3StickyBar` / `#idolStickyBar`)** | Appears after scrolling past hero: 44px thumbnail + Title + Sale/MRP price + `Buy` button. | Identical compact thumbnail + title + price + `Buy` sticky bar on scroll. |

---

## 3. Navigation, Bilingual Flow, Calculators & Responsive Patterns

### 3A. Global Navigation & Cart Mechanics
- **Header Row 1:** Brand mark + short tagline on left, wide predictive search bar (`input[type="search"]` + submit button) centered, Cart counter + Sign-in on right.
- **Header Row 2:** Primary category links (`Shop ▾` mega-dropdown grouping Idols, 45-Devta Boosters, Tools, Remedies, Oils, Digital CADs; `Courses`; `Blog ▾` mega-dropdown by scripture/topic with article counts; `Astro`; `Ask`; `Leaderboard`; primary pill CTA `Consult & Book →`).
- **Header Row 3:** Full-width dark contrast **4-Item Trust Strip** (`Authentic Items`, `Free Shipping ₹4,000+`, `Easy Returns`, `1,000+ Customers`).
- **Cart Drawer (`vgp-cart-panel`):** Features a **multi-tier milestone progress bar** (`₹3,000` / `₹4,000` / `₹5,000`) showing exact remaining spend to unlock free shipping or bundle tiers.

### 3B. Bilingual Flow (English / हिंदी)
- Observed via two mechanisms:
  1. **URL-based query switch (`?lang=hi` / `?lang=en`)** in blog & guide hubs.
  2. **Inline page-level switcher (`Choose language · भाषा चुनें: हिंदी / English`)** on calculator pages, paired with an optional **floating Audio TTS (`🔊 सुनें`) player** offering play/pause, skip, speed (`1x`), and `EN/HI` toggle.

### 3C. Calculator UX Patterns
- **Color Calculator (`/vastu-color-calculator/`):** Visual **8-Direction compass button grid** (`↗ NE`, `↑ N`, `↖ NW`, `→ E`, `← W`, `↘ SE`, `↓ S`, `↙ SW`) with bilingual labels, revealing colors, element, ruling Devta, placements, and avoid rules inline below + full reference table.
- **Bar Chart Calculator (`/vastu-bar-chart-calculator/`):** 4-chip **Project Type Selector** (`🏠 Home`, `🏪 Shop / Office`, `🌿 Plot / Land`, `🏭 Factory`) with `Load Example` helper, followed by **16-Direction area/strength numeric inputs** (`N` through `NNW`) rendering a balanced/weak/over-powered color-coded bar chart.
- **Ayadi Calculator (`/ayadi-calculator/`):** Clean 2-input + unit selector (`Feet / Metres`) with formula reference table explaining `Aaya > Vyaya`, `Odd Yoni`, `Nakshatra`, `Vara`, and `Tithi`.

### 3D. Mobile (`390×844`) vs. Desktop (`1440×900`) Behavior
- **Desktop (`1440×900`):** Multi-column hero splits, full horizontal navbar + search, 3–4 column grids, side-by-side Chakra + explanatory copy.
- **Mobile (`390×844`):**
  - Compact top bar: Hamburger (`vgp-nav-drawer-toggle`) + Logo + Cart icon; full-width search bar wraps cleanly below (`vgp-search-toggle` fallback).
  - Slide-out navigation drawer (`#vgpDrawer`) exposes grouped links (`Shop`, `Blog`, `Ask`, `Consultation`, `WhatsApp`, `Sign in`).
  - Dual floating corners (`WhatsApp help` left + `View Cart` pill right) — *note: on `390px` mobile PDPs, floating bottom widgets slightly overlap hero pricing/text if bottom clearance or unified dock layout isn't enforced.*
  - `svg.vbg-chakra` scales smoothly via `viewBox` (`307×307` on `390px`), with `scrollWidth: 375 <= 390` (`overflow: false`).
