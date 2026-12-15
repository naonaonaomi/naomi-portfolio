import type { SitePart, WorkDocument } from "./types";

// 「サイト概要」のタブ
const tab: WorkDocument<SitePart> = {
  name: "サイト概要",
  topics: [
    {
      label: "ページ構成",
      parts: [
        {
          kind: "pages",
          items: [
            { name: "TOPページ", sections: ["HERO", "NEWS", "SYSTEM", "MOVIE", "ABOUT", "CHARACTERS", "PRODUCTS"] },
            { name: "製品ページ" },
            { name: "404・エラー画面" },
          ],
        },
      ],
    },
    {
      label: "多言語対応",
      parts: [
        {
          kind: "stats",
          items: [
            { value: "13", unit: "言語" },
            { value: "16", unit: "地域設定" },
          ],
        },
        {
          kind: "list",
          items: [
            "言語のないURLは、ブラウザの言語に合わせたページへ振り分けます",
            "アラビア語は、文を右から左へ組みます",
          ],
        },
      ],
    },
    {
      label: "実装の工夫",
      parts: [
        {
          kind: "features",
          items: [
            {
              icon: "responsive",
              title: "レスポンシブ",
              points: [
                "スマホ基準で、761px以上はPC表示です",
                "文字や余白は画面幅に比例して変化します",
              ],
            },
            {
              icon: "speed",
              title: "表示速度",
              points: [
                "和文などのフォントは、ビルド前に使用文字だけのフォントを自動作成します",
                "画像は対応ブラウザにAVIF / WebPで配信します",
              ],
            },
            {
              icon: "accessibility",
              title: "アクセシビリティ",
              points: [
                "OSで「動きを減らす」を設定している場合は、アニメーションを止めます",
                "メニューやビューアーは、Escapeキーでも閉じます",
                "画像の代替テキストも、言語ごとに翻訳します",
              ],
            },
            {
              icon: "search",
              title: "検索・SNS対応",
              points: [
                "ページごとに、正規URLと各言語版のURLを検索エンジンへ伝えます",
                "SNSの共有カード（OGP）、サイトマップ、robots.txt、言語別のWebアプリマニフェストを用意",
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default tab;
