import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import PortfolioHeader from "@/components/Header";
import PortfolioFooter from "@/components/Footer";
import { homePath, manifestPath, portfolioSite, siteUrl } from "@/lib/constants/site";
import { isLocale, localePath, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import "../globals.css";

// ルートレイアウトで使うフォント
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 対応ロケール分のページをビルド時に生成する
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// ブラウザの枠の色
export const viewport: Viewport = {
  themeColor: portfolioSite.themeColor,
};

// 全ページに共通するメタデータ
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: portfolioSite.title, template: `%s | ${portfolioSite.title}` },
    description: dict.common.description,
    applicationName: portfolioSite.title,
    authors: [{ name: portfolioSite.author }],
    creator: portfolioSite.author,
    manifest: localePath(lang, manifestPath),
    icons: {
      icon: [
        { url: portfolioSite.icons.ico, sizes: "32x32" },
        { url: portfolioSite.icons.app192, type: "image/png", sizes: "192x192" },
      ],
      apple: portfolioSite.icons.apple,
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

// ルートレイアウト。lang をロケールで切り替える
export default async function PortfolioLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const home = `${siteUrl}${localePath(lang, homePath)}`;

  // 検索エンジンに伝える、サイトと作者の情報
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: portfolioSite.title,
        description: dict.common.description,
        inLanguage: lang,
        author: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: portfolioSite.author,
        url: home,
      },
    ],
  };

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* 構造化データ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <PortfolioHeader
          locale={lang}
          dict={{ common: dict.common }}
        />
        <main className="flex-1">{children}</main>
        <PortfolioFooter />
      </body>
    </html>
  );
}
