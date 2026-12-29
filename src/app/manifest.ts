import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { BRAND_ASSETS } from "@/lib/assets";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — ${SITE_CONFIG.positioning}`,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: SITE_CONFIG.palette.cream,
    theme_color: SITE_CONFIG.palette.black,
    icons: [
      {
        src: BRAND_ASSETS.favicon,
        sizes: "1254x1254",
        type: "image/png",
      },
    ],
  };
}
