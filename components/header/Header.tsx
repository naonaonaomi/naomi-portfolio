import Image from "next/image";
import Link from "next/link";
import LanguageMenu from "@/components/header/LanguageMenu";
import { homePath, navigationItems, portfolioSite } from "@/lib/constants/site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// サイト共通のヘッダー
export default function PortfolioHeader({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "common">;
}) {
  const home = localePath(locale, homePath);

  return (
    <header className="fixed top-0 right-0 left-0 z-[50] border-b border-black/10 bg-white/80 backdrop-blur-[12px]">
      <div className="flex h-[14.36vw] min-h-[44px] items-center gap-[4.1vw] px-[var(--gutter)] desktop:h-[4.17vw] desktop:gap-[2.5vw]">
        {/* サイト名 */}
        <Link
          className="flex min-h-[44px] items-center gap-[2.05vw] desktop:gap-[.63vw]"
          href={home}
          aria-label={portfolioSite.title}
        >
          <Image
            src={portfolioSite.icons.app192}
            alt=""
            width={192}
            height={192}
            sizes="(min-width: 761px) 2vw, 8vw"
            className="h-[7.69vw] w-[7.69vw] flex-none rounded-full border border-black/10 desktop:h-[max(22px,2.08vw)] desktop:w-[max(22px,2.08vw)]"
          />
          <span className="font-bold text-[5.64vw] leading-[1] tracking-[-.02em] desktop:text-[max(16px,1.56vw)]">{portfolioSite.headerName}</span>
        </Link>

        {/* ナビゲーション */}
        <nav
          className="ml-auto flex items-center gap-[4.1vw] desktop:gap-[2.5vw]"
          aria-label={dict.common.mainNav}
        >
          {navigationItems.map((item) => (
            <Link
              key={item.id}
              className="flex min-h-[44px] items-center text-[2.82vw] tracking-[.14em] uppercase transition-colors duration-200 hover:text-gray motion-reduce:transition-none desktop:text-[max(10px,.73vw)]"
              href={`${home}#${item.id}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <LanguageMenu
          locale={locale}
          label={dict.common.language}
        />
      </div>
    </header>
  );
}
