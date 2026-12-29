import type { AssetVideoMeta } from "@/types";

export const BRAND_ASSETS = {
  /** Transparent RGBA 1254x1254 — best for dark & glass surfaces */
  logoTransparent: "/assets/brand/Logo.png",
  /** Opaque black background 1254x1254 — use inside solid black containers */
  logoOnDarkTile: "/assets/brand/logo-dark.png",
  /** Opaque near-white background 1254x1254 — avoid placing bare on #F5F0E8 cream */
  logoOnWhiteTile: "/assets/brand/logo-white.png",
  /** Reference brand identity board 1536x1024 */
  identityBoard: "/assets/brand/Pepper%20Theory%20Brand%20Identity%20Board.png",
  /** Transparent RGBA 1254x1254 symbol mark */
  favicon: "/assets/brand/favicons/favicon.png",
} as const;

export const VIDEO_ASSETS = {
  preloaderDesktop: {
    id: "preloader-desktop",
    src: "/assets/videos/preloader-intro.mp4",
    label: "Pepper Theory Desktop Intro",
    aspect: "16/9",
    width: 1920,
    height: 1080,
    durationSec: 12.01,
    sizeMB: 8.95,
    hasAudio: true,
    note: "Contains subtle hex-label artifacts and corner mark; play muted with skip button.",
  },
  preloaderMobile: {
    id: "preloader-mobile",
    src: "/assets/videos/preloader-mobile.mp4",
    label: "Pepper Theory Mobile Intro",
    aspect: "9/16",
    width: 1080,
    height: 1920,
    durationSec: 14.02,
    sizeMB: 9.7,
    hasAudio: true,
    note: "Included as-is per Phase 02; contains stylized mock lead card (+$10,000) — never label as a real client result.",
  },
  scrollStoryFallback: {
    id: "scroll-story-fallback",
    src: "/assets/videos/scroll-story/website%20GSAP.mp4",
    label: "Pepper Theory Scroll Story Master",
    aspect: "16/9",
    width: 1920,
    height: 1080,
    durationSec: 8,
    sizeMB: 5.35,
    hasAudio: true,
    note: "Matches 192-frame source sequence; fallback for reduced-motion or low-bandwidth contexts.",
  },
  founderOm: {
    id: "founder-om",
    src: "/assets/videos/Founder-Intro/Founder-Intro.mp4",
    label: "Om — Co-Founder Introduction",
    aspect: "9/16",
    width: 1080,
    height: 1920,
    durationSec: 15.02,
    sizeMB: 15.06,
    hasAudio: true,
    note: "Confirmed by owner to feature Om.",
  },
  cafeGlowupReel: {
    id: "cafe-glowup-reel",
    src: "/assets/videos/cafe_glowup_reel.mp4",
    label: "Café Glow-Up Motion Reel",
    aspect: "9/16",
    width: 1080,
    height: 1920,
    durationSec: 39.57,
    sizeMB: 15.7,
    hasAudio: true,
    note: "Included as-is per Phase 02; displays EDITOR RAJ top-right text — confirm ownership before public launch.",
  },
  cafeEdit: {
    id: "cafe-edit",
    src: "/assets/videos/cafe%20edit.mp4",
    label: "Café Promotional Edit",
    aspect: "9/16",
    width: 1080,
    height: 1920,
    durationSec: 32.91,
    sizeMB: 72.72,
    hasAudio: true,
    note: "High bitrate (18.54 Mbps); lazy-load with preload='none' until compressed web encode is ready.",
  },
  shortEdit: {
    id: "short-edit",
    src: "/assets/videos/Edit.mp4",
    label: "Short-Form Edit Sample",
    aspect: "9/16",
    width: 720,
    height: 1280,
    durationSec: 14.37,
    sizeMB: 2.94,
    hasAudio: true,
  },
  restaurantEdit: {
    id: "restaurant-edit",
    src: "/assets/videos/restuarant.mp4",
    label: "Restaurant Production Reel",
    aspect: "9/16",
    width: 1440,
    height: 2560,
    durationSec: 13.65,
    sizeMB: 77.76,
    hasAudio: true,
    note: "Very high bitrate (47.77 Mbps); lazy-load with preload='none' until compressed web encode is ready.",
  },
  villaReel: {
    id: "villa-reel",
    src: "/assets/videos/villa.mp4",
    label: "Villa Property Reel",
    aspect: "9/16",
    width: 1440,
    height: 2560,
    durationSec: 41.49,
    sizeMB: 233.01,
    hasAudio: true,
    note: "CRITICAL: 233 MB master file — never autoplay; use preload='none' and user-initiated playback until compressed.",
  },
} satisfies Record<string, AssetVideoMeta>;

/** First frame kept as poster image for selected editorial cards (original sequence files preserved on disk). */
export const SCROLL_STORY_POSTER =
  "/assets/videos/scroll-story/frames/frame_0001.webp";
