// サイト共通のヘッダー。スクロールすると低くなる

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { homePath, portfolioSite } from "@/lib/constants/site";
import { localePath, type Locale } from "@/lib/i18n/config";

// ヘッダーを低くし始めるスクロール量（px）
const shrinkAfter = 8;

export default function PortfolioHeader({ locale }: {
  locale: Locale;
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
      className="group fixed top-0 right-0 left-0 z-[50] border-b border-black/10 bg-white"
      data-scrolled={scrolled}
    >
      <div
        className="flex h-[var(--header-height)] items-center px-[var(--gutter)]
          transition-[height] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:h-[var(--header-height-scrolled)]"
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
              desktop:h-[1.67vw] desktop:w-[1.67vw] desktop:group-data-[scrolled=true]:h-[1.35vw] desktop:group-data-[scrolled=true]:w-[1.35vw]"
          />
          <span
            className="text-[4.1vw] leading-[1] font-bold tracking-[-.02em]
              transition-[font-size] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:text-[3.59vw]
              desktop:text-[1.35vw] desktop:group-data-[scrolled=true]:text-[1.15vw]"
          >
            {portfolioSite.headerName}
          </span>
        </Link>
      </div>
    </header>
  );
}
