import type { ProcessDocument } from "./types";

// 「制作プロセス」のタブ
const tab: ProcessDocument = {
  name: "制作プロセス",
  steps: [
    {
      label: "01",
      title: "企画・リサーチ",
      details: [
        {
          card: { icon: "brief", name: "企画・要件整理" },
          lines: ["架空ゲームの世界観や設定、ターゲット、サイトの目的、コンテンツ構成、多言語対応の要件を整理しました。"],
        },
        {
          card: { icon: "research", name: "デザインリサーチ" },
          lines: ["複数のゲーム会社の公式サイトやPinterestを参考に、レイアウト、配色、タイポグラフィ、UIパーツ、装飾などを調査し、デザインの方向性を検討しました。"],
        },
      ],
    },
    {
      label: "02",
      title: "デザインの検討・素材制作",
      details: [
        {
          card: { icon: "idea", name: "デザイン案の作成" },
          lines: ["各セクションごとにChatGPTで複数のデザイン案を生成し、参考になる要素を取り入れ、レイアウトや装飾を検討しました。"],
        },
        {
          card: { icon: "draft", name: "UIパーツの制作" },
          lines: ["一部のUIパーツはCLIP STUDIO PAINTで作成・加工し、ChatGPTを用いてコード化しました。"],
        },
      ],
    },
    {
      label: "03",
      title: "デザイン・実装",
      details: [
        {
          card: { icon: "adjust", name: "ブラウザ上でのデザイン調整" },
          lines: [
            "デザインカンプは作成せず、実装と並行してデザインを検討しました。",
            "文字サイズ、余白、配色、装飾などの細部を段階的に調整しました。",
            "",
            "コーディングはほぼすべて生成AIを使用しています。",
          ],
        },
      ],
    },
    {
      label: "04",
      title: "検証・ブラッシュアップ",
      details: [
        {
          badges: [
            "レスポンシブ対応の確認・調整",
            "多言語対応に伴うレイアウトの調整",
            "パフォーマンスの改善",
            "アクセシビリティへの配慮",
            "SEO・メタデータの整備",
          ],
        },
      ],
    },
  ],
};

export default tab;
