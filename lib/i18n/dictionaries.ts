// 指定された言語の辞書を読み込んで返す

import "server-only";

import type { Locale } from "./config";

import type { CommonMessages } from "./dictionaries/common/ja";
import type { HomeMessages } from "./dictionaries/home/ja";
import type { StatusMessages } from "./dictionaries/status/ja";

export type Dictionary = {
  common: CommonMessages;
  home: HomeMessages;
  status: StatusMessages;
};

// 言語ごとの翻訳ファイルの読み込み
const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: async () => {
    const [common, home, status] = await Promise.all([
      import("./dictionaries/common/en").then((m) => m.default),
      import("./dictionaries/home/en").then((m) => m.default),
      import("./dictionaries/status/en").then((m) => m.default),
    ]);
    return { common, home, status };
  },
  ja: async () => {
    const [common, home, status] = await Promise.all([
      import("./dictionaries/common/ja").then((m) => m.default),
      import("./dictionaries/home/ja").then((m) => m.default),
      import("./dictionaries/status/ja").then((m) => m.default),
    ]);
    return { common, home, status };
  },
  ko: async () => {
    const [common, home, status] = await Promise.all([
      import("./dictionaries/common/ko").then((m) => m.default),
      import("./dictionaries/home/ko").then((m) => m.default),
      import("./dictionaries/status/ko").then((m) => m.default),
    ]);
    return { common, home, status };
  },
  "zh-Hans": async () => {
    const [common, home, status] = await Promise.all([
      import("./dictionaries/common/zh-Hans").then((m) => m.default),
      import("./dictionaries/home/zh-Hans").then((m) => m.default),
      import("./dictionaries/status/zh-Hans").then((m) => m.default),
    ]);
    return { common, home, status };
  },
  "zh-Hant": async () => {
    const [common, home, status] = await Promise.all([
      import("./dictionaries/common/zh-Hant").then((m) => m.default),
      import("./dictionaries/home/zh-Hant").then((m) => m.default),
      import("./dictionaries/status/zh-Hant").then((m) => m.default),
    ]);
    return { common, home, status };
  },
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}
