import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkThumbnail from "@/components/WorkThumbnail";
import { eclipseThumbnail, eclipseUrl, homePath } from "@/lib/constants/site";
import { isLocale, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/utils/metadata";

export async function generateMetadata(props: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return pageMetadata({ locale: lang, path: homePath, dict });
}

// TOP：架空ゲーム公式サイトのサムネと解説を表示
export default async function Home(props: PageProps<"/[lang]">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const { home } = await getDictionary(lang);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Works</h1>
      <p className="mt-2 text-black">
        {home.worksLead}
      </p>

      <div className="mt-10 flex flex-col gap-6">
        <WorkThumbnail
          href={`${eclipseUrl}/${localeMeta[lang].eclipse}`}
          image={eclipseThumbnail}
          label={home.work.label}
          title={home.work.title}
          description={home.work.description}
        />
      </div>

      {/* 作品解説 */}
      <div className="mt-8">
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold">{home.work.title}</h3>
          <dl className="space-y-2 text-black">
            {home.work.notes.map((note) => (
              <div key={note.term}>
                <dt className="font-medium text-black">{note.term}</dt>
                <dd>{note.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* プロフィール */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold tracking-tight">Profile</h2>

        <div className="mt-8 space-y-8">
          {home.profile.map((item) => (
            <div
              key={item.heading}
              className="space-y-2"
            >
              <h3 className="text-xl font-semibold">{item.heading}</h3>
              <p className="text-black">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
