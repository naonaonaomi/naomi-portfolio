// 各ページの <head> に入るメタデータ（検索結果や SNS の共有カードに出る情報）を組み立てる

import type { Metadata } from "next";
import { portfolioSite } from "@/lib/constants/site";
import common from "@/lib/content/common";

// ページごとのメタデータを作る。正規URLとSNSの共有カードを含む
export function pageMetadata({ path }: {
  path: string; // ページのパス
}): Metadata {
  const image = { ...portfolioSite.ogImage, alt: common.ogImageAlt };

  return {
    description: common.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: portfolioSite.title,
      title: portfolioSite.title,
      description: common.description,
      url: path,
      locale: portfolioSite.ogLocale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: portfolioSite.title,
      description: common.description,
      images: [image],
    },
  };
}
