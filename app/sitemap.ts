import type { MetadataRoute } from "next";
import { homePath, siteUrl } from "@/lib/constants/site";
import { localePath, locales } from "@/lib/i18n/config";

// 検索エンジンに伝えるページの一覧。言語ごとに、ほかの言語版のURLを添えて載せる
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((locale) => [locale, `${siteUrl}${localePath(locale, homePath)}`]),
  );

  return locales.map((locale) => ({
    url: `${siteUrl}${localePath(locale, homePath)}`,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: { languages },
  }));
}
