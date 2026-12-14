import type { Locale } from "../config";

// 作品の公開内容と画像・権利に関する注意書き
export const workNotices: Record<Locale, string[]> = {
  ja: [
    "「CHARACTER」セクションのキャラクターイラストを除き、掲載画像はすべて生成AIを使用して制作しています。",
    "実在する会社名・製品名・ロゴの権利は各権利者に帰属します。本サイトは各社の公式サイトではなく、各社による承認・協賛を受けていません。機種に関する記載は架空の設定です。",
  ],
  en: [
    "Except for the character illustrations in the CHARACTER section, all images on the site were created using generative AI.",
    "Rights to real company names, product names, and logos belong to their respective owners. This is not an official website of any of these companies and is neither endorsed nor sponsored by them. References to gaming platforms are fictional.",
  ],
};
