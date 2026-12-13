import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const BUILD_DATE = "2026-12-13";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) {
    return [];
  }

  return [
    {
      url: siteConfig.siteUrl,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
