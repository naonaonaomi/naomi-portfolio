// 404を伝える、1画面分の案内

"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Fragment, useEffect } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { homePath, portfolioSite } from "@/lib/constants/site";
import { defaultLocale, isLocale, localePath, type Locale } from "@/lib/i18n/config";
import en from "@/lib/i18n/dictionaries/status/en";
import ja, { type StatusMessages } from "@/lib/i18n/dictionaries/status/ja";
import ko from "@/lib/i18n/dictionaries/status/ko";
import zhHans from "@/lib/i18n/dictionaries/status/zh-Hans";
import zhHant from "@/lib/i18n/dictionaries/status/zh-Hant";

// 言語ごとの文章
const messages: Record<Locale, StatusMessages> = { en, ja, ko, "zh-Hans": zhHans, "zh-Hant": zhHant };

export default function NotFoundScreen({ showSiteName = false }: {
  showSiteName?: boolean; // サイト名を出すか。ヘッダーのないページで渡す
}) {
  // URLの言語に合わせる。対応していない言語なら既定の言語にする
  const { lang } = useParams<{ lang?: string }>();
  const locale = lang && isLocale(lang) ? lang : defaultLocale;
  const text = messages[locale];
  const { label, heading, body } = text.notFound;
  const home = localePath(locale, homePath);

  // 表示している間だけ、タブの名前の先頭に案内を付ける
  useEffect(() => {
    const original = document.title;
    document.title = `${label} | ${original}`;

    return () => {
      document.title = original;
    };
  }, [label]);

  return (
    <div className="relative flex min-h-[100svh] flex-col overflow-hidden px-[8.21vw] pt-[8.21vw] pb-[82.05vw] desktop:justify-center desktop:px-[6.25vw] desktop:py-[6.25vw]">
      {/* 背景の方眼 */}
      <div
        className="pointer-events-none absolute inset-0
          bg-[linear-gradient(var(--grid-line)_0_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_0_1px,transparent_1px)] bg-[length:var(--grid-cell)_var(--grid-cell)]
          [mask-image:linear-gradient(100deg,black,transparent_78%)]"
        aria-hidden="true"
      />

      {/* ベージュの面と大きな番号 */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[71.79vw] items-end justify-end bg-beige pr-[6.15vw] pb-[6.15vw] [clip-path:polygon(0_38%,100%_0,100%_100%,0_100%)]
          desktop:inset-y-0 desktop:right-0 desktop:left-auto desktop:h-auto desktop:w-[46.88vw] desktop:items-center desktop:justify-center desktop:pr-0 desktop:pb-0 desktop:pl-[7.29vw]
          desktop:[clip-path:polygon(30%_0,100%_0,100%_100%,0_100%)]"
        aria-hidden="true"
      >
        <p className="text-[38.46vw] leading-[.8] font-bold tracking-[-.05em] desktop:text-[18.75vw]">404</p>
      </div>

      {/* サイト名 */}
      {showSiteName && (
        <Link
          className="relative flex min-h-[44px] items-center gap-[3.08vw] self-start desktop:absolute desktop:top-[3.13vw] desktop:left-[6.25vw] desktop:gap-[.83vw]"
          href={home}
        >
          <Image
            src={portfolioSite.icons.app192}
            alt=""
            width={192}
            height={192}
            unoptimized
            className="h-[9.23vw] w-[9.23vw] flex-none desktop:h-[2.29vw] desktop:w-[2.29vw]"
          />
          <span className="text-[3.08vw] font-medium tracking-[.22em] uppercase desktop:text-[max(10px,.78vw)]">{portfolioSite.title}</span>
        </Link>
      )}

      {/* 案内の文章 */}
      <div className="relative mt-[20.51vw] desktop:mt-0 desktop:w-[44vw]">
        <p className="text-[3.08vw] font-medium tracking-[.22em] text-brown desktop:text-[max(10px,.78vw)]">ERROR 404 — NOT FOUND</p>
        <h1 className="mt-[5.13vw] text-[9.74vw] leading-[1.25] font-extrabold tracking-[-.02em] whitespace-pre-line desktop:mt-[1.56vw] desktop:text-[4.17vw]">{heading}</h1>
        <span
          className="mt-[7.18vw] block h-[1.54vw] w-[19.49vw] bg-brown desktop:mt-[2.08vw] desktop:h-[.31vw] desktop:w-[3.96vw]"
          aria-hidden="true"
        />
        <p className="mt-[7.18vw] text-[3.85vw] leading-[1.9] desktop:mt-[2.08vw] desktop:text-[max(13px,1.04vw)]">
          {body.map((sentence, index) => (
            <Fragment key={sentence}>
              {index > 0 && <br className="hidden desktop:block" />}
              {sentence}
            </Fragment>
          ))}
        </p>

        {/* トップへ戻るリンク */}
        <Link
          className="group mt-[9.23vw] inline-flex h-[14.36vw] min-h-[44px] items-center gap-[3.08vw] bg-black pr-[6.15vw] pl-[8.21vw] text-[3.85vw] font-bold tracking-[.08em] text-white
            transition-[background-color] duration-200 hover:bg-brown focus-visible:bg-brown motion-reduce:transition-none
            desktop:mt-[2.6vw] desktop:h-[3.33vw] desktop:gap-[.83vw] desktop:pr-[1.56vw] desktop:pl-[2.08vw] desktop:text-[max(11px,.94vw)]"
          href={home}
        >
          {text.toTop}
          <MdOutlineKeyboardArrowRight
            className="h-[5.64vw] w-[5.64vw] flex-none
              transition-[translate] duration-200 ease-out group-hover:translate-x-[1.03vw] group-focus-visible:translate-x-[1.03vw] motion-reduce:transition-none
              desktop:h-[1.46vw] desktop:w-[1.46vw] desktop:group-hover:translate-x-[.26vw] desktop:group-focus-visible:translate-x-[.26vw]"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
