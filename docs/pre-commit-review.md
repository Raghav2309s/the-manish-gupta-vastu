# Micro-to-Macro Pre-Commit Review Ledger

**Repository:** `D:\Projects\Vastu` (`THE MANISH GUPTA — Vastu · Numerology, Jodhpur`)  
**Branch:** `main` (uncommitted working tree: `17` modified files, `4` untracked source/doc files — **not committed or pushed**)  
**Automated Gate Baseline:** `npm test` `31/31` PASS · `npm run typecheck` `0` errors · `npm run build` `35/35` routes built  
**Live Browser Verification:** Production `next start` inspected across `1440×900`, `1024×768`, `390×844`, and `320×568` in both **EN** and **हिंदी** (`0` console/hydration errors).

---

## 1. Diff & Hygiene Scan

### 1.1 Uncommitted Working-Tree Inventory (20 Source/Test Files)

| File | Change Type | Hygiene Status | Notes |
|---|---|---|---|
| `src/app/globals.css` | Modified (`+10`) | **OK** | Adds `--bg-surface-muted`, `--border-hairline`, `--shadow-editorial`, `.editorial-surface`. |
| `src/app/layout.tsx` | Modified (`+1/-1`) | **OK** | Adds selection contrast utilities; no unused imports. |
| `src/app/sitemap.ts` | Modified (`+2/-2`) | **OK** | Reads guides via `listPublishedGuides()`. |
| `src/app/guides/page.tsx` | Modified (`+7/-55`) | **OK** | Delegates to `GuidesIndexClient` + `listPublishedGuides()`. |
| `src/app/guides/[slug]/page.tsx` | Modified (`+14/-10`) | **P2** | Uses `getPublishedGuideBySlug()` + `GuideLanguageNotice`; header metadata/H1 order remains EN-first (`P2-01`). |
| `src/components/AppProvider.tsx` | Modified (`+5`) | **OK** | Adds `isPdpStickyActive` / `setIsPdpStickyActive`; zero unused types. |
| `src/components/Header.tsx` | Modified (`+10/-193`) | **P1** | All search inputs, `role="listbox"`, and orphaned search state/imports cleanly removed; brand wordmark truncates with `...` at `320px` (`P1-02`). |
| `src/components/Footer.tsx` | Modified (`+115/-95`) | **OK** | Full EN/हिंदी 4-column hairline sitemap, clean contact fallbacks, zero leaks. |
| `src/components/HomeClient.tsx` | Modified (`+224/-176`) | **OK** | 5-band editorial layout, zero heavy calculator/shop imports, zero overflow. |
| `src/components/ProductDetailClient.tsx` | Modified (`+11/-6`) | **P1** | Dock handoff works, but `sticky top-[8.5rem]` misaligns with search-free header (`P1-01`), Devta chips omit `&devta=` (`P1-06`), and chip height is `32px` (`P1-03`). |
| `src/components/StickyActionDock.tsx` | Modified (`+6/-1`) | **OK** | Cleanly unmounts while `isPdpStickyActive` is `true`; zero leaks or dead handlers. |
| `src/components/ConsultationClient.tsx` | Modified (`+124/-50`) | **P1 / P2** | 48–72 hr SLA & upload note aligned; duplicate `id="residential"` on tier cards (`P1-04`) and `320px` Hindi file-label ellipsis (`P2-01`). |
| `src/components/ToolsPageClient.tsx` | Modified (`+56/-38`) | **OK** | Bilingual jump bar + methodology disclaimers + `PanchangStrip`. |
| `src/components/CalculatorsSuite.tsx` | Modified (`+243/-35`) | **P1 / P2** | Universal 32-Pada facing evaluator works; segmented mode toggles are `32px` tall (`P1-03`) and several secondary status/Ayadi strings stay EN (`P2-01`). |
| `src/components/NumerologyClient.tsx` | Modified (`+112/-1`) | **P1 / P2** | Universal Year + Facing panel works; `N..NW` facing buttons are `32×32px` (`P1-03`). |
| `src/components/GuidesIndexClient.tsx` | New (`93` lines) | **OK** | Bilingual Knowledge Centre grid + `getDailyBlogFeedStatus()` banner. |
| `src/components/GuideLanguageNotice.tsx` | New (`38` lines) | **OK** | Localized back-link + Hindi-mode English reference notice. |
| `src/lib/daily-blog-service.ts` | New (`69` lines) | **P2** | Clean service boundary; punctuation-only slug normalizes to `"---"` (`P2-04`). |
| `src/lib/vastu-math.ts` | Modified (`+388/-7`) | **P1 / P2** | Universal 32-Pada rules intact; `NaN`/invalid `Date` unguarded and UTC-vs-IST midnight drift in `calculateUniversalNumerologyCycle` (`P1-05`). |
| `tests/vastu-math.test.ts` | Modified (`+141`) | **OK** | `25/25` passing assertions. |

### 1.2 Global Hygiene Checks
- **Unused imports / leftover debug logs:** `0` unused imports across all 20 touched files; `0` `console.*`, `debugger`, `TODO`, or `FIXME` statements in `src/`.
- **Search bar & config-leak audit (`Header.tsx`, `Footer.tsx`, `CartDrawer.tsx`, `ContactClient.tsx`, `StickyActionDock.tsx`):** `0` `<input type="search">` elements, `0` `#portal-predictive-search` nodes, `0` `role="listbox"` menus, `0` dead handlers, and `0` exposed internal config strings (`src/config/site.ts`, `NEXT_PUBLIC_*`, `RAZORPAY_*`, `"Configure in"`, `"Setup Pending"`).
- **Hardcoded `localhost` strings:** Only the intentional env fallback `siteConfig.siteUrl` (`src/config/site.ts:25` → `"http://localhost:3000"` when `NEXT_PUBLIC_SITE_URL` is unset).
- **Orphan / stale code noticed (`P2-05`):**
  - `src/components/CompassHero.tsx:40` (`288` lines) is no longer imported anywhere in `src/` after the 5-band `HomeClient` refactor.
  - `PracticeVerticalMeta.homeAnchor` (`src/data/navigation.ts:11,24,40,56,72,88`) references removed homepage IDs (`#vastu-astro-vastu`, `#consultations`, `#shop`, `#academy`) and is unreferenced.
  - Git on Windows warns `LF will be replaced by CRLF` on 8 newly written files.

---

## 2. Domain & Logic Edge-Case Audit

1. **South-West (`SW`) Universal Entrance Guardrail — `OK`:**
   - `UNIVERSAL_FACING_RULES.SW` (`src/lib/vastu-math.ts:908-923`) sets `universalVerdict: "caution"` and `auspiciousPadas: []`.
   - `0 / 9` profiles in `NUMEROLOGY_PROFILES` (`src/lib/vastu-math.ts:520-646`) recommend `"South-West"` in `favorableDirections` (Rahu `4` and Saturn `8` map to `["West", "North"]` for main entrances while reserving `SW` for solid cabin/storage mass).
   - Verified in code and live browser (`DOB = 1985-08-04`, Moolank `4`): selecting `SW` on both `/numerology` and `/tools` returns `"universal_override"` (`"सार्वभौमिक सावधानी"`), overriding personal planetary affinity.
2. **`0° / 360°` Compass Wrap-Around — `OK`:**
   - `DEVTAS_45` (`src/data/devtas.ts:110-113`) spans `IN1` (`-22.5°..22.5°`), `N4` (`348.75°..360°`), and `N5` (`0°..11.25°`), and `normalizeAngleDeg` / `wedgePath` (`src/lib/svg-geometry.ts:21-46`) emit valid closed SVG paths with zero `NaN` coordinates across all 45 cells.
3. **Unguarded `NaN` / Invalid `Date` & UTC-vs-IST (`+05:30`) Drift — `P1` (`P1-05`):**
   - `reduceToSingleDigit(NaN)` (`src/lib/vastu-math.ts:648-657`) returns `NaN`, causing `calculateNumerology(NaN, NaN, NaN)` (`src/lib/vastu-math.ts:666-677`) to return `undefined` profiles and `calculateUniversalNumerologyCycle(new Date("invalid"))` (`src/lib/vastu-math.ts:1112-1156`) to throw `TypeError: Cannot read properties of undefined (reading 'planetEn')`.
   - `calculateUniversalNumerologyCycle` reads `getUTCFullYear()`, `getUTCMonth()`, and `getUTCDate()` (`src/lib/vastu-math.ts:1116-1118`). Between `00:00` and `05:29` IST (`UTC+05:30`, Jodhpur local time) on Jan 1 (e.g., `2027-01-01T00:15:00+05:30`), it computes `referenceYear = 2026` instead of `2027`, and `new Date()` inside `useMemo` (`src/components/CalculatorsSuite.tsx:166`, `src/components/NumerologyClient.tsx:39`) can drift across SSR vs. hydration at midnight.
4. **Property Unit Alphanumeric Noise & Non-Calendar Tuples — `P2` (`P2-02`):**
   - `evaluatePropertyNumberHarmony("---", 1, 5)` and `"000"` safely return `null` (`src/lib/vastu-math.ts:731-748`). However, free-text inputs with descriptive words like `"#B/42 (2nd Floor)"` include letters from `"2NDFLOOR"` in the Chaldean sum (`compoundTotal = 46 -> root 1`) instead of isolating `"B-42"` (`compoundTotal = 8`).
   - `calculateNumerology(31, 2, 2026)` does not validate real calendar day/month ranges when called outside `<input type="date">`, and `reduceToSingleDigit(0)` maps `0 -> 9`.
5. **`daily-blog-service.ts` & `HINDU_FESTIVALS` Date Boundaries — `P2` (`P2-03`, `P2-04`):**
   - `ingestDailyBlogDraftStub({ slug: "   ///   ", ... })` (`src/lib/daily-blog-service.ts:61-65`) produces `slug: "---"` rather than trimming leading/trailing hyphens to fall back to `"untitled-draft"`.
   - `PanchangStrip.tsx:22` (`sorted.find((f) => f.diffDays >= 0) ?? { ...sorted[0], diffDays: Math.abs(sorted[0].diffDays) }`): after `2027-05-09` (when all 6 static `HINDU_FESTIVALS` in `src/data/guides.ts:272-327` have negative `diffDays`), `sorted[0]` picks the oldest past festival (`2026-11-08`) and displays `"Dhanteras & Diwali · 188+ Days Left"`.

---

## 3. Pixel-Level UI & Bilingual Checks (`1440×900`, `1024×768`, `390×844`, `320×568`)

1. **Header (`src/components/Header.tsx`):**
   - **Single-line at `320×568`:** `"THE MANISH GUPTA"` stays on **1 line** (`h = 15.63px`), **but** `truncate` clips the last 4 characters to **`"THE MANISH G..."`** (`w = 106.74px`, EN & हिंदी) (`P1-02`). Full brand name renders at `390×844` (`w = 138.90px`) and `1440×900` (`w = 178.58px`).
   - **Touch targets & nav wrapping:** Hamburger (`44×44px`), `locale-toggle` (`52.59×44px`), and `cart-open-button` (`59.33×44px`) all meet `>=44px` at `320px`. Desktop Row 2 nav fits all 7 links + `Jodhpur Studio` on **1 single row** at both `1440×900` and `1024×768` (EN & हिंदी).
2. **Homepage (`src/components/HomeClient.tsx`):**
   - **5-band rhythm & overflow:** `0` horizontal overflow at `1440px`, `1024px`, `390px`, and `320px` (EN & हिंदी). Crisp `1px` hairlines (`#E5DEC9`) and `.editorial-surface` elevation render cleanly.
   - **3-Ring Mandala SVG (`CompactMandalaPreviewSvg`):** `258.67×258.67px` (`1440px`) and `228.67×228.67px` (`320px`/`390px`); `N/E/S/W` markers and `ब्रह्मस्थान` center text render unclipped (note: `ब्रह्मस्थान` at `fontSize="8.5"` renders ~`8.7px` tall on mobile — legible, slightly small).
   - **Review cards (`home-band-reviews`):** Identical equal heights at `1440×900` (`392×216px` EN, `392×168px` हिंदी).
3. **PDP (`src/components/ProductDetailClient.tsx`) & `StickyActionDock.tsx`:**
   - **Bottom sticky handoff — `OK`:** At `scrollY = 0`, `sticky-action-dock` is visible and `pdp-sticky-bar` count is `0`. At `scrollY > 520`, `sticky-action-dock` unmounts (`count = 0`) and `pdp-sticky-bar` renders alone (`350.67×69.33px` at `390px`, `280.67×69.33px` at `320px`). Adding qty `2` updates `cart-count-badge` to `"2"` (`₹7,400 - ₹740 = ₹6,660`), and scrolling back to `y = 0` restores `sticky-action-dock`.
   - **Top sticky anchor bar misalignment — `P1` (`P1-01`):** `ProductDetailClient.tsx:367` hardcodes `sticky top-[8.5rem]` (`136px`), while the search-free `<header>` measures `118.67px` at `390×844` (**`17.33px` transparent gap** where scrolled headings peek through above the tab bar), `141.33px` at `1440×900` (**`5.33px` overlap**), and `150.67px` at `320×568` (**`14.67px` overlap**).
4. **Consultation, Tools, Numerology & Guides (`हिंदी` Mode):**
   - `/consultation` (`320×568` हिंदी): `48` / `48–72` hr SLA and floor-plan storage note render cleanly without page overflow (`body w = 304.67px`); file button label truncates to `"नक्शा फ़ाइल चिह्नित करें (वैक..."` (`P2-01`).
   - Touch targets `<44px` (`P1-03`): `/numerology` `N..NW` buttons (`32×32px`) and `/tools` segmented mode toggles (`32px` tall).
   - Devanagari typography: zero clipped matras or broken shirorekha lines across `/`, `/consultation`, `/tools`, `/numerology`, `/guides`, and `/guides/45-devta-energy-field-basics`.

---

## 4. Severity Triage & Exact `file:line` References

### P0 — Blockers
- *None (`0` P0 issues).*

### P1 — Resolved & Regression-Tested Before Commit (6 Items)
- **`[P1-01]` RESOLVED — PDP sticky anchor bar synced to `--site-header-h` via `ResizeObserver`** (`<= 0.01px` delta across `1440×900`, `390×844`, and `320×568`) — `src/app/globals.css:31`, `src/components/Header.tsx:28-56`, `src/components/ProductDetailClient.tsx:367`.
- **`[P1-02]` RESOLVED — Brand wordmark `"THE MANISH GUPTA"` renders on 1 unclipped line (`111.05×13.99px`) at `320×568` (EN & हिंदी)** with overlaid mobile cart badge (`44×44px` button) — `src/components/Header.tsx:86,113-122`.
- **`[P1-03]` RESOLVED — All facing chips, segmented mode switches, and PDP Devta chips raised to `>=44px` (`min-h-11`)** — `src/components/NumerologyClient.tsx:507`, `src/components/CalculatorsSuite.tsx:314,325,1044,1054`, `src/components/ProductDetailClient.tsx:175,373,727`.
- **`[P1-04]` RESOLVED — Consultation service tier `<article>` cards use unique `id={svc.id}` (`0` duplicate DOM IDs)** — `src/components/ConsultationClient.tsx:150`.
- **`[P1-05]` RESOLVED — `RangeError` guards on `NaN` / invalid `Date` + `Asia/Kolkata` (`IST`, `UTC+05:30`) calendar extraction + `useClientReferenceDate()` SSR-safe hook** — `src/lib/vastu-math.ts:649-671,736-738,1007-1012,1111-1142`, `src/lib/use-client-date.ts:1-20`, `src/components/CalculatorsSuite.tsx:212-231`, `src/components/NumerologyClient.tsx:33-53`.
- **`[P1-06]` RESOLVED — PDP linked 45-Devta chips pass `&devta=${cell.code}#devta-mandala` and activate the exact Devta cell on `/tools`** — `src/components/ProductDetailClient.tsx:174`.

### P2 — Polish / Post-Launch (5 Items)
- **`[P2-01]` Residual English strings in `हिंदी` mode & `320px` file-button ellipsis** — `src/components/GuidedSelector.tsx:66,99,131,140`, `src/components/CalculatorsSuite.tsx:287,504-555,686,697,738`, `src/components/NumerologyClient.tsx:274,398`, `src/components/ConsultationClient.tsx:359`, `src/components/ContactClient.tsx:41,108-193`, `src/components/AcademyClient.tsx:31,56,77-108`, `src/app/guides/[slug]/page.tsx:65-86`, `src/components/GuideQuiz.tsx:25-33,57,79`.
- **`[P2-02]` `evaluatePropertyNumberHarmony` sums descriptive English words (e.g., `"2nd Floor"`) & `calculateNumerology` lacks calendar range validation** — `src/lib/vastu-math.ts:666`, `src/lib/vastu-math.ts:731`.
- **`[P2-03]` `PanchangStrip` post-`2027-05-09` rollover displays oldest past festival as `"X Days Left"`** — `src/components/PanchangStrip.tsx:22`, `src/data/guides.ts:272`.
- **`[P2-04]` Punctuation-only slug normalizes to `"---"` instead of `"untitled-draft"`** — `src/lib/daily-blog-service.ts:61-65`.
- **`[P2-05]` Unreferenced `CompassHero.tsx`, stale `homeAnchor` metadata, and missing Tab focus trap on `CartDrawer` / Inquiry modal** — `src/components/CompassHero.tsx:40`, `src/data/navigation.ts:11,24,40,56,72,88`, `src/components/CartDrawer.tsx:66,339`.

### OK — Verified Clean
- Search bar & `role="listbox"` removal (`src/components/Header.tsx:1-243`), config-leak guardrails (`tests/vastu-math.test.ts:539-568`), Universal 32-Pada `SW` caution override (`src/lib/vastu-math.ts:908-923,1038-1052`), `0°/360°` Mandala geometry (`src/lib/svg-geometry.ts:21-46`), 5-band editorial homepage rhythm & zero overflow (`src/components/HomeClient.tsx:180-523`), and PDP sticky purchase bar / `StickyActionDock` handoff (`src/components/StickyActionDock.tsx:15-17`, `src/components/ProductDetailClient.tsx:64-75`).

---

## Commit Verdict

**GO — All `0` `P0` and `6 / 6` `P1` items are resolved, regression-tested (`31/31` unit tests, `0` TypeScript errors, `35/35` routes built), and verified in live browser inspection across `1440×900`, `390×844`, and `320×568` (EN & हिंदी). Remaining `P2` items are non-blocking post-launch polish.**
