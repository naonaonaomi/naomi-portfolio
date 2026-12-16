// TOPページの文章
const messages = {
  // 作品の紹介と、その解説
  work: {
    title: "【制作物】架空ゲーム『{game}』発売後公式サイト", // {game} は作品名に置き換える
    description: "完全オリジナルIPのゲーム公式情報ハブ。",
    visit: "作品サイトを見る",
    site: "作品サイト",
    source: "ソースコード",
    // 制作情報の見出しと内容
    meta: {
      period: "制作期間",
      periodValue: "2026年7月〜12月（約220時間）",
      role: "担当範囲",
      roleValue: "企画、情報設計、UIデザイン、フロントエンド実装",
      environment: "制作環境",
      environmentValue: "画像加工に{tool}を使用。実装には{stack}を使用しました。", // {tool} は画像加工のツール、{stack} は使用技術に置き換える
    },
    overview: "概要",
    documents: "ドキュメント",
  },
  // プロフィールの項目
  profile: {
    // 自己紹介。lines は1要素が1段落
    about: {
      heading: "プロフィール",
      lines: [
        "システム開発・運用保守を経て、Webフロントエンド開発に携わってきました。",
        "現在は、Webデザイナーを目指し、自主制作に取り組んでいます。",
        "これまでの開発経験を活かし、作品の世界観を表現することに加え、情報の分かりやすさや操作性にも配慮したWebデザインを大切にしています。",
      ],
    },
    // スキル。ツールや技術の名前は lib/constants/site.ts にある
    skills: {
      design: {
        name: "Design",
        items: ["情報設計", "画面設計", "UI改善", "レスポンシブデザイン"],
      },
      frontend: ["コンポーネント設計"], // 技術名の後ろに並べる項目
      // ツールの表の見出しと、ツールごとの使用用途
      tools: {
        tool: "ツール",
        usage: "使用用途",
        usages: {
          clipStudio: "UIパーツ制作",
          git: "バージョン管理",
          chatGpt: "デザイン案の検討・画像生成",
          claudeCode: "実装",
        },
      },
    },
    // 経歴。古い順に並べる
    career: {
      heading: "経歴",
      items: [
        { period: "2020.04 – 2024.01", role: "システム開発・運用保守" },
        { period: "2024.02 – 2025.07", role: "Webシステム開発" },
        { period: "2025.08 – 2026.10", role: "Webフロントエンド開発" },
      ],
    },
  },
};

export type HomeMessages = typeof messages;

export default messages;
