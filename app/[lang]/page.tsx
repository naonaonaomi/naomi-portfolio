// 作品とプロフィールを表示するトップページ

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Profile from "@/components/profile/Profile";
import Works from "@/components/work/Works";
import { homePath, portfolioSite } from "@/lib/constants/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/utils/metadata";

// トップページの検索結果とSNS共有用の情報
export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return pageMetadata({ locale: lang, path: homePath, dict });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const { home } = await getDictionary(lang);

  return (
    <>
      <h1 className="sr-only">{portfolioSite.title}</h1>

      <Works
        locale={lang}
        dict={{ home }}
      />
      <Profile dict={{ home }} />
    </>
  );
}
