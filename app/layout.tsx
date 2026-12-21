// 全ページに共通するヘッダー、フッター、サイト情報

import type { Metadata, Viewport } from "next";
import PortfolioFooter from "@/components/footer/Footer";
import PortfolioHeader from "@/components/header/Header";
import { homePath, portfolioSite, siteUrl } from "@/lib/constants/site";
import common from "@/lib/content/common";
import "./globals.css";

// ブラウザの枠の色
export const viewport: Viewport = {
  themeColor: portfolioSite.themeColor,
};

// 全ページに共通するメタデータ
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: common.title, template: `%s | ${common.title}` },
  description: common.description,
  applicationName: common.title,
  authors: [{ name: common.author }],
  creator: common.author,
  icons: {
    icon: [
      { url: portfolioSite.icons.ico, sizes: "32x32" },
      { url: portfolioSite.icons.app192, type: "image/png", sizes: "192x192" },
    ],
    apple: portfolioSite.icons.apple,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export default function PortfolioLayout({ children }: LayoutProps<"/">) {
  const home = `${siteUrl}${homePath}`;

  // 検索エンジンに伝える、サイトと作者の情報
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: common.title,
        description: common.description,
        inLanguage: portfolioSite.lang,
        author: { "@id": `${home}#person` },
      },
      {
        "@type": "Person",
        "@id": `${home}#person`,
        name: common.author,
        url: home,
      },
    ],
  };

  return (
    <html
      id="top"
      lang={portfolioSite.lang}
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col bg-gray-1 font-sans text-black">
        {/* 構造化データ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <PortfolioHeader />
        <main className="flex-1">{children}</main>
        <PortfolioFooter />
      </body>
    </html>
  );
}
