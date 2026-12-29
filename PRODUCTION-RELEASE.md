# PEPPER THEORY — Production Release Summary

> **Release Date:** 2026-12-29  
> **GitHub Repository:** `https://github.com/OmRaj-NCE/peppertheory` (`main`)  
> **Production URL:** `https://peppertheory.vercel.app`

---

## 1. Platform Footprint

- **92 statically prerendered routes** + **2 dynamic API routes** (`/api/enquiry`, `/api/quotation`)
- **85 public URLs** indexed inside `/sitemap.xml`
- **Zero** TypeScript errors, **zero** ESLint warnings/errors, **`ISSUES_COUNT=0`** on live HTML/SEO/link sweep

### Route Summary
- **Core:** `/`, `/about`, `/work` (+ 7 `/work/[slug]`), `/insights` (+ 10 `/insights/[slug]`), `/contact`, `/quotation`
- **Services (12):** `web-development`, `seo-growth`, `local-seo`, `social-media-management`, `video-production`, `ugc-content`, `branding`, `content-strategy`, `3d-visualization`, `performance-marketing`, `crm-automation`, `lead-generation-systems`
- **Industries (20 + 2 preserved hubs):**
  - Healthcare: `hospitals`, `doctors`, `clinics` *(+ preserved `/industries/healthcare`)*
  - Property & Spaces: `real-estate`, `interior-design`, `construction-contractors` *(researched)*
  - Retail & Lifestyle: `jewellery`, `fashion`, `beauty-wellness`, `furniture-home-living` *(researched)*
  - Hospitality & Events: `event-planners`, `hotels-banquet`, `cafes-restaurants`, `travel-tourism` *(+ preserved `/industries/hospitality`)*
  - Growth & B2B: `education`, `ecommerce`, `automotive`, `fitness`, `professional-services`, `coworking-spaces` *(researched)*
- **Quotation Studio (21):** `/quotation` + `/quotation/[industry]` for all 20 industries
- **Legal & Commercial Policies (6):** `/privacy-policy`, `/terms-and-conditions`, `/service-scope`, `/payment-policy`, `/cancellation-policy`, `/quotation-terms`

---

## 2. Central Pricing Summary (`src/data/pricing.ts`)

| Package | Monthly Agency Fee | Minimum Commitment | Minimum Total Agency Fee |
| --- | --- | --- | --- |
| **Beginner** | ₹20,000 / month | 1 month | ₹20,000 |
| **Recommended** *(highlighted)* | ₹30,000 / month | **3 months** | **₹90,000** |
| **Professional** | ₹45,000 / month | 1 month | ₹45,000 |

- All estimates generated in `/quotation` are clearly labelled **Preliminary Estimate — Not a Confirmed Contract**.
- Ad spend, third-party tools, domains, hosting, booking engines, and payment gateways are always separate.
- No GST registration number is invented; tax note disclosed honestly.
- Internal unit-economics model (`src/data/profitability-internal.ts`) is verified absent from client bundles.

---

## 3. Environment Variable Names Only (Configure on Vercel)

```env
NEXT_PUBLIC_SITE_URL=https://peppertheory.vercel.app
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

Until Supabase or Resend env vars are configured on Vercel, both `/api/enquiry` and `/api/quotation` return an honest **HTTP `503`** (`configured: false`) and provide a **one-click pre-filled WhatsApp handoff (`+91 87897 77497`)**.

---

## 4. Known Limitations & Remaining External Items

1. **Newly wired industry videos:** `Doctor 1.mp4` (`4.09 MB`) is wired onto `/industries/doctors` and `Real Estate 1–5.mp4` are wired onto `/industries/real-estate` (all `preload="none"` click-to-load). Note `Real Estate 2.mp4` (`64.17 MB`) triggers GitHub's >50 MB advisory — optional compression recommended later. Other industries render crisp art-directed compositions until additional clips are supplied.
2. **Three oversized local masters excluded from Git:** `villa.mp4` (233 MB), `restuarant.mp4` (78 MB), and `cafe edit.mp4` (73 MB) remain preserved locally. Compress via `ffmpeg` or host on CDN before enabling on production deployments.
3. **Unverified contact channels remain hidden:** `peppertheoryagency@gmail.com` and `@peppertheoryagency` remain gated off until tested live.
4. **Legal policy drafts:** Flagged for final legal/counsel review prior to commercial contracts.
5. **Unsecured admin dashboard intentionally omitted:** Central code-based config (`src/data/*.ts`) provides safe, version-controlled updates without exposing an unauthenticated admin endpoint.
6. **Vercel auto-deploy verification:** Pushed to `origin/main`; confirm live build status in Vercel dashboard if authenticated CLI is unavailable.
