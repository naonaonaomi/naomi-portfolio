// サイト共通のヘッダー。スクロールすると低くなる

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import LanguageMenu from "@/components/header/LanguageMenu";
import { homePath, portfolioSite } from "@/lib/constants/site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// ヘッダーを低くし始めるスクロール量（px）
const shrinkAfter = 8;

export default function PortfolioHeader({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "common">;
}) {
  const home = localePath(locale, homePath);

  const [scrolled, setScrolled] = useState(false); // ページをスクロールしたか

  // スクロール量を見て、ヘッダーの高さを切り替える
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > shrinkAfter);

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className="group fixed top-0 right-0 left-0 z-[50] border-b border-black/10 bg-white/80 backdrop-blur-[12px]"
      data-scrolled={scrolled}
    >
      <div
        className="flex h-[var(--header-height)] items-center justify-between gap-[4.1vw] px-[var(--gutter)]
          transition-[height] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:h-[var(--header-height-scrolled)]
          desktop:gap-[2.5vw]"
      >
        {/* サイト名 */}
        <Link
          className="flex min-h-[44px] items-center gap-[1.54vw] desktop:gap-[.52vw]"
          href={home}
          aria-label={portfolioSite.title}
        >
          <Image
            src={portfolioSite.icons.app192}
            alt=""
            width={192}
            height={192}
            sizes="(min-width: 761px) 2vw, 8vw"
            className="h-[5.64vw] w-[5.64vw] flex-none rounded-full border border-black/10
              transition-[height,width] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:h-[4.62vw] group-data-[scrolled=true]:w-[4.62vw]
              desktop:h-[max(20px,1.67vw)] desktop:w-[max(20px,1.67vw)] desktop:group-data-[scrolled=true]:h-[max(18px,1.35vw)] desktop:group-data-[scrolled=true]:w-[max(18px,1.35vw)]"
          />
          <span
            className="text-[4.1vw] leading-[1] font-bold tracking-[-.02em]
              transition-[font-size] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:text-[3.59vw]
              desktop:text-[max(15px,1.25vw)] desktop:group-data-[scrolled=true]:text-[max(14px,1.04vw)]"
          >
            {portfolioSite.headerName}
          </span>
        </Link>

        <LanguageMenu
          locale={locale}
          label={dict.common.language}
        />
      </div>
    </header>
  );
}
