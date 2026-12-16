import type { WorkDocument } from "./types";

// 「デザインの工夫」のタブ
const tab: WorkDocument = {
  name: "デザインの工夫",
  topics: [
    {
      label: "訪問目的に合わせた設計",
      parts: [
        {
          kind: "text",
          lines: [
            "発売後の公式サイトとして、既存プレイヤーの再訪を想定し、最新アップデートやDLC情報をファーストビューに集約しました。",
            "新規ユーザーにはゲーム紹介へのショートカットや購入導線を設けました。",
          ],
        },
      ],
    },
    {
      label: "情報のグループ化",
      parts: [
        {
          kind: "text",
          lines: [
            "関連する情報ができる限り一画面に収まるよう、要素の大きさや余白を調整しました。",
            "各セクションの境界と情報のまとまりを明確にしました。",
          ],
        },
      ],
    },
    {
      label: "世界観を意識したUI",
      parts: [
        {
          kind: "text",
          lines: [
            "データベースを操作するような体験を意識しました。",
          ],
        },
      ],
    },
  ],
};

export default tab;
