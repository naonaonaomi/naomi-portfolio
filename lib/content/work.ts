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
  title: "【制作物】架空ゲーム『{game}』発売後公式サイト", // {game} は作品名に置き換える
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
    environmentValue: "画像加工に{tool}を使用。実装には{stack}を使用しました。", // {tool} は画像加工のツール、{stack} は使用技術に置き換える
  },
  overview: "概要",
  documents: "ドキュメント",
  notices,
};

export default messages;
