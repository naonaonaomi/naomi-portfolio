import Link from "next/link";
import LanguageMenu from "@/components/LanguageMenu";
import { homePath } from "@/lib/constants/site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// サイト共通のヘッダー
export default function PortfolioHeader({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "common">;
}) {
  return (
    <header className="border-b border-black/20">
      <div className="mx-auto flex max-w-5xl items-center px-6 py-4">
        <Link href={localePath(locale, homePath)} className="font-semibold tracking-tight">
          Naomi / Portfolio
        </Link>
        <LanguageMenu
          locale={locale}
          label={dict.common.language}
        />
      </div>
    </header>
  );
}
