# PEPPER THEORY — SEO, Google Indexing & Search Engine Setup Guide

> **Current live URL:** `https://peppertheory.vercel.app`  
> **Note:** Setting `NEXT_PUBLIC_SITE_URL` on Vercel (for example, once a custom domain like `https://peppertheory.in` is attached) automatically updates all canonical tags, `sitemap.xml`, `robots.txt`, Open Graph URLs, and JSON-LD structured data.

---

## 1. Google Search Console Setup

1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property**:
   - Use **Domain** property once your custom domain is live (DNS TXT verification).
   - Or use **URL prefix** (`https://peppertheory.vercel.app`) for the Vercel subdomain.
3. **Verification Token (Placeholder — Do Not Invent):**
   - If verifying via HTML meta tag, add your real Google token in Vercel Environment Variables:
     ```env
     GOOGLE_SITE_VERIFICATION=YOUR_REAL_TOKEN_FROM_SEARCH_CONSOLE
     ```
   - `src/lib/seo.ts` automatically emits `<meta name="google-site-verification" content="...">` only when this variable is set.
   - Then redeploy Vercel and click **Verify**.
4. **Submit Sitemap:**
   - Go to **Indexing → Sitemaps**.
   - Enter `sitemap.xml` and click **Submit**.
   - Expected URL: `https://peppertheory.vercel.app/sitemap.xml` (**89 public canonical URLs**).
5. **Inspect & Request Indexing:**
   - Use **URL Inspection** on:
     - `/`
     - `/services`
     - `/industries`
     - `/quotation`
     - Priority industry pages (`/industries/hospitals`, `/industries/doctors`, `/industries/real-estate`, `/industries/jewellery`, `/industries/cafes-restaurants`)
   - Click **Request Indexing** (note: requesting indexing does not guarantee ranking or instant inclusion).
6. **Monitor Reports Regularly:**
   - Check **Pages** (indexing coverage, excluded URLs, duplicate canonicals).
   - Check **Core Web Vitals** (LCP, INP, CLS on Mobile & Desktop).
   - Check **Enhancements** (Breadcrumbs, Organization, Articles).

---

## 2. Bing Webmaster Tools Setup

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Import your verified property directly from **Google Search Console** (fastest) or add `https://peppertheory.vercel.app` manually.
3. Submit sitemap: `https://peppertheory.vercel.app/sitemap.xml`.
4. Use **URL Inspection** and **Site Scan** to review crawlability and metadata health.
5. **IndexNow note:** Only enable IndexNow when configuring a dedicated key file and verified host submission workflow; sitemap submission does not guarantee immediate indexing.

---

## 3. Google Business Profile Checklist (Patna, Bihar)

Only create and verify a profile once real physical verification criteria are met — **never invent an address**:

- [ ] Exact legal/brand name: **Pepper Theory** (no keyword stuffing in title)
- [ ] Primary category matching actual agency work (e.g., *Marketing agency* or *Advertising agency*)
- [ ] Accurate verified contact phone: **`+91 87897 77497`**
- [ ] Accurate website URL (`https://peppertheory.vercel.app` or final custom domain)
- [ ] Accurate verified hours and service areas (**Patna, Bihar, India**)
- [ ] Real brand logo (`logo-dark.png`) and genuine studio/work visuals
- [ ] Real customer reviews only — never fake or incentivised reviews

---

## 4. International SEO Readiness

- Current primary language: **`lang="en"`** (`openGraph.locale: "en_IN"`), single clean canonical URL per page.
- No fake international office locations or duplicate country doorway pages.
- When genuine translated or regional pages are introduced later, implement reciprocal **`hreflang`** tags with self-referencing canonicals across every language pair.

---

## 5. Honest Ranking Expectations

Technical SEO, valid sitemaps, clean canonicals, and structured data **make Pepper Theory eligible to be crawled and understood properly** — they do **not** guarantee first-page Google rankings. Long-term visibility depends on content usefulness, genuine brand mentions, relevant backlinks, local credibility, competition, user experience, and ongoing iteration.
