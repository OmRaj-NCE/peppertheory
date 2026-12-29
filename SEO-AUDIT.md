# PEPPER THEORY — Technical SEO Audit Report

> **Audit Date:** 2026-12-30  
> **Production Origin:** `https://peppertheory.vercel.app`  
> **Status:** **PASSED (`ISSUES_COUNT=0` across 89 public pages & 55 JSON-LD blocks)**

---

## 1. Critical Fix Applied

- **`siteUrl` default corrected:** Updated `src/lib/site-config.ts` from `https://peppertheory.in` → **`https://peppertheory.vercel.app`** so every `<link rel="canonical">`, `sitemap.xml` `<loc>`, `robots.txt` sitemap pointer, Open Graph URL, and JSON-LD `@id`/URL matches the actual live deployment (overridable anytime via `NEXT_PUBLIC_SITE_URL`).

---

## 2. Implemented SEO Routes & Assets

| Route / File | Status | Purpose |
| --- | --- | --- |
| `/sitemap.xml` (`src/app/sitemap.ts`) | Verified HTTP `200` | Dynamic XML sitemap — **89 absolute canonical URLs** |
| `/robots.txt` (`src/app/robots.ts`) | Verified HTTP `200` | Allows public crawl, `Disallow: /api/`, links canonical sitemap |
| `/manifest.webmanifest` (`src/app/manifest.ts`) | Verified HTTP `200` | Web app manifest (`#17151D` / `#F5F0E8`) |
| `/icon.png` (`src/app/icon.png`) | Verified HTTP `200` | Resized `512×512` transparent brand emblem |
| `/apple-icon.png` (`src/app/apple-icon.png`) | Verified HTTP `200` | Resized `180×180` Theory Black padded Apple touch icon |
| `/opengraph-image` (`src/app/opengraph-image.tsx`) | Verified HTTP `200` | Branded `1200×630` PNG Open Graph share card |
| `/twitter-image` (`src/app/twitter-image.tsx`) | Verified HTTP `200` | Branded `1200×630` PNG Twitter/X share card |
| `SEO-SETUP-GUIDE.md` | Created | GSC, Bing Webmaster Tools, IndexNow & GBP instructions |
| `SEO-AUDIT.md` | Created | This technical validation report |

---

## 3. Indexable vs. Excluded Routes

- **Included (89 canonical URLs):**
  - Core (6): `/`, `/services`, `/industries`, `/quotation`, `/work`, `/about`, `/insights`, `/contact`
  - Services (12): `/services/[slug]`
  - Industries (22): 20 rich catalog pages + 2 preserved overview hubs (`healthcare`, `hospitality`)
  - Quotation Studio (20): `/quotation/[industry]` (query-param share links canonicalized cleanly to base slug)
  - Portfolio Details (7): `/work/[slug]`
  - Insights Articles (14): `/insights/[slug]` (including 4 new topical authority guides)
  - Legal & Commercial Policies (6): `/privacy-policy`, `/terms-and-conditions`, `/service-scope`, `/payment-policy`, `/cancellation-policy`, `/quotation-terms`
- **Excluded:** `/api/*` (disallowed in `robots.txt`), `/_not-found` (returns HTTP `404`), internal profitability module (absent from client bundle), query-string share permutations (canonicalized to base URL).

---

## 4. Structured Data (`JSON-LD`) — 55 Valid Blocks Parsed

| Page Group | Schema Type(s) | Factual Discipline |
| --- | --- | --- |
| `/` | `Organization`, `WebSite`, `ProfessionalService` | Confirmed name, Patna/Bihar/India, verified WhatsApp `+918789777497` only |
| `/about` | `BreadcrumbList`, `Person` (Om & Vivek) | Confirmed roles & bios only — zero invented credentials/dates |
| `/services/[slug]` | `BreadcrumbList`, `Service` | Matches visible page copy |
| `/industries/[slug]` | `BreadcrumbList`, `Service` | Matches visible page copy |
| `/work/[slug]` | `BreadcrumbList` | Neutral ownership labels preserved |
| `/insights/[slug]` | `BreadcrumbList`, `BlogPosting` | `inLanguage: "en"`, accurate `publisher` & `mainEntityOfPage` |

Zero fake ratings, zero fake reviews, zero invented office addresses, zero unverified email/Instagram, zero founding-date claims.

---

## 5. Automated Live Verification Summary (`seo_validate.mjs`)

- `SITEMAP_URLS=89`
- `CHECKED_PAGES=89` (all HTTP `200`, all `lang="en"`, all single `<h1>`)
- `UNIQUE_TITLES=89` · `UNIQUE_DESCS=89`
- `og:image` & `twitter:image` present on **89/89** pages
- Canonical origin `https://peppertheory.vercel.app` verified on **89/89** pages
- `JSONLD_BLOCKS_PARSED=55` (100% valid JSON)
- `404_STATUS=404` · **`ISSUES_COUNT=0`**
- `npm run typecheck`: **0 errors** · `npm run lint`: **0 errors, 0 warnings** · `npm run build`: **100/100 static + 2 dynamic APIs**

---

## 6. Remaining Manual Steps (Owner Action)

1. Verify ownership in **Google Search Console** (DNS TXT or `GOOGLE_SITE_VERIFICATION` env var) and submit `https://peppertheory.vercel.app/sitemap.xml`.
2. Import into **Bing Webmaster Tools** and verify sitemap ingestion.
3. Attach final custom domain (e.g. `peppertheory.in`) + update `NEXT_PUBLIC_SITE_URL` on Vercel when ready.
4. Set up **Google Business Profile** using real verified location details only.
5. Note: Technical SEO establishes crawl/index readiness and **never guarantees first-page rankings**.
