// 公開先のURL。末尾の / は付けない
// NEXT_PUBLIC_SITE_URL がなければ Vercel の本番ドメイン、それもなければ開発用のURLを使う
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3001")
).replace(/\/+$/, "");

// 作品「ECLIPSE」のサイトのURL。末尾の / は付けない
// NEXT_PUBLIC_ECLIPSE_URL がなければ開発用のURLを使う
export const eclipseUrl = (process.env.NEXT_PUBLIC_ECLIPSE_URL || "http://localhost:3000").replace(/\/+$/, "");

// サイト共通の定数
export const portfolioSite = {
  title: "Naomi Portfolio",
  author: "Naomi",
  description: "Naomi のポートフォリオサイト。架空ゲーム『ECLIPSE GHOST AWAKENING』公式サイトをはじめ、ゲームのWebサイト制作の作品と、その設計・実装の解説を掲載しています。",
  locale: "ja_JP",       // OGP の言語
  themeColor: "#F5F5F5", // ブラウザの枠の色。globals.css の white と同じ値
  ogImage: { url: "/og.jpg", width: 1200, height: 630, alt: "Naomi Portfolio — Game Web Design & Development" },
  // ファビコンとホーム画面用のアイコン
  icons: {
    ico: "/favicon.ico",
    svg: "/icons/icon.svg",
    apple: "/icons/apple-icon.png",
    app192: "/icons/icon-192.png",
    app512: "/icons/icon-512.png",
    maskable: "/icons/icon-maskable-512.png",
  },
} as const;
