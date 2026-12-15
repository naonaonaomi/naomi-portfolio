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
  profile: [
    { heading: "プロフィール", body: "ここに自己紹介を書きます。" },
    { heading: "スキル", body: "ここにスキルを書きます。" },
    { heading: "経歴", body: "ここに経歴を書きます。" },
  ],
};

export type HomeMessages = typeof messages;

export default messages;
