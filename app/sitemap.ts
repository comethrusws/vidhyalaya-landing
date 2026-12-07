import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.domain, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.domain}/#product`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.domain}/#pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.domain}/#features`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.domain}/#id-cards`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.domain}/#compliance`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.domain}/#faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.domain}/#contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];
}
