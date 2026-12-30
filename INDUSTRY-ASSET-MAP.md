# PEPPER THEORY — Industry Asset Map

> **Updated:** 2026-12-30  
> **Audit note:** Two batches of new videos were added to `public/assets/videos/`: (1) `Jwellery 1–3.mp4` (already live at `6f63f71`), and (2) `Jwellery 4.mp4`, `jwellery 5.mp4` (lowercase `j`), `Promotional content 2.mp4`, `Promotional content 3.mp4`, and `Promotional content.mp4` (`121.32 MB` — exceeds GitHub's 100 MB limit, ignored & preserved locally). The 4 deployable new clips (~57.2 MB combined) are H.264 (`avc1`), frame-inspected, and wired onto `/industries/jewellery`, `/industries/fashion`, `/industries/real-estate`, and `/work`. No original files were renamed, moved, overwritten, or deleted.

---

## 0. Newly Discovered & Wired Industry Videos

| Asset File (`public/assets/videos/...`) | Res / Ratio / Dur | Size | Git Status | Wired Route |
| --- | --- | --- | --- | --- |
| `Jwellery 1.mp4` | 1080×1920 · 9:16 · 34.71s · 30fps | 14.51 MB | Tracked (`6f63f71`) | `/industries/jewellery` (Profile Audit demo) & `/work` |
| `Jwellery 2.mp4` | 720×1280 · 9:16 · 12.72s · 25fps | 1.21 MB | Tracked (`6f63f71`) | `/industries/jewellery` (Catalogue/Trending hook) & `/work` |
| `Jwellery 3.mp4` | 720×1280 · 9:16 · 46.14s · 30fps | 17.72 MB | Tracked (`6f63f71`) | `/industries/jewellery` (Showroom/Bridal walkthrough) & `/work` |
| `Jwellery 4.mp4` | 720×1280 · 9:16 · 12.03s · `avc1`/`mp4a` | 3.09 MB | Ready to push | `/industries/jewellery` (Hook-to-showroom reel) & `/work` |
| `jwellery 5.mp4` | 720×1280 · 9:16 · 8.93s · `avc1`/`mp4a` | 0.64 MB | Ready to push | `/industries/jewellery` (Editorial kinetic reveal) & `/work` |
| `Promotional content 2.mp4` | 1080×1920 · 9:16 · 25.62s · `avc1` | 47.16 MB | Ready to push | `/industries/real-estate` (Before/After VFX gallery) & `/work` |
| `Promotional content 3.mp4` | 720×1280 · 9:16 · 18.46s · `avc1`/`mp4a` | 6.27 MB | Ready to push | `/industries/fashion` (Hero promo sample) & `/work` |
| `Promotional content.mp4` | 1080×1920 · 9:16 · 51.98s · `avc1` | 121.32 MB | Ignored (local master >100 MB) | Preserved locally — compress or host externally before wiring |
| `Doctor 1.mp4` | 1080×1920 · 9:16 · 18.05s · 30fps | 4.09 MB | Tracked (`5997fbf`) | `/industries/doctors` (Hero player) |
| `Real Estate 1.mp4` | 1080×1920 · 9:16 · 19.67s · 30fps | 29.58 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Hero player) |
| `Real Estate 2.mp4` | 1080×1920 · 9:16 · 38.34s · 30fps | 64.17 MB | Tracked (`5997fbf` · GitHub >50MB advisory) | `/industries/real-estate` (Gallery) |
| `Real Estate 3.mp4` | 720×1280 · 9:16 · 9.29s · 30fps | 2.48 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Gallery) |
| `Real Estate 4.mp4` | 720×1280 · 9:16 · 6.80s · 30fps | 0.82 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Gallery) |
| `Real Estate 5.mp4` | 1080×1920 · 9:16 · 85.50s · 30fps | 21.90 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Gallery) |

> **Honesty & visual inspection notes:**
> - `Jwellery 1.mp4` depicts a fictional Instagram profile makeover (`bombayfashion`) with highlights, bio, and WhatsApp CTA — mapped as a *Profile Audit & Bio SEO Demonstration* (illustrating the New Year Audit bonus), not a jewellery client case study.
> - `Jwellery 2.mp4` is a monochrome-to-jewel-tone 6/9-tile collage ending in a close-up drop earring portrait — mapped as *Catalogue Reel & Trending Visual Hook*.
> - `Jwellery 3.mp4` walks through a showroom displaying `ADITYAM JEWELLERS` / `1 GRAM GOLD JEWELLERY` signage with a sparkle watermark visible around `00:06` — listed neutrally with no claimed client relationship, purity claim, or performance metric.
> - `Jwellery 4.mp4` opens with `"Money Can't Buy Happiness"` over currency notes wiping via `"Really ??"` to jewellery trays and a circular `"YJ"` wall logo — listed neutrally with no claimed client relationship, purity, or metrics.
> - `jwellery 5.mp4` (exact lowercase `j`) is an ultra-lightweight (`0.64 MB`) editorial kinetic reveal (`"STOP → THIS → THIS → ANDD"`) with burgundy gloves and fine-style accessories on warm neutral sand — no store signage or watermark.
> - `Promotional content 2.mp4` is a split-screen **Before / After** commercial property shoot & VFX tracking reel (`"FULLY constructed COMMERCIAL COMPLEX"`, `"Ground–Fourth"` floor callouts, `"perfect for Multiple business"`, `"DM for shoot & edit"`; neighbouring ground-floor `DIAMOND JEWELS / GEMS` signage visible at `00:00`).
> - `Promotional content 3.mp4` is a menswear retail promo (`"THE BOYS / DARBHANGA"` storefront, VFX building-drop intro with sparkle watermark bottom-right at `00:00`, apparel & sneaker walls) — wired neutrally onto `/industries/fashion`.
> - `Promotional content.mp4` (`121.32 MB`) exceeds GitHub's 100 MB hard file-size limit and was not frame-inspected (>100 MB cap). It is preserved untouched locally and listed in `.gitignore`.
> - Earlier `Doctor 1` and `Real Estate 1–5` classifications remain provisional based on filenames & aspect metadata; visually confirm before claiming any client relationship or project history.

---

## 1. Confirmed Supplied Video Assets & Mapping

| Asset File (`public/assets/...`) | Res / Ratio / Dur | Git Status | Verified Status | Assigned Industry / Page(s) | Placement Strategy |
| --- | --- | --- | --- | --- | --- |
| `videos/villa.mp4` | 1440×2560 · 9:16 · 41.5s (233 MB) | Ignored (local master >100 MB) | Binary metadata verified | **Real Estate**, **Interior Design**, **Construction** | Click-to-load `preload="none"` player on local/CDN builds; gracefully notes unavailable master when missing on Git-only deploys |
| `videos/restuarant.mp4` | 1440×2560 · 9:16 · 13.7s (78 MB) | Ignored (local master) | Binary metadata verified | **Cafés & Restaurants**, **Hotels & Banquets**, **Hospitality** | Click-to-load `preload="none"` |
| `videos/cafe edit.mp4` | 1080×1920 · 9:16 · 32.9s (73 MB) | Ignored (local master) | Binary metadata verified | **Cafés & Restaurants**, **Video Production** | Click-to-load `preload="none"` |
| `videos/cafe_glowup_reel.mp4` | 1080×1920 · 9:16 · 39.6s (15.7 MB) | Tracked | Sampled (`EDITOR RAJ` mark flagged) | **Cafés & Restaurants**, **Social Media Mgmt** | Included as-is (`preload="none"`) |
| `videos/Edit.mp4` | 720×1280 · 9:16 · 14.4s (2.9 MB) | Tracked | Binary metadata verified (provisional) | **E-commerce**, **UGC Content** | Click-to-load `preload="none"` |
| `videos/Founder-Intro/Founder-Intro.mp4` | 1080×1920 · 9:16 · 15.0s (15.1 MB) | Tracked | Confirmed **Om** | **Founders**, `/about` | Click-to-load `preload="none"` |
| `videos/preloader-intro.mp4` | 1920×1080 · 16:9 · 12.0s (8.95 MB) | Tracked | Sampled | Hero `Watch Intro` (desktop) | On-demand user trigger only |
| `videos/preloader-mobile.mp4` | 1080×1920 · 9:16 · 14.0s (9.7 MB) | Tracked | Sampled | Hero `Watch Intro` (mobile) | On-demand user trigger only |
| `videos/scroll-story/website GSAP.mp4` | 1920×1080 · 16:9 · 8.0s (5.35 MB) | Tracked | Sampled | Preserved archive (not used on homepage) | Preserved intact |

---

## 2. Supplied Portfolio URL Mapping (Neutral Labels — No Claimed Client Metrics)

| Portfolio Project | URL | Label | Matched Industries |
| --- | --- | --- | --- |
| Vicky Balloon Decoration | `https://www.vickyballoondecoration.in/` | Selected Digital Work | Event Planners, Hospitality |
| Aayojan House | `https://ayojan-house.vercel.app/` | Selected Digital Work | Event Planners, Hotels & Banquets |
| Walkthrough | `https://walkthrough-one-gold.vercel.app/` | Digital Concept | Real Estate, Interior Design, Construction, Coworking |
| ParkShare | `https://parkshare-blue.vercel.app/` | Digital Concept | Automotive, Professional Services |
| The Potbelly Patna | `https://thepotbellypatna.vercel.app/` | Website Experience | Cafés & Restaurants, Hotels & Banquets |
| Patna Prime Digital | `https://patnaprimedigital.vercel.app/` | Digital Concept | Professional Services, E-commerce |
| Cafe Website | `https://cafe-website-flax.vercel.app/` | Digital Concept | Cafés & Restaurants, Hospitality |

---

## 3. Missing Industry Media (To Drop Into `public/assets/videos/` Later)

None of the following industry-specific reels exist yet inside the repository:
- **Hospitals / Clinics:** `Hospital 1`, additional clinic walk-throughs
- **Beauty & Wellness / Fitness / Education / Automotive / Travel / Interior / Furniture / Construction / Coworking**

Until those files are uploaded (and kept under GitHub's 100 MB limit or hosted on CDN), those industry pages render high-craft **art-directed typographic & optical visual compositions** matching each sector's distinct visual identity — zero stock photos, zero broken video boxes, zero invented client imagery.
