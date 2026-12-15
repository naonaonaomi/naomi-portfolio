import type { Locale } from "../config";

export type WorkNotice = {
  text: string;
  mark?: string; // text の中で太字にする言葉
};

// 作品の公開内容と画像・権利に関する注意書き
export const workNotices: Record<Locale, WorkNotice[]> = {
  ja: [
    {
      text: "掲載画像は生成AIを使用して制作しています。",
      mark: "生成AI",
    },
  ],
  en: [
    {
      text: "Images on the site were created using generative AI.",
      mark: "generative AI",
    },
  ],
};
