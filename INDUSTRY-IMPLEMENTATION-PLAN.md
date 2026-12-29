# PEPPER THEORY — Industry Implementation Plan

> **Updated:** 2026-12-29  
> **Repository:** `https://github.com/OmRaj-NCE/peppertheory`  
> **Production:** `https://peppertheory.vercel.app`

---

## 1. Existing State Audit (Stage 01)

- **Stack:** Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript, Tailwind CSS `4.3.5`, GSAP `3.15.1`, Three.js, `lucide-react`, `zod`.
- **Git:** Clean working tree on `main`, tracking `origin/main`.
- **Existing Industry Routes (6):** `real-estate`, `healthcare`, `hospitality`, `education`, `ecommerce`, `automotive`.
  - Existing `/industries/healthcare` and `/industries/hospitality` are **preserved** as overview hub routes so no existing URL breaks.
- **Existing Service Routes (8):** `web-development`, `seo-growth`, `social-media-management`, `video-production`, `ugc-content`, `3d-visualization`, `performance-marketing`, `crm-automation`.
- **Existing Legal Routes (2):** `/privacy-policy`, `/terms-and-conditions`.
- **Existing Contact / Lead System:** `/contact` + `POST /api/enquiry` (Zod validation, honeypot, IP rate limiting, native REST adapters for Supabase & Resend, honest HTTP `503` unconfigured WhatsApp handoff).
- **Quotation System:** None existed prior to this build.
- **Media Audit:** All 11 root media copies already live in `public/assets/`. **No newly uploaded `Real Estate 1`, `Doctor 1`, or `Hospital 1` video files exist in the project directory yet** — documented honestly in `INDUSTRY-ASSET-MAP.md`.

---

## 2. Target Expansion Architecture

### Central Configuration Files (Single Source of Truth)
1. `src/data/pricing.ts` — Official 3-package tier constants (`Beginner ₹20,000/mo`, `Recommended ₹30,000/mo · 3-month minimum = ₹90,000 minimum agency fee commitment`, `Professional ₹45,000/mo`), configurable add-on catalogue, billing disclosures, and tax notes (no invented GST number).
2. `src/data/industries-catalog.ts` — All **20 industry profiles** (17 mandatory + 3 researched additions) with distinct visual themes, colour moods, target clients, challenges, solutions, FAQs, portfolio links, video slots, and **unique industry-specific 3-package deliverable matrices** answering scope, frequency, production method, platforms, revisions, timelines, client responsibilities, and exclusions.
3. `src/data/profitability-internal.ts` — **Strictly internal** (never imported into client UI) unit-economics estimator (founder/shoot/edit/design hours, tool/external cost assumptions, estimated delivery cost, margin estimate, and profitability flags).
4. `src/data/services.ts` — Expanded from 8 → **12 complete service routes** adding `local-seo`, `branding`, `content-strategy`, and `lead-generation-systems`.

### Industry Routes (20 Dedicated Pages + 2 Preserved Hub Pages)
1. `/industries/hospitals` — Calm, structured, clinical-trust editorial
2. `/industries/doctors` — Personal, dignified credibility layout
3. `/industries/clinics` — Approachable, treatment-clarity layout
4. `/industries/real-estate` — Architectural, spatial, dark-accent cinematic
5. `/industries/jewellery` — Luxury dark editorial, refined reflections
6. `/industries/fashion` — Bold expressive lookbook mood
7. `/industries/event-planners` — Emotional, cinematic celebration mood
8. `/industries/hotels-banquet` — Grand hospitality venue showcase
9. `/industries/cafes-restaurants` — Warm sensory food-led palette
10. `/industries/education` — Structured, parent-confident clarity
11. `/industries/ecommerce` — Product-led conversion focus
12. `/industries/automotive` — High-contrast precision motion
13. `/industries/beauty-wellness` — Soft Punch editorial refinement
14. `/industries/fitness` — Energetic high-contrast Lime/Black
15. `/industries/interior-design` — Minimal spatial studio calm
16. `/industries/travel-tourism` — Atmospheric destination narrative
17. `/industries/professional-services` — Executive B2B credibility
18. `/industries/construction-contractors` *(Researched)* — Strong Patna/India builder & contractor demand
19. `/industries/furniture-home-living` *(Researched)* — Showroom catalogues, reels, WhatsApp sales
20. `/industries/coworking-spaces` *(Researched)* — Flex-space virtual showcase, local SEO & lead CRM

*(Preserved hub routes: `/industries/healthcare`, `/industries/hospitality`)*

### Signature Quotation Studio Routes
- `/quotation` — Full 8-step interactive Quotation Studio with droplet-refraction entrance animation
- `/quotation/[industry]` — Preselected industry Quotation Studio (SSG for all 20 industries)

### New Commercial & Legal Policy Routes
- `/service-scope` — Service Scope & Exclusions
- `/payment-policy` — Payment Policy & Billing Cycles
- `/cancellation-policy` — Cancellation & Refund Policy
- `/quotation-terms` — Quotation Terms & Estimate Disclaimer

---

## 3. Execution Stages

| Stage | Scope | Status |
| --- | --- | --- |
| 01 | Audit repo, assets, git state & create planning docs | **Done** |
| 02 | Industry architecture, schemas, central pricing & add-ons | Next |
| 03 | Author content for all 20 industries & 4 new services | Pending |
| 04 | Complete 20 × 3 package matrices & internal margin model | Pending |
| 05 | Build Signature Quotation Studio, preloader, proposal card & print/PDF | Pending |
| 06 | Connect quotation + enquiry API & structured WhatsApp handoffs | Pending |
| 07 | Add 4 legal policy pages, sitemap, navigation & SEO metadata | Pending |
| 08 | Run `typecheck`, `lint`, `build` & automated multi-route QA | Pending |
| 09 | Commit, push to `origin/main`, verify Vercel deploy & write `PRODUCTION-RELEASE.md` | Pending |
