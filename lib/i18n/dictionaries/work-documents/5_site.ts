import type { WorkDocument } from "./types";

// 「サイト概要」のタブ
const tab: WorkDocument = {
  name: "サイト概要",
  topics: [
    {
      label: "ページ構成",
      parts: [
        {
          kind: "list",
          items: [
            "TOPページ（HERO / NEWS / SYSTEM / MOVIE / ABOUT / CHARACTERS / PRODUCTS）",
            "製品ページ",
            "404・エラー画面",
          ],
        },
      ],
    },
    {
      label: "多言語対応",
      parts: [
        { kind: "text", lines: ["13言語、16の地域設定に対応。"] },
        {
          kind: "list",
          items: [
            "言語のないURLは、ブラウザの言語に合わせた言語のページへ自動で振り分ける",
            "アラビア語は、文を右から左へ組む",
          ],
        },
      ],
    },
    {
      label: "レスポンシブ",
      parts: [
        {
          kind: "list",
          items: [
            "スマホ基準で、761px以上はPC表示",
            "文字や余白は画面幅に比例させる",
          ],
        },
      ],
    },
    {
      label: "表示速度",
      parts: [
        {
          kind: "list",
          items: [
            "和文などのフォントは、ビルド前に使用文字だけのフォントを自動作成",
            "画像は対応ブラウザにAVIF / WebPで配信",
          ],
        },
      ],
    },
    {
      label: "アクセシビリティ",
      parts: [
        {
          kind: "list",
          items: [
            "OSで「動きを減らす」を設定している場合は、アニメーションを止める",
            "メニューやビューアーは、Escapeキーでも閉じられる",
            "画像の代替テキストも、言語ごとに翻訳している",
          ],
        },
      ],
    },
    {
      label: "検索・SNS対応",
      parts: [
        {
          kind: "list",
          items: [
            "ページごとに、正規URLと各言語版のURLを検索エンジンへ伝える",
            "SNSの共有カード（OGP）、サイトマップ、robots.txt、言語別のWebアプリマニフェストを用意",
          ],
        },
      ],
    },
  ],
};

export default tab;
