import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/constants/site";

// 検索エンジンに伝えるページの一覧
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
  ];
}
