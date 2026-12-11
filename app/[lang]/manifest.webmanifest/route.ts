import type { MetadataRoute } from "next";
import { homePath, portfolioSite } from "@/lib/constants/site";
import { isLocale, localePath, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export const dynamic = "force-static";

// 対応ロケール分のマニフェストをビルド時に生成する
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Webアプリマニフェスト。ホーム画面に追加したときの名前とアイコンを言語ごとに決める
export async function GET(_request: Request, { params }: RouteContext<"/[lang]/manifest.webmanifest">) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response(null, { status: 404 });

  const dict = await getDictionary(lang);

  const manifest: MetadataRoute.Manifest = {
    name: portfolioSite.title,
    short_name: portfolioSite.author,
    description: dict.common.description,
    lang,
    start_url: localePath(lang, homePath),
    scope: localePath(lang, homePath),
    display: "browser",
    background_color: portfolioSite.themeColor,
    theme_color: portfolioSite.themeColor,
    icons: [
      { src: portfolioSite.icons.app192, sizes: "192x192", type: "image/png" },
      { src: portfolioSite.icons.app512, sizes: "512x512", type: "image/png" },
      { src: portfolioSite.icons.maskable, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };

  return Response.json(manifest, { headers: { "Content-Type": "application/manifest+json" } });
}
