// TOPページの文章
const messages = {
  // 作品の紹介と、その解説
  work: {
    label: "作品",
    title: "架空ゲーム公式サイト",
    description: "完全オリジナルIPのゲーム公式情報ハブ。",
    visit: "サイトを見る",
    // 制作情報の見出しと内容
    meta: {
      period: "制作期間",
      periodValue: "2026年7月〜12月（約200時間）",
      role: "担当",
      roleValue: "企画、情報設計、デザイン、コーディング",
      tools: "使用ツール",
      stack: "使用技術",
    },
    notes: [
      { term: "概要", body: "ここに解説を書きます。" },
      { term: "ドキュメント", body: "ここに解説を書きます。" },
    ],
  },
  // プロフィールの項目
  profile: [
    { heading: "プロフィール", body: "ここに自己紹介を書きます。" },
    { heading: "スキル", body: "ここにスキルを書きます。" },
    { heading: "経歴", body: "ここに経歴を書きます。" },
  ],
};

export type HomeMessages = typeof messages;

export default messages;
