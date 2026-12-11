// TOPページの文章
const messages = {
  tagline: "ゲームのWebサイトを、設計から実装まで。",
  // 作品の紹介と、その解説
  work: {
    title: "架空ゲーム公式サイト",
    description: "完全オリジナルIPのゲーム公式情報ハブ。",
    visit: "サイトを見る",
    // 制作情報の見出しと内容
    meta: {
      year: "制作年",
      role: "担当",
      roleValue: "設計・実装",
      stack: "使用技術",
    },
    notes: [
      { term: "コンセプト", body: "ここに解説を書きます。" },
      { term: "設計", body: "ここに解説を書きます。" },
      { term: "実装", body: "ここに解説を書きます。" },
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
