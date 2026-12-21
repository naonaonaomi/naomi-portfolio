// 注意書きの1件
type WorkNotice = {
  text: string;
  mark?: string; // text の中で太字にする言葉
};

// 作品の公開内容と画像・権利に関する注意書き
const notices: WorkNotice[] = [
  {
    text: "掲載画像は生成AIを使用して制作しています。",
    mark: "生成AI",
  },
];

// 作品の紹介の文章
const messages = {
  title: "【制作物】架空ゲーム『ECLIPSE: GHOST AWAKENING』発売後公式サイト",
  description: "完全オリジナルIPのゲーム公式情報ハブ。",
  visit: "作品サイトを見る",
  site: "作品サイト",
  source: "ソースコード",
  // 制作情報の見出しと内容
  meta: {
    period: "制作期間",
    periodValue: "2026年7月〜12月（約230時間）",
    role: "担当範囲",
    roleValue: "企画、情報設計、UIデザイン、フロントエンド実装",
    environment: "制作環境",
    environmentValue: "画像加工にCLIP STUDIO PAINTを使用。実装にはNext.js、React、Tailwind CSSを使用しました。",
  },
  overview: "概要",
  documents: "ドキュメント",
  notices,
};

export default messages;
