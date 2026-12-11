// 対応している言語の設定
// 言語を増やす手順
// 1. 下の localeMeta に1行足す
// 2. lib/i18n/dictionaries の common、home、status に、その言語のファイルを足す
// 3. lib/i18n/dictionaries.ts と components/NotFoundScreen.tsx の一覧に、その言語を足す

export type LocaleMeta = {
  label: string;   // 言語メニューに出す名前
  short: string;   // ヘッダーのボタンに出す短い名前
  eclipse: string; // 作品「ECLIPSE」のサイトで開く言語
};

// 対応ロケールを言語メニューの表示順に定義する
export const localeMeta = {
  en:        { label: "English",  short: "EN",      eclipse: "en-US" },
  ja:        { label: "日本語",    short: "JA",      eclipse: "ja" },
  ko:        { label: "한국어",    short: "KO",      eclipse: "ko" },
  "zh-Hans": { label: "简体中文",  short: "ZH-HANS", eclipse: "zh-Hans" },
  "zh-Hant": { label: "繁體中文",  short: "ZH-HANT", eclipse: "zh-Hant" },
} as const satisfies Record<string, LocaleMeta>;

// 対応ロケールの型
export type Locale = keyof typeof localeMeta;

// 詳細設定からロケール一覧を生成する
export const locales = Object.keys(localeMeta) as Locale[];

// 対応するブラウザ言語がない場合に使うロケール
export const defaultLocale: Locale = "ja";

// 文字列が対応ロケールか判定する
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// 内部パスにロケールを付ける
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}
