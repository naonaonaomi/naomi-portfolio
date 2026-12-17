// 公開先のURL。末尾の / は付けない
// NEXT_PUBLIC_SITE_URL がなければ Vercel の本番ドメイン、それもなければ開発用のURLを使う
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");

// 作品「ECLIPSE」のサイトのURL。末尾の / は付けない
// NEXT_PUBLIC_ECLIPSE_URL で差し替えられる
export const eclipseUrl = (process.env.NEXT_PUBLIC_ECLIPSE_URL || "https://eclipse-three-olive.vercel.app").replace(/\/+$/, "");

// 作品「ECLIPSE」の日本語版TOPページのURL
export const eclipseTopUrl = `${eclipseUrl}/ja`;

// サイト共通の定数
export const portfolioSite = {
  title: "松尾 直実 ポートフォリオ",
  author: "松尾 直実",
  headerName: "松尾 直実 ポートフォリオ",
  lang: "ja",        // ページの言語
  ogLocale: "ja_JP", // SNSの共有カードに伝える言語と地域
  themeColor: "#F1F1F1",
  ogImage: { url: "/og.jpg", width: 1200, height: 630 },
  // ファビコンとホーム画面用のアイコン
  icons: {
    ico: "/favicon.ico",
    apple: "/icons/apple-icon.png",
    app192: "/icons/icon-192.png",
    app512: "/icons/icon-512.png",
    maskable: "/icons/icon-maskable-512.png",
  },
} as const;

// プロフィールのスキルのうち、ツールや技術の名前。tools の id は lib/content/profile.ts の使用用途と対応する
export const profileSkills = {
  frontend: { name: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"] },
  tools: {
    name: "Tools",
    items: [
      { id: "clipStudio", name: "CLIP STUDIO PAINT" },
      { id: "git",        name: "Git" },
      { id: "chatGpt",    name: "ChatGPT" },
      { id: "claudeCode", name: "Claude Code" },
    ],
  },
} as const;

// TOPページのパス
export const homePath = "/";

// 作品「ECLIPSE」のサムネイル。TOPページのスクリーンショット
export const eclipseThumbnail = {
  src: "/screenshots/eclipse.jpg", // 1日ごとに撮り直す画像
  fallback: "/works/eclipse.jpg",  // 撮れなかったときに出す、保存済みの画像
  width: 1600,
  height: 900,
} as const;

// 作品「ECLIPSE」の名前や使用技術
export const eclipseWork = {
  name: "ECLIPSE",
  githubUrl: "https://github.com/naonaonaomi/eclipse",
  subtitle: "Ghost Awakening",
  imageTool: "CLIP STUDIO PAINT",
  stack: ["Next.js", "React", "Tailwind CSS"],
} as const;
