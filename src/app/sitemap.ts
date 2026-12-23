import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const BUILD_DATE = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) {
    return [];
  }

  return [
    {
      url: siteConfig.siteUrl,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/daftar`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
