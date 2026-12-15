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
          card: { icon: "brief", name: "ブリーフ作成" },
          lines: ["ゲーム設定・ターゲット・サイトの目的・コンテンツ構成・多言語要件"],
        },
        {
          card: { icon: "research", name: "デザインリサーチ" },
          lines: ["Pinterestでグラフィックを収集、配色とデザインの方向性を決定しました"],
        },
      ],
    },
    {
      label: "02",
      title: "デザイン・実装",
      details: [
        {
          card: { icon: "idea", name: "参考資料の収集" },
          lines: ["ChatGPTでデザイン案・UIパーツを生成します"],
        },
        {
          card: { icon: "draft", name: "UIパーツの作成" },
          lines: ["CLIP STUDIO PAINTで加工し、ChatGPTで画像からUIパーツのソースコードを生成します"],
        },
        {
          card: { icon: "code", name: "コーディング" },
          lines: ["実装しながらデザインを考え、調整しました"],
        },
      ],
    },
    {
      label: "03",
      title: "検証・ブラッシュアップ",
      details: [
        { badges: ["パフォーマンス改善", "SEO改善", "メタデータの整備", "フォントのビルド時自動生成", "エラー画面の制作", "11言語の翻訳"] },
      ],
    },
  ],
};

export default tab;
