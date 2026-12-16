// 対応している言語の設定
// 言語を増やす手順
// 1. 下の localeMeta に1行足す
// 2. lib/i18n/dictionaries の common、home、status に、その言語のファイルを足す
// 3. lib/i18n/dictionaries.ts と components/status/NotFoundScreen.tsx の一覧に、その言語を足す

export type LocaleMeta = {
  eclipse: string; // 作品「ECLIPSE」のサイトで開く言語
};

// 対応ロケールの定義
export const localeMeta = {
  ja: { eclipse: "ja" },
} as const satisfies Record<string, LocaleMeta>;

// 対応ロケールの型
export type Locale = keyof typeof localeMeta;

// 詳細設定からロケール一覧を生成する
export const locales = Object.keys(localeMeta) as Locale[];

// 言語のないURLを送る先のロケール
export const defaultLocale: Locale = "ja";

// 文字列が対応ロケールか判定する
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// 内部パスにロケールを付ける
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}
