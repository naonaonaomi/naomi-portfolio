// TOPページの文章
const messages = {
  // 作品の紹介と、その解説
  work: {
    title: "【制作物】架空ゲーム『{game}』発売後公式サイト", // {game} は作品名に置き換える
    description: "完全オリジナルIPのゲーム公式情報ハブ。",
    visit: "サイトを見る",
    // 制作情報の見出しと内容
    meta: {
      period: "制作期間",
      periodValue: "2026年7月〜12月（約220時間）",
      role: "担当",
      roleValue: "企画、情報設計、デザイン、コーディング",
      stack: "使用技術",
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
        "これまでの開発経験を活かし、作品の世界観や魅力を伝えながら、使いやすさも追求できるWebデザイナーを目指しています。",
      ],
    },
    // スキル。ツールや技術の名前は lib/constants/site.ts にある
    skills: {
      heading: "スキル",
      design: {
        name: "Design",
        items: ["画面設計", "UI改善", "レスポンシブデザイン", "コンポーネント設計"],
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
