# PEPPER THEORY — Asset Manifest (Phase 01 Audit)

> **Audit date:** 2026-12-28  
> **Project root audited:** `C:\Users\DELL\Downloads\PaperTheory`  
> **Original assets modified / renamed / deleted:** **None**  
> **Total files found:** **205** (14 standalone media files + 191 WebP scroll-story frames)  
> **Total disk size:** **~554.7 MB** (videos ~534.5 MB, images ~3.7 MB, scroll-story frames ~16.57 MB)  
> **Project code status:** Empty / no Next.js project yet (no `package.json`, `tsconfig.json`, `next.config.*`, or `src/` directory exists).

---

## 1. Executive Findings & Critical Issues

1. **11 of 14 standalone assets are at the project root instead of `public/assets/`**  
   Next.js only serves static files placed inside `public/`. These files must be **copied** (never deleted/renamed without approval) into `public/assets/` before they can be referenced at `/assets/...`.
2. **GSAP scroll-story sequence is missing `frame_0125.webp`**  
   `public/assets/videos/scroll-story/frames/` contains **191 files** (`frame_0001.webp` to `frame_0192.webp`) with a single gap at **frame 125**. `website GSAP.mp4` (192 frames, 24 fps, 8.00s) appears to be its exact source video.
3. **Very heavy video bitrates require web optimisation copies**  
   - `villa.mp4` — **233.01 MB** (1440×2560, 60 fps, **47.11 Mbps**)
   - `restuarant.mp4` — **77.76 MB** (1440×2560, 60 fps, **47.77 Mbps**) — note filename spelling `restuarant`
   - `cafe edit.mp4` — **72.72 MB** (1080×1920, 30 fps, **18.54 Mbps**)  
   These should be kept untouched as masters and transcoded into web-ready `.mp4`/`.webm` copies (plus poster images) before production deployment.
4. **Opaque backgrounds on `logo-dark.png` and `logo-white.png`**  
   Pixel sampling confirmed:
   - `Logo.png` — transparent RGBA (`corner ARGB=(0,0,0,0)`)
   - `logo-dark.png` — opaque RGB with solid **black** background (`corner ARGB=(255,0,0,0)`)
   - `logo-white.png` — opaque RGB with solid **near-white** background (`corner ARGB=(255,254,254,254)`) — will show a visible white box on Studio Cream `#F5F0E8` unless converted/replaced with a transparent dark SVG/PNG or handled cleanly.
5. **Visual/watermark flags observed in previewed videos**
   - `cafe_glowup_reel.mp4` — Displays **`EDITOR RAJ`** watermark in the top-right corner. Confirm ownership/approval before publishing.
   - `preloader-intro.mp4` — Contains baked-in swatch/label artifacts in sampled frames (e.g., `Theory Black #F5F0E8`, `#FFF36B`) and a bottom-right sparkle mark.
   - `preloader-mobile.mp4` — Contains baked-in label artifacts (`ELECTRIC LIME #17151D`), a mock UI card reading `+$10,000 NEW LEAD` (must not be presented as real client results), and a bottom-right sparkle mark.
   - `website GSAP.mp4` — Contains a typo at `00:02` (`SONTENT → TRAFFIC → LEADS`), swapped colour-label text on cards, and a bottom-right sparkle mark.
6. **Only one founder video present (`Founder-Intro.mp4`)**  
   No separate verified Om and Vivek intro videos or still founder portraits are currently supplied.

---

## 2. Complete Inventory — Brand & Image Assets

| Exact Current Path | Format | Dimensions | Aspect | Alpha | Size | Verified Notes | Recommended Usage |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `Logo.png` | PNG (RGBA, 8-bit) | 1254×1254 | 1:1 | Yes | 0.53 MB | Root folder; corner/center pixels transparent `(0,0,0,0)`. | Primary transparent logo overlay for dark/glass headers & footer (copy to `public/assets/brand/logo.png`). Visual check recommended before final placement. |
| `logo-dark.png` | PNG (RGB, 8-bit) | 1254×1254 | 1:1 | No | 0.43 MB | Root folder; opaque **black** background `(0,0,0)`. | Dark `#17151D` / `#000000` square logo tile, social avatar, or dark-card mark (copy to `public/assets/brand/logo-dark.png`). |
| `logo-white.png` | PNG (RGB, 8-bit) | 1254×1254 | 1:1 | No | 0.78 MB | Root folder; opaque **near-white** background `(254,254,254)`. | Light white-surface mark only (avoid placing directly on Studio Cream `#F5F0E8` without transparency or `mix-blend-mode: multiply` testing). Copy to `public/assets/brand/logo-white.png`. |
| `Pepper Theory Brand Identity Board.png` | PNG (RGB, 8-bit) | 1536×1024 | 3:2 | No | 1.67 MB | Root folder; dark corner `(13,12,18)`, cream center `(251,241,231)`. | Internal design reference (do not need to ship publicly unless featured on `/about` brand philosophy). |
| `public/assets/brand/favicons/favicon.png` | PNG (RGBA, 8-bit) | 1254×1254 | 1:1 | Yes | 0.29 MB | Already inside `public/assets/`; transparent corner `(0,0,0,0)`. | Source master for favicon & app icon. Generate resized `32×32`, `180×180`, and `512×512` copies without overwriting original. |

> **Verification note:** Standalone PNG visual previews were unavailable to the viewer tool during this session, so background/alpha notes above come strictly from binary PNG header parsing and corner/center pixel sampling.

---

## 3. Complete Inventory — Video Assets

All MP4 files use **`avc1` (H.264)** video, **`mp4a` (AAC)** audio, and `0°` rotation.

| Exact Current Path | Res (W×H) | Aspect | Duration | FPS | Frames | Size | Bitrate | Visual Inspection Status | Provisional Classification & Recommended Usage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `public/assets/videos/preloader-intro.mp4` | 1920×1080 | 16:9 (Landscape) | 12.01s | 24 | 288 | 8.95 MB | 6.25 Mbps | Sampled (0s, 4s, 8s) | **Desktop Preloader (Animation 01)**. Shows laptop/analytics/social/logo reveal. Note hex-label artifacts & sparkle mark; play muted with fast skip + session gating. |
| `public/assets/videos/preloader-mobile.mp4` | 1080×1920 | 9:16 (Vertical) | 14.02s | 24 | 336 | 9.70 MB | 5.80 Mbps | Sampled (0s, 4s, 8s) | **Mobile Preloader (Animation 01)**. Shows vertical brand/reel/growth reveal. Contains mock `+$10,000 NEW LEAD` card & hex-label artifacts — confirm before use; play muted with skip. |
| `website GSAP.mp4` | 1920×1080 | 16:9 (Landscape) | 8.00s | 24 | 192 | 5.35 MB | 5.61 Mbps | Sampled (0s, 2s, 4s, 6s) | **Scroll-Story Master Source / Fallback Video**. Matches `scroll-story/frames/` (192 frames). Use as reduced-motion/low-power fallback and source to recover missing `frame_0125.webp`. Note `SONTENT` typo at `00:02`. |
| `Founder-Intro.mp4` | 1080×1920 | 9:16 (Vertical) | 15.02s | 24 | 360 | 15.06 MB | 8.41 Mbps | Binary only (preview unavailable) | **Provisional: Founders / Animation 09**. Vertical format; confirm whether it features Om, Vivek, or both before assigning to a specific founder card. Copy to `public/assets/videos/Founder-Intro/`. |
| `cafe_glowup_reel.mp4` | 1080×1920 | 9:16 (Vertical) | 39.57s | 30 | 1,187 | 15.70 MB | 3.33 Mbps | Sampled (0s, 10s, 20s, 30s) | **Provisional: Social Media Mgmt / Hospitality Reel**. Hinglish café Instagram audit/content-plan reel (`CAFÉ GLOW-UP`). **Warning:** `EDITOR RAJ` text visible top-right — verify brand clearance. Do not claim as a paid client case study. |
| `cafe edit.mp4` | 1080×1920 | 9:16 (Vertical) | 32.91s | 30 | 987 | 72.72 MB | 18.54 Mbps | Binary only (preview unavailable) | **Provisional: Video Production / Hospitality**. Confirm footage content & ownership. Needs web-optimised encode (target ~4–8 MB) before embedding. |
| `Edit.mp4` | 720×1280 | 9:16 (Vertical) | 14.37s | 30 | 428 | 2.94 MB | 1.71 Mbps | Binary only (preview unavailable) | **Ambiguous — Provisional: Video Production / Short-form Reel**. Generic filename; preview before assigning to a specific service or industry page. |
| `restuarant.mp4` | 1440×2560 | 9:16 (Vertical) | 13.65s | 60 | 816 | 77.76 MB | 47.77 Mbps | Binary only (preview unavailable) | **Provisional: Hospitality / Video Production**. Note spelling (`restuarant`). Very high bitrate — transcode a web copy (~1080×1920, 30 fps, ~4–6 MB) for fast playback. |
| `villa.mp4` | 1440×2560 | 9:16 (Vertical) | 41.49s | 60 | 2,487 | **233.01 MB** | **47.11 Mbps** | Binary only (>100 MB preview skipped) | **Provisional: Real Estate / 3D Visualisation / Video Production**. **Critical:** far too large for direct browser streaming. Keep master untouched and create compressed web copy (~8–15 MB) + poster frame. |

> **Ownership & Claims Rule:** None of the filenames above confirm a paid client engagement, metric, testimonial, or result. Label them neutrally (e.g., *Video Production Sample*, *Motion Graphics Reel*, *Hospitality Edit*) until confirmed.

---

## 4. GSAP Scroll-Story Frame Sequence

| Property | Value |
| --- | --- |
| **Directory** | `public/assets/videos/scroll-story/frames/` |
| **File naming pattern** | `frame_0001.webp` → `frame_0192.webp` (4-digit zero-padded) |
| **Actual frame count** | **191** files |
| **Missing frame(s)** | **`frame_0125.webp`** (gap between `0124` and `0126`) |
| **Format & compression** | `WEBP (VP8)`, no alpha (`hasAlpha: false`) |
| **Dimensions** | `1920 × 1080` (16:9 landscape) — uniform across all 191 frames |
| **Total size** | **16.57 MB** (`17,378,440` bytes) |
| **Per-frame size** | Avg **88.9 KB** · Min **40.3 KB** · Max **146.0 KB** |
| **Source relationship** | Matches `website GSAP.mp4` (`1920×1080`, 24 fps, 8.00s, 192 samples) |
| **Recommended implementation** | Canvas-based GSAP ScrollTrigger pinned section (`Animation 04`). Build index array directly from existing 191 files (skipping `0125`) OR extract `frame_0125.webp` from `website GSAP.mp4`. Use progressive chunked preloading (hero/key frames first, then nearby window) + `frame_0001.webp` poster + mobile/reduced-motion static or `website GSAP.mp4` fallback. |

---

## 5. Folder Audit vs. Expected Structure

| Expected Path | Current Status | Action Needed |
| --- | --- | --- |
| `public/assets/brand/` | Only `favicons/favicon.png` exists | Copy root logos (`Logo.png`, `logo-dark.png`, `logo-white.png`) here once approved |
| `public/assets/brand/favicons/` | `favicon.png` (1254×1254) | Generate resized web favicon/apple-touch icons as new files |
| `public/assets/videos/` | `preloader-intro.mp4`, `preloader-mobile.mp4`, `scroll-story/` | Copy root videos here (and add web-optimised copies + posters) |
| `public/assets/videos/scroll-story/frames/` | 191 WebP frames (`frame_0125.webp` missing) | Map existing 191 frames or extract missing `frame_0125.webp` |
| `public/assets/videos/Founder-Intro/` | **Missing folder** (`Founder-Intro.mp4` is at root) | Copy `Founder-Intro.mp4` here; clarify Om vs. Vivek video split |
| `public/assets/images/` | **Missing folder** | Add portfolio screenshots, founder portraits, and poster frames |
| `public/assets/illustrations/` | **Missing folder** | Optional — CSS/SVG/3D procedural artwork can cover this |
| `public/assets/icons/` | **Missing folder** | Optional — `lucide-react` covers UI icons |

---

## 6. Missing Essentials (Prioritised)

### Critical (Needed before full launch)
1. **Separate Founder Intro Videos & Portraits (Om & Vivek)** — Only one `Founder-Intro.mp4` is currently present; confirm who appears in it and whether a second video/portraits will be supplied.
2. **Transparent Dark Logo (SVG or PNG)** — Needed for Studio Cream `#F5F0E8` and light glass surfaces (`logo-white.png` has an opaque white background).
3. **Portfolio Website Screenshots / Previews** — For the 7 live project URLs:
   - Vicky Balloon Decoration (`https://www.vickyballoondecoration.in/`)
   - Aayojan House (`https://ayojan-house.vercel.app/`)
   - Walkthrough (`https://walkthrough-one-gold.vercel.app/`)
   - ParkShare (`https://parkshare-blue.vercel.app/`)
   - The Potbelly Patna (`https://thepotbellypatna.vercel.app/`)
   - Patna Prime Digital (`https://patnaprimedigital.vercel.app/`)
   - Cafe Website (`https://cafe-website-flax.vercel.app/`)
4. **Web-optimised video encodes + poster thumbnails** — Especially `villa.mp4` (233 MB), `restuarant.mp4` (78 MB), and `cafe edit.mp4` (73 MB).
5. **Missing `frame_0125.webp`** — Recover from `website GSAP.mp4` or allow ScrollSequence to use the 191 available frames cleanly.

### Important (Can use styled CSS/SVG/3D fallbacks initially)
6. **Service/Industry-specific media** for non-hospitality / non-villa verticals:
   - Healthcare (hospital promo video / visuals)
   - Education (campus / admission visuals)
   - E-commerce (shop / product video & UGC)
   - Automotive (vehicle promo reel)
   - UGC AI / creator-style sample video
7. **Proper favicon set & OG image** — `favicon-32x32.png`, `apple-touch-icon.png` (180×180), and `og-image.png` (1200×630) derived from approved brand assets.
8. **Clearance confirmation on flagged visuals** — `EDITOR RAJ` watermark on `cafe_glowup_reel.mp4`, mock `+$10,000 NEW LEAD` UI in `preloader-mobile.mp4`, and typo/swatch labels in `website GSAP.mp4` / `preloader-intro.mp4`.

### Optional / Future
9. **3D model files (`.glb`/`.gltf`)** — Not supplied; lightweight procedural Three.js / React Three Fiber / SVG compositions will be used where justified.
10. **Verified contact channels** — Email (`peppertheoryagency@gmail.com`) and Instagram (`@peppertheoryagency`) must remain editable in `src/lib/site-config.ts` and hidden/unverified until tested.

---

## 7. Provisional Asset → Website Section Mapping

| Website Area | Current Supplied Asset(s) | Notes |
| --- | --- | --- |
| Preloader (Desktop) | `public/assets/videos/preloader-intro.mp4` | Session-gated, muted, skip button |
| Preloader (Mobile) | `public/assets/videos/preloader-mobile.mp4` | Confirm `+$10,000` mock card clearance |
| Header / Footer Logo | `Logo.png` (transparent), `logo-dark.png` (black tile) | Copy to `public/assets/brand/`; add transparent dark logo for cream |
| Favicon | `public/assets/brand/favicons/favicon.png` | Generate resized copies |
| Homepage Scroll Story (Anim 04) | `public/assets/videos/scroll-story/frames/frame_0001..0192.webp` (191 frames) | Fallback: `website GSAP.mp4` |
| Founders (Anim 09) | `Founder-Intro.mp4` | Confirm Om vs. Vivek; second video missing |
| Hospitality / Video Production | `cafe edit.mp4`, `restuarant.mp4`, `Edit.mp4` | Needs preview confirmation + compression |
| Social Media Mgmt / Reels | `cafe_glowup_reel.mp4` | Resolve `EDITOR RAJ` watermark first |
| Real Estate / 3D Visualisation | `villa.mp4` | Must transcode from 233 MB before web use |
| Portfolio Websites (7 URLs) | External URLs only (no local screenshots yet) | Capture/add screenshots during Phase 06 |
| Brand Reference | `Pepper Theory Brand Identity Board.png` | Palette & identity guide |
