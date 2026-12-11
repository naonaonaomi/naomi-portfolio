import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Profile from "@/components/home/Profile";
import Works from "@/components/home/Works";
import { homePath } from "@/lib/constants/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/utils/metadata";

export async function generateMetadata(props: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return pageMetadata({ locale: lang, path: homePath, dict });
}

// TOPページ。作品とプロフィールを載せる
export default async function Home(props: PageProps<"/[lang]">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <>
      <Works
        locale={lang}
        dict={{ home: dict.home }}
      />
      <Profile dict={{ home: dict.home }} />
    </>
  );
}
