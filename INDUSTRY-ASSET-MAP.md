# PEPPER THEORY — Industry Asset Map

> **Updated:** 2026-12-29  
> **Audit note:** 6 newly uploaded industry videos were discovered in `public/assets/videos/` right before the final push (`Doctor 1.mp4`, `Real Estate 1–5.mp4`). All 6 have been binary-inspected, pushed to GitHub (`5997fbf`), and wired with click-to-load `preload="none"` playback onto `/industries/doctors` and `/industries/real-estate`. No original files were renamed, moved, overwritten, or deleted.

---

## 0. Newly Discovered & Wired Industry Videos

| Asset File (`public/assets/videos/...`) | Res / Ratio / Dur | Size | Git Status | Wired Route |
| --- | --- | --- | --- | --- |
| `Doctor 1.mp4` | 1080×1920 · 9:16 · 18.05s · 30fps | 4.09 MB | Tracked (`5997fbf`) | `/industries/doctors` (Hero player) |
| `Real Estate 1.mp4` | 1080×1920 · 9:16 · 19.67s · 30fps | 29.58 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Hero player) |
| `Real Estate 2.mp4` | 1080×1920 · 9:16 · 38.34s · 30fps | 64.17 MB | Tracked (`5997fbf` · GitHub >50MB advisory) | `/industries/real-estate` (Gallery) |
| `Real Estate 3.mp4` | 720×1280 · 9:16 · 9.29s · 30fps | 2.48 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Gallery) |
| `Real Estate 4.mp4` | 720×1280 · 9:16 · 6.80s · 30fps | 0.82 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Gallery) |
| `Real Estate 5.mp4` | 1080×1920 · 9:16 · 85.50s · 30fps | 21.90 MB | Tracked (`5997fbf`) | `/industries/real-estate` (Gallery) |

> **Note:** Classifications are provisional based on filenames & aspect metadata; visually confirm each clip's contents before claiming any client relationship or project history.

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
- **Hospitals / Doctors / Clinics:** `Hospital 1`, `Doctor 1`, `Doctor 2`
- **Jewellery & Fashion:** macro jewellery reel, bridal/fashion lookbook reel
- **Beauty & Wellness / Fitness / Education / Automotive / Travel / Interior / Furniture / Construction / Coworking**

Until those files are uploaded (and kept under GitHub's 100 MB limit or hosted on CDN), those industry pages render high-craft **art-directed typographic & optical visual compositions** matching each sector's distinct visual identity — zero stock photos, zero broken video boxes, zero invented client imagery.
