import type { Metadata, Viewport } from "next";
import NotFoundScreen from "@/components/status/NotFoundScreen";
import { portfolioSite, siteUrl } from "@/lib/constants/site";
import { defaultLocale } from "@/lib/i18n/config";
import common from "@/lib/i18n/dictionaries/common/ja";
import "./globals.css";

// ブラウザの枠の色
export const viewport: Viewport = {
  themeColor: portfolioSite.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: portfolioSite.title,
  description: common.description,
  icons: {
    icon: [
      { url: portfolioSite.icons.ico, sizes: "32x32" },
      { url: portfolioSite.icons.app192, type: "image/png", sizes: "192x192" },
    ],
    apple: portfolioSite.icons.apple,
  },
};

// どのページにも当てはまらないURLに出す、サイト全体の404ページ。既定の言語で出す
export default function GlobalNotFound() {
  return (
    <html
      lang={defaultLocale}
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col bg-light-gray font-sans text-black">
        <main className="flex-1">
          <NotFoundScreen showSiteName />
        </main>
      </body>
    </html>
  );
}
