// 公開先のURL
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");

// TOPページのパス
export const homePath = "/";

// サイト共通の定数
export const portfolioSite = {
  lang: "ja",        // ページの言語
  ogLocale: "ja_JP", // 共有カードの言語と地域
  themeColor: "#F1F1F1",
  ogImage: { url: "/og.jpg", width: 1200, height: 630 },
  // アイコン
  icons: {
    ico: "/favicon.ico",
    apple: "/icons/apple-icon.png",
    app192: "/icons/icon-192.png",
    app512: "/icons/icon-512.png",
    maskable: "/icons/icon-maskable-512.png",
  },
} as const;

// 作品「ECLIPSE」の詳細ページのパス
export const eclipsePath = "/works/eclipse";

// 作品「ECLIPSE」のサイトのURL
export const eclipseUrl = (process.env.NEXT_PUBLIC_ECLIPSE_URL || "https://eclipse-three-olive.vercel.app").replace(/\/+$/, "");

// 作品「ECLIPSE」のソースコードのURL
export const eclipseGithubUrl = "https://github.com/naonaonaomi/eclipse";

// 作品「ECLIPSE」のサムネイル
export const eclipseThumbnail = {
  src: "/screenshots/eclipse.jpg", // 毎日撮り直す画像
  fallback: "/works/eclipse.jpg",  // 撮れないときの画像
  width: 1600,
  height: 900,
} as const;
