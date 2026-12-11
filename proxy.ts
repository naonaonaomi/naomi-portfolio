import { NextResponse, type NextRequest } from "next/server";
import { homePath } from "@/lib/constants/site";
import { defaultLocale, isLocale, locales } from "@/lib/i18n/config";

// 言語なしのURLでも受け付けるページ
const pagePaths: string[] = [homePath];

// どのページにも当てはまらないパス。サイト全体の404ページを出すために使う
const notFoundPath = "/404";

// 言語のない / へのアクセスを /ja などへ送る
// それ以外の言語のないURLと、対応していない言語のURLは、サイト全体の404ページにする
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment] = pathname.split("/");

  if (isLocale(firstSegment)) return;

  // 言語を除いたパス。TOPページは空文字になる
  const path = pathname === "/" ? "" : pathname;

  if (pagePaths.includes(path)) {
    request.nextUrl.pathname = `/${pickLocale(request.headers.get("accept-language"))}${path}`;

    return NextResponse.redirect(request.nextUrl);
  }

  request.nextUrl.pathname = notFoundPath;

  return NextResponse.rewrite(request.nextUrl, { status: 404 });
}

// 言語と文字の種類（en-Latn、zh-Hant）を取り出す。読み取れない言語は null を返す
function languageAndScript(tag: string) {
  try {
    const { language, script } = new Intl.Locale(tag).maximize();

    return `${language}-${script}`;
  } catch {
    return null;
  }
}

// Accept-Language から対応ロケールを選ぶ。zh-TW は繁体字、zh-CN は簡体字になる
function pickLocale(acceptLanguage: string | null) {
  if (!acceptLanguage) return defaultLocale;

  const requested = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params
        .map((param) => param.trim())
        .find((param) => param.startsWith("q="));
      return { tag: tag.trim(), q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((entry) => entry.tag && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q);

  for (const { tag } of requested) {
    const wanted = languageAndScript(tag);
    const match = wanted && locales.find((locale) => languageAndScript(locale) === wanted);
    if (match) return match;
  }

  return defaultLocale;
}

export const config = {
  // 画像などのファイルと Next.js の内部のパスは対象外
  matcher: ["/((?!_next/|.*\\.).*)"],
};
