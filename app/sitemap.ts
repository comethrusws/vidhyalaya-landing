import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * One page, one URL. Anchor links are not separate pages, so they stay out of
 * the sitemap and the page consolidates every signal on the canonical URL.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.domain,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
