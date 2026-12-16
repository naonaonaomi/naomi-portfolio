// 404を伝える案内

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

// 言語ごとの文章
const messages: Record<Locale, StatusMessages> = { en, ja };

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
    <div className="relative px-[var(--gutter)] pt-[19.49vw] pb-[16.41vw] desktop:pt-[7.5vw] desktop:pb-[6.25vw]">
      {/* サイト名 */}
      {showSiteName && (
        <Link
          className="absolute top-0 left-[var(--gutter)] flex h-[var(--header-height)] items-center gap-[1.54vw] desktop:gap-[.52vw]"
          href={home}
        >
          <Image
            src={portfolioSite.icons.app192}
            alt=""
            width={192}
            height={192}
            unoptimized
            className="h-[5.64vw] w-[5.64vw] flex-none rounded-full border border-black/10 desktop:h-[max(20px,1.67vw)] desktop:w-[max(20px,1.67vw)]"
          />
          <span className="text-[2.82vw] tracking-[.14em] uppercase desktop:text-[max(12px,.83vw)]">{portfolioSite.title}</span>
        </Link>
      )}

      {/* 案内の文章 */}
      <p className="text-[3.59vw] leading-[1.6] font-semibold tracking-[.14em] text-cyan uppercase desktop:text-[max(15px,1.04vw)]">404 Not Found</p>
      <h1 className="mt-[4.1vw] text-[6.15vw] leading-[1.4] font-semibold whitespace-pre-line desktop:mt-[1.25vw] desktop:text-[max(24px,2.08vw)]">{heading}</h1>
      <p className="mt-[4.1vw] text-[3.85vw] leading-[1.9] desktop:mt-[1.25vw] desktop:text-[max(16px,1.15vw)]">
        {body.map((sentence, index) => (
          <Fragment key={sentence}>
            {index > 0 && <br className="hidden desktop:block" />}
            {sentence}
          </Fragment>
        ))}
      </p>

      {/* トップへ戻るリンク */}
      <Link
        className="group mt-[6.15vw] inline-flex min-h-[44px] items-center gap-[2.05vw] bg-cyan pr-[4.1vw] pl-[5.13vw] text-[3.59vw] font-semibold tracking-[.08em] text-black
          transition-colors duration-200 hover:bg-black hover:text-white focus-visible:bg-black focus-visible:text-white motion-reduce:transition-none
          desktop:mt-[1.67vw] desktop:gap-[.42vw] desktop:pr-[.83vw] desktop:pl-[1.25vw] desktop:text-[max(14px,.94vw)]"
        href={home}
      >
        {text.toTop}
        <MdOutlineKeyboardArrowRight
          className="h-[5.13vw] w-[5.13vw] flex-none
            transition-[translate] duration-200 ease-out group-hover:translate-x-[1.03vw] group-focus-visible:translate-x-[1.03vw] motion-reduce:transition-none
            desktop:h-[1.25vw] desktop:w-[1.25vw] desktop:group-hover:translate-x-[.26vw] desktop:group-focus-visible:translate-x-[.26vw]"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
