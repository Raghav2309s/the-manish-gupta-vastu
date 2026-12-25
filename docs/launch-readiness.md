# Launch Readiness & Infrastructure Gap Assessment

**Project:** `THE MANISH GUPTA` — Vastu · Numerology (`Jodhpur, Rajasthan`)  
**Codebase Baseline:** Next.js 15 (App Router) + React 19 + TypeScript 5.8 + Tailwind CSS v4  
**Scope:** End-to-end production readiness review across **Backend & Database**, **API Routes**, **Payments & Tax**, **File/Media Storage**, **Admin & Operations**, **PDP / Booking Completeness**, and **Practitioner (Uncle) Sign-Off Inputs**.

---

## 1. Current Architecture Snapshot (What Works Today vs. Client-Only Seams)

| Subsystem | Current Implementation | Production Readiness Status |
|---|---|---|
| **5-Vertical Information Architecture** | `src/data/navigation.ts`, `Header.tsx`, `Footer.tsx`, `HomeClient.tsx`, `/tools`, `/numerology`, `/consultation`, `/shop/*`, `/academy`, `/guides`, `/about`, `/contact` | **Ready (Frontend SSR/Static)** |
| **Interactive Diagnostics & Calculators** | Pure deterministic math in `src/lib/vastu-math.ts` & `src/data/devtas.ts` (45-Devta Mandala, 16-Zone Color, Ayadi Hasta, 60s Home Scorer, Moolank/Bhagyank & Property Number Sync) with bilingual methodology/limitation disclaimers | **Ready (Zero-Login Client)** |
| **Contact & Inquiry Fallbacks** | `src/config/site.ts` (`buildWhatsAppUrl`, `buildPhoneHref`, `buildMailtoHref`, `getPublicContactFallbacks`) — omits unverified schema fields and falls back to copyable inquiry modal without leaking config paths | **Ready for Soft Launch** (needs verified env vars) |
| **Shopping Cart & Bundle Math** | `AppProvider.tsx` (`localStorage` key `tmg_vastu_cart_v1`), automatic 10% discount on 2+ items, ₹4,000 free-shipping progress bar, WhatsApp / Copy Order Brief handoff | **Client-Only** — no server order persistence or online payment checkout |
| **Consultation & Academy Booking** | `ConsultationClient.tsx` & `AcademyClient.tsx` generate structured text briefs for WhatsApp / Copy modal | **Client-Only** — no database record, calendar lock, or deposit capture |
| **Floor Plan File Picker** | `<input type="file">` in `ConsultationClient.tsx` reads `e.target.files[0].name` only | **Gap** — file bytes are **not** uploaded or stored anywhere |
| **Razorpay Helpers** | `src/lib/razorpay.ts` provides `buildRazorpayOrderPayload`, `verifyRazorpayPaymentSignature`, and `verifyRazorpayWebhookSignature` | **Library Only** — no `/api/*` routes or Checkout modal wired yet |

---

## 2. Stakeholder / Uncle Inputs Required Before Production Cutover

Before enabling live e-commerce checkout and public ads/SEO indexing, confirm and populate the following with **Manish Gupta**:

1. **Verified Contact & Studio Environment Variables (`.env.production`):**
   - `NEXT_PUBLIC_SITE_URL` — Final production HTTPS domain (currently defaults to `http://localhost:3000`, which affects canonical `metadataBase`, `robots.txt`, `sitemap.xml`, and `ProfessionalService` JSON-LD).
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` — Verified WhatsApp Business number in E.164 digits (e.g., `9198XXXXXXXX`) so `buildWhatsAppUrl()` activates direct one-tap `wa.me` deep links across Hero, Cart, PDP, Numerology, and Sticky Action Dock.
   - `NEXT_PUBLIC_PHONE_NUMBER` — Studio consultation callback number.
   - `NEXT_PUBLIC_CONTACT_EMAIL` — Official support/intake email (e.g., `studio@...`).
   - `NEXT_PUBLIC_STUDIO_STREET` — Exact Jodhpur studio street address (or explicit confirmation to keep city-level `"Jodhpur, Rajasthan"` with appointment-only directions).
2. **Authentic Photography & Media Assets:**
   - Verified high-resolution portrait of Manish Gupta (to replace the `"MG"` monogram badge in Hero, About, and PDP authority cards).
   - Real studio photographs (and optional 30–60s placement clips) for all 9 `REMEDY_PRODUCTS` (currently rendered with sacred-geometry SVG placeholders).
3. **Commercial, Tax & Legal Policy Sign-Off:**
   - GST registration status (GSTIN), HSN codes for brass/copper/panchdhatu articles (typically Chapter 74/83) and SAC codes for Vastu/Numerology consultations & Academy training.
   - Confirmation of MRP, sale prices, `₹4,000` free-shipping threshold, flat shipping fee below `₹4,000`, and whether the `10%` 2+ item bundle applies across all SKUs (including `vastu-yantra-kit`).
   - Written legal pages: **Privacy Policy**, **Terms of Service**, **30-Day Return & Damaged-in-Transit Policy** (especially for cut/installed metal strips), and **Academy ₹4,500 Seat Deposit Refund/Transfer Policy**.

---

## 3. Infrastructure Gaps Across Backend, API, Payment, Storage & Admin

### 3.1 Backend & Database Persistence Gaps
Currently, all catalog items (`src/data/catalog.ts`), guides (`src/data/guides.ts`), and Panchang dates (`HINDU_FESTIVALS`) are static TypeScript modules, and cart/quiz states live only in browser memory / `localStorage`.

- **Database Schema Needed (PostgreSQL via Neon / Supabase + Prisma or Drizzle):**
  - `products` & `inventory_ledger`: SKU, live stock count, weight in grams, HSN code, GST percentage, active flag, image URLs.
  - `orders` & `order_items`: Server-authoritative unit price snapshot, bundle discount calculation, shipping charge, billing/shipping address, pincode serviceability, order status (`CREATED`, `PAID`, `PACKED`, `SHIPPED`, `DELIVERED`, `RETURN_REQUESTED`, `REFUNDED`).
  - `consultation_bookings`: Selected package ID, client name, phone/WhatsApp, email, property city, mode (`ONLINE` / `JODHPUR`), birth details, checked readiness flags, uploaded floor-plan storage key, payment status, slot timestamp, report PDF key, workflow state (`INTAKE_PENDING`, `PAID`, `SCHEDULED`, `REPORT_SENT`).
  - `academy_enrollments`: Cohort ID, tier/bundle, `₹4,500` deposit payment ID, remaining balance (`₹18,000` / `₹65,500` / `₹94,500`), student contact details.
  - `inquiry_leads`: Captures Contact form, Calculator summary leads, and abandoned checkout briefs so zero leads are lost if a visitor cancels WhatsApp launch.
  - `payment_webhook_events`: Unique `razorpay_event_id` table ensuring idempotent webhook processing.

### 3.2 API Route Gaps (`src/app/api/*`)
There are currently **no** route handlers under `src/app/api/`. Required endpoints:

1. `POST /api/checkout/order` — Accepts `{ items: [{ productId, quantity }], customer, shippingAddress }` (or `{ bookingType, tierId, intakeId }`), recomputes exact INR totals **server-side** (never trusting client totals), creates a `PENDING` database record, and invokes Razorpay Orders API (`https://api.razorpay.com/v1/orders`).
2. `POST /api/checkout/verify` — Verifies Checkout callback (`razorpay_order_id`, `razorpay_payment_id`, `razorpay_signature`) via `verifyRazorpayPaymentSignature()` in `src/lib/razorpay.ts` and transitions the order/booking to `PAID_PENDING_WEBHOOK` / `PAID`.
3. `POST /api/webhooks/razorpay` — Reads raw request text (`await req.text()`), validates `X-Razorpay-Signature` via `verifyRazorpayWebhookSignature()`, and processes `payment.captured`, `payment.failed`, and `refund.processed` idempotently.
4. `POST /api/uploads/floor-plan` (or presigned URL issuer) — Validates authenticated/rate-limited upload request, checks MIME type (`application/pdf`, `image/png`, `image/jpeg`, `image/webp`) and size cap (`<= 20 MB`), and returns an object storage upload target + `fileKey`.
5. `POST /api/bookings` & `POST /api/inquiries` — Server-side schema validation (Zod), spam/rate limiting (Cloudflare Turnstile or IP token bucket), DB persistence, and transactional WhatsApp/email alert to studio desk.

### 3.3 Payment Gateway & FinOps Gaps (Razorpay)
- **Live Order Creation & Checkout UI:** Wire Razorpay Standard Checkout (`checkout.js`) for UPI, Cards, NetBanking, and EMI (especially helpful for `₹15,500` Industrial Vastu and `₹22,500–₹99,000` Academy tiers).
- **Split Deposit vs. Balance Collection (Academy):** Academy CTAs collect a `₹4,500` seat deposit; backend needs automated Razorpay Payment Links for the remaining cohort fee prior to batch commencement.
- **GST Invoicing & Receipts:** Generate sequential GST-compliant PDF tax invoices upon `payment.captured` and email/WhatsApp them automatically.
- **Environment Secrets Management:** Keep `RAZORPAY_KEY_ID` (public key exposed via controlled server response or `NEXT_PUBLIC_RAZORPAY_KEY_ID` if needed by client SDK), `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` strictly server-only in Vercel/hosting encrypted secrets.

### 3.4 File & Media Storage Gaps
- **Critical Floor-Plan Upload Limitation:** In `src/components/ConsultationClient.tsx`, selecting a floor plan only records the filename string (`Floor Plan Selected: layout.pdf (share file during session confirmation)`). No file binary leaves the browser.
- **Required Storage Architecture:**
  - Private bucket (Cloudflare R2, AWS S3, or Supabase Storage) for **client floor plans, site photos, CAD drawings, and birth-detail attachments** — strictly private, accessed only by Manish Gupta via short-lived signed URLs (`15-min TTL`).
  - Outgoing **48-Hr Written Audit Dossier** bucket path so clients receive a secure download link alongside WhatsApp delivery.
  - Public CDN bucket / `next/image` pipeline for optimized `.avif`/`.webp` product catalog photography.

### 3.5 Admin, Fulfilment & Content Operations Gaps
- **Authentication & Access Control:** No `/admin` route or auth layer exists yet. Add protected practitioner login (e.g., Auth.js / Supabase Auth / Clerk with email + OTP/passkey restricted to studio allowlist).
- **Shop Fulfilment Console:** View paid orders, decrement brass/copper inventory, print packing slips, integrate Shiprocket/Delhivery courier API for AWB generation & tracking webhooks, and manage 30-day return approvals.
- **Consultation Queue & Slot Calendar:** Manage Jodhpur studio vs. online video availability (via Cal.com webhook integration or internal slot table) to prevent double-booking, inspect client floor plans & pre-booking checklist status, and upload completed 48-hr reports.
- **CMS / Dynamic Panchang & Guides:** `HINDU_FESTIVALS` in `src/data/guides.ts` uses hardcoded ISO dates (`2026-11-08` through `2027-05-09`); move festival dates, Academy batch start dates, and new Knowledge Centre articles/quizzes to CMS/DB tables so updates do not require code deployments.

---

## 4. PDP & Booking Completeness Checklist Matrix

| Area | Checklist Item | UI / Data Status | Backend / Ops Status |
|---|---|---|---|
| **PDP** | Bilingual title, zone badge, purity, weight & dimensions | Complete (`9/9` SKUs tested) | Needs physical stock SKU & HSN mapping |
| **PDP** | Sale price, MRP, savings %, dispatch SLA & free-shipping rule | Complete | Needs server-side cart/tax recalculation |
| **PDP** | 5-step installation protocol, ≥4 symptoms, comparison table & ≥3 FAQs | Complete (`Product` + `FAQPage` JSON-LD) | Ready |
| **PDP** | Pre-order Placement & Policy Checklist (`#checklist`) | Complete (`pdp-completeness-checklist`) | Needs dedicated `/policies/*` legal routes |
| **PDP** | Real multi-angle studio product photography | SVG geometric placeholder | **Blocked on Uncle's photo shoot** |
| **Booking** | 5 transparent consultation tiers with duration, fee & turnaround SLA | Complete (`₹2,100` to `₹15,500`) | Needs DB service catalog sync |
| **Booking** | 3-step Guided Package Selector & Pre-Booking Checklist | Complete (`booking-completeness-checklist`) | Ready |
| **Booking** | Floor-plan binary upload & private practitioner download | Filename-only capture | **Needs S3/R2 presigned upload API** |
| **Booking** | Time-slot reservation & online payment confirmation | WhatsApp / Copy inquiry brief | **Needs Razorpay + Cal.com/slot engine** |

---

## 5. Recommended Phased Launch Plan

1. **Phase A — Verified Inquiry Soft Launch (1–2 Days once Uncle shares details):**
   - Set production `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_PHONE_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`, and `NEXT_PUBLIC_STUDIO_STREET`.
   - Swap `"MG"` avatar and product SVGs with real studio photographs and publish legal policy pages.
   - Take orders and bookings via direct verified WhatsApp briefs + manual UPI/Razorpay Payment Links.
2. **Phase B — Transactional Checkout & Floor-Plan Storage:**
   - Provision Postgres + private R2/S3 bucket.
   - Implement `/api/uploads/floor-plan`, `/api/bookings`, `/api/checkout/order`, `/api/checkout/verify`, and `/api/webhooks/razorpay`.
3. **Phase C — Studio Admin, Calendar & Courier Automation:**
   - Launch protected `/admin` dashboard, Cal.com slot locking, automated GST PDF invoices, and Shiprocket/Interakt WhatsApp dispatch notifications.
