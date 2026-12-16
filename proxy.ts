import { NextResponse, type NextRequest } from "next/server";
import { homePath } from "@/lib/constants/site";
import { defaultLocale, isLocale } from "@/lib/i18n/config";

// 言語なしのURLでも受け付けるページ
const pagePaths: string[] = [homePath];

// どのページにも当てはまらないパス。サイト全体の404ページを出すために使う
const notFoundPath = "/404";

// 言語のない / へのアクセスを /ja へ送る
// それ以外の言語のないURLと、対応していない言語のURLは、サイト全体の404ページにする
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment] = pathname.split("/");

  if (isLocale(firstSegment)) return;

  // 言語を除いたパス。TOPページは空文字になる
  const path = pathname === "/" ? "" : pathname;

  if (pagePaths.includes(path)) {
    request.nextUrl.pathname = `/${defaultLocale}${path}`;

    return NextResponse.redirect(request.nextUrl);
  }

  request.nextUrl.pathname = notFoundPath;

  return NextResponse.rewrite(request.nextUrl, { status: 404 });
}

export const config = {
  // 画像などのファイルと Next.js の内部のパスは対象外
  matcher: ["/((?!_next/|.*\\.).*)"],
};
