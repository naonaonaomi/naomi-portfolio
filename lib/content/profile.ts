// プロフィールの文章
const messages = {
  // 自己紹介。lines は1要素が1段落。\n はスマホの幅だけで改行する位置
  about: {
    heading: "プロフィール",
    lines: [
      "システム開発・運用保守を経て、\n Webフロントエンド開発に携わってきました。",
      "現在は、Webデザイナーを目指し、\n 自主制作に取り組んでいます。",
      "これまでの開発経験を活かし、作品の世界観を表現することに加え、情報の分かりやすさや操作性にも配慮したWebデザインを大切にしています。",
    ],
  },
  // スキル
  skills: {
    design: {
      name: "Design",
      items: ["情報設計", "画面設計", "UI改善", "レスポンシブデザイン"],
    },
    frontend: {
      name: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "コンポーネント設計"],
    },
    // ツールの表の見出しと、ツールごとの使用用途
    tools: {
      name: "Tools",
      tool: "ツール",
      usage: "使用用途",
      items: [
        { name: "CLIP STUDIO PAINT", usage: "UIパーツ制作" },
        { name: "Git",               usage: "バージョン管理" },
        { name: "ChatGPT",           usage: "デザイン案の検討・画像生成" },
        { name: "Claude Code",       usage: "実装" },
      ],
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
};

export default messages;
