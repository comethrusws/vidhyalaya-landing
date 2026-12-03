import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.domain, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.domain}/#platform`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.domain}/#modules`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.domain}/#compliance`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.domain}/#faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.domain}/#contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];
}
