import type { GamePart, WorkDocument } from "./types";

// 「ゲーム概要」のタブ
const tab: WorkDocument<GamePart> = {
  name: "ゲーム概要",
  topics: [
    {
      label: "ジャンル",
      parts: [
        { kind: "text", lines: ["SFアクションアドベンチャー"] },
      ],
    },
    {
      label: "プラットフォーム",
      parts: [
        { kind: "keywords", items: ["Nintendo Switch 2", "PS5", "Xbox Series X|S", "Steam"] },
      ],
    },
    {
      label: "世界観",
      parts: [
        { kind: "text", lines: ["テーマ：「存在を証明するものは何か」"] },
        {
          kind: "text",
          lines: [
            "人間とアンドロイドが共存する近未来。アンドロイドは、法的には「道具」とされている。",
          ],
        },
        {
          kind: "text",
          lines: [
            "人類の記憶と感情から、人格を持つデジタル生命体「Ghost」が誕生。アンドロイドに宿るGhostを、人類は「Ghost汚染」と恐れ、回収を進める。",
          ],
        },
        {
          kind: "text",
          lines: [
            "プレイヤーは捜査官として、Ghostが関わる事件を追う。戦いの中で、人間・アンドロイド・Ghostの境界は曖昧になっていく。",
          ],
        },
      ],
    },
  ],
};

export default tab;
