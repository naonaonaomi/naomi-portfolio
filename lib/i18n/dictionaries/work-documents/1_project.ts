import type { ProjectPart, WorkDocument } from "./types";

// 「プロジェクト概要」のタブ
const tab: WorkDocument<ProjectPart> = {
  name: "プロジェクト概要",
  topics: [
    {
      label: "制作物",
      parts: [
        { kind: "text", lines: ["架空ゲーム『ECLIPSE: GHOST AWAKENING』発売後公式サイト"] },
      ],
    },
    {
      label: "コンセプト、目的",
      parts: [
        {
          kind: "text",
          lines: [
            "発売後もプレイヤーが安心して利用できる「公式情報ハブ」を構築する。",
            "シリーズファンにはアップデートやイベントなどの最新情報を正確かつ分かりやすく届け、",
            "新規ユーザーには世界観やゲーム内容を魅力的に伝え、継続的なプレイと購入につなげる。",
          ],
        },
        {
          kind: "goals",
          lead: "ユーザーが30秒以内に",
          items: [
            "世界観が理解できる",
            "アクションゲームだと分かる",
            "最新NEWSを確認できる",
            "購入ページへ行ける",
          ],
        },
      ],
    },
    {
      label: "ターゲット",
      parts: [
        {
          kind: "personas",
          items: [
            {
              tag: "メインターゲット",
              name: "20〜40代のアクションゲームファン・シリーズ経験者",
              needs: [
                "最新アップデートを確認したい",
                "DLC情報を知りたい",
                "世界観やキャラクター設定を深掘りしたい",
              ],
            },
            {
              tag: "サブターゲット",
              name: "10〜20代の新規ユーザー",
              needs: [
                "実況動画やSNS、セールをきっかけに興味を持った",
                "「どんなゲームなのか」を短時間で理解したい",
                "購入判断につながる情報が欲しい",
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default tab;
