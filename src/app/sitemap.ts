import type { MetadataRoute } from "next";
import { PRERENDER_MONTH } from "@/lib/duration";
import { SITE_URL } from "@/lib/site";

/**
 * Single-page portfolio, so there is exactly one indexable URL. Section
 * anchors are deliberately omitted — crawlers discard URL fragments.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      // Deterministic so the route stays statically generated; reading the
      // live clock here would opt sitemap.xml into on-demand rendering.
      lastModified: new Date(`${PRERENDER_MONTH}-01T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
