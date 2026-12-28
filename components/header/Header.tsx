// サイト共通のヘッダー。スマホではスクロールすると低くなる。PCでは、本文の左外に下がる小さなタブになる

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { homePath, portfolioSite } from "@/lib/site";
import common from "@/lib/content/common";

// ヘッダーを低くし始めるスクロール量（px）
const shrinkAfter = 8;

export default function PortfolioHeader() {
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
      className="group fixed top-0 right-0 left-0 z-[50] bg-gray-1 px-[var(--gutter-bar)] desktop:right-auto desktop:left-[2.92vw] desktop:bg-transparent desktop:px-0"
      data-scrolled={scrolled}
    >
      <div
        className="flex h-[var(--header-height)] items-center rounded-b-[5.13vw] border-b border-black/10 bg-white px-[2.56vw]
          transition-[height] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:h-[var(--header-height-scrolled)]
          desktop:rounded-b-[1.67vw] desktop:border-x desktop:px-[1.46vw]"
      >
        {/* サイト名 */}
        <Link
          className="flex min-h-[44px] items-center gap-[1.54vw] desktop:gap-[.52vw]"
          href={homePath}
          aria-label={common.title}
        >
          <Image
            src={portfolioSite.icons.app192}
            alt=""
            width={192}
            height={192}
            sizes="(min-width: 761px) 2vw, 8vw"
            className="h-[5.64vw] w-[5.64vw] flex-none rounded-full border border-black/10
              transition-[height,width] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:h-[4.62vw] group-data-[scrolled=true]:w-[4.62vw]
              desktop:h-[1.67vw] desktop:w-[1.67vw] desktop:group-data-[scrolled=true]:h-[1.67vw] desktop:group-data-[scrolled=true]:w-[1.67vw]"
          />
          <span
            className="text-[3.59vw] leading-[1] font-bold tracking-[-.02em]
              transition-[font-size] duration-300 ease-[var(--ease)] motion-reduce:transition-none group-data-[scrolled=true]:text-[3.08vw]
              desktop:text-[1.04vw] desktop:group-data-[scrolled=true]:text-[1.04vw]"
          >
            {common.headerName}
          </span>
        </Link>
      </div>
    </header>
  );
}
