import type { MetadataRoute } from "next";
import { homePath, siteUrl } from "@/lib/constants/site";

// 検索エンジンに伝えるページの一覧
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}${homePath}`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
