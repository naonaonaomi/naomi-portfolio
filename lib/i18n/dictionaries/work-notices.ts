import type { Locale } from "../config";

export type WorkNotice = {
  text: string;
  mark?: string;   // text の中で太字にする言葉
  large?: boolean; // text を大きく出すか
  note?: string;   // 後ろに小さく添える補足
};

// 注意書きの見出し
export const workNoticesTitle: Record<Locale, string> = {
  ja: "作品についてのご注意",
  en: "Notes on This Work",
};

// 作品の公開内容と画像・権利に関する注意書き
export const workNotices: Record<Locale, WorkNotice[]> = {
  ja: [
    {
      text: "掲載画像は生成AIを使用して制作しています。",
      mark: "生成AI",
      large: true,
      note: "「CHARACTER」セクションのキャラクターイラストを除く",
    },
    {
      text: "実在する会社名・製品名・ロゴの権利は各権利者に帰属します。\n本サイトは各社の公式サイトではなく、各社による承認・協賛を受けていません。機種に関する記載は架空の設定です。",
    },
  ],
  en: [
    {
      text: "Images on the site were created using generative AI.",
      mark: "generative AI",
      large: true,
      note: "(Except for the character illustrations in the CHARACTER section)",
    },
    {
      text: "Rights to real company names, product names, and logos belong to their respective owners.\nThis is not an official website of any of these companies and is neither endorsed nor sponsored by them. References to gaming platforms are fictional.",
    },
  ],
};
