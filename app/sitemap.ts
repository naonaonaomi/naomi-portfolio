import type { MetadataRoute } from "next";
import { eclipsePath, homePath, siteUrl } from "@/lib/site";

// 検索エンジンに伝えるページの一覧
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}${homePath}`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}${eclipsePath}`,
      changeFrequency: "monthly",
      priority: .8,
    },
  ];
}
