// 各ページの <head> に入るメタデータ（検索結果や SNS の共有カードに出る情報）を組み立てる

import type { Metadata } from "next";
import { portfolioSite } from "@/lib/constants/site";
import { localePath, locales, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// ロケールを OGP の形（ja_JP、en_US）にする
function ogLocale(locale: Locale) {
  const { language, region } = new Intl.Locale(locale).maximize();

  return `${language}_${region}`;
}

// ページごとのメタデータを作る。正規URL、言語版の一覧、SNSの共有カードを含む
export function pageMetadata({ locale, path, dict }: {
  locale: Locale;
  path: string; // 言語の部分を含まないパス
  dict: Pick<Dictionary, "common">;
}): Metadata {
  const image = { ...portfolioSite.ogImage, alt: dict.common.ogImageAlt };

  return {
    description: dict.common.description,
    alternates: {
      canonical: localePath(locale, path),
      languages: {
        ...Object.fromEntries(locales.map((target) => [target, localePath(target, path)])),
        "x-default": path || "/", // 言語なしのURL。ブラウザの言語に合わせて振り分ける
      },
    },
    openGraph: {
      type: "website",
      siteName: portfolioSite.title,
      title: portfolioSite.title,
      description: dict.common.description,
      url: localePath(locale, path),
      locale: ogLocale(locale),
      alternateLocale: locales.filter((target) => target !== locale).map(ogLocale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: portfolioSite.title,
      description: dict.common.description,
      images: [image],
    },
  };
}
