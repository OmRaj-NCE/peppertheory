import type { MetadataRoute } from "next";
import { getCanonicalBase } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const base = getCanonicalBase();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
