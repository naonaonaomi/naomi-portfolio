import type { MetadataRoute } from "next";
import { homePath, portfolioSite } from "@/lib/constants/site";
import common from "@/lib/content/common";

// Webアプリマニフェスト。ホーム画面に追加したときの名前とアイコンを決める
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: portfolioSite.title,
    short_name: portfolioSite.author,
    description: common.description,
    lang: portfolioSite.lang,
    start_url: homePath,
    scope: homePath,
    display: "browser",
    background_color: portfolioSite.themeColor,
    theme_color: portfolioSite.themeColor,
    icons: [
      { src: portfolioSite.icons.app192, sizes: "192x192", type: "image/png" },
      { src: portfolioSite.icons.app512, sizes: "512x512", type: "image/png" },
      { src: portfolioSite.icons.maskable, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
