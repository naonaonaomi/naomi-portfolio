// TOPページの文章
const messages = {
  worksLead: "制作した作品です。",
  // 作品カードと、その解説
  work: {
    label: "作品",
    title: "架空ゲーム公式サイト",
    description: "完全オリジナルIPのゲーム公式情報ハブ。",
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
