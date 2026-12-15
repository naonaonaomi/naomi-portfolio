import type { WorkDocument } from "./types";

// 「ゲーム概要」のタブ
const tab: WorkDocument = {
  name: "ゲーム概要",
  topics: [
    {
      label: "ジャンル",
      parts: [
        {
          kind: "text",
          lines: [
            "SFアクションアドベンチャー",
            "圧倒的なスピード感のアクションと、重厚なストーリーが融合したシングルプレイアクションアドベンチャー",
          ],
        },
      ],
    },
    {
      label: "プラットフォーム",
      parts: [
        { kind: "text", lines: ["Nintendo Switch 2 / PS5 / Xbox Series X|S / Steam"] },
      ],
    },
    {
      label: "世界観",
      parts: [
        { kind: "text", lines: ["テーマ：「存在を証明するものは何か」"] },
        {
          kind: "text",
          lines: [
            "人体の機械化が進み、人間とアンドロイドが共存する近未来。都市はAIに管理され、アンドロイドは法的には「道具」として扱われている。",
          ],
        },
        {
          kind: "text",
          lines: [
            "ある日、人類の記憶と感情のデータから、人格を持つデジタル生命体「Ghost」が生まれる。肉体を持たないGhostはアンドロイドに宿るが、人類はこれを「Ghost汚染」と恐れ、隔離・回収を進める。",
          ],
        },
        {
          kind: "text",
          lines: [
            "プレイヤーはC.S.B.特殊犯罪捜査部の捜査官として、Ghostが関わる事件を追う。戦いを重ねるほど、人間とアンドロイド、Ghostの境界は曖昧になっていく。",
          ],
        },
      ],
    },
  ],
};

export default tab;
