import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/info";

const LAST_MODIFIED = "2026-12-10";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1 }];
}
