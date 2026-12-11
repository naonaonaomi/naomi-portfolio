import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { eclipseThumbnail, eclipseUrl, eclipseWork, portfolioSite } from "@/lib/constants/site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// 作品の紹介
export default function Works({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "home">;
}) {
  const { work, tagline } = dict.home;
  const href = `${eclipseUrl}/${localeMeta[locale].eclipse}`;

  // 制作情報
  const facts = [
    { term: work.meta.year, value: eclipseWork.year },
    { term: work.meta.role, value: work.meta.roleValue },
    { term: work.meta.stack, value: eclipseWork.stack.join(" / ") },
  ];

  return (
    <section
      id="works"
      className="px-[var(--gutter)] pt-[22.56vw] pb-[16.41vw] desktop:pt-[7.5vw] desktop:pb-[6.25vw]"
    >
      <h1 className="sr-only">{portfolioSite.title}</h1>

      <SectionHeading
        title="Works"
        lead={tagline}
      />

      <article className="mt-[6.15vw] desktop:mt-[2.5vw]">
        <div className="desktop:grid desktop:grid-cols-12 desktop:items-start desktop:gap-x-[1.67vw]">
          {/* スクリーンショット */}
          <a
            className="block overflow-hidden rounded-[2.05vw] border border-black/20 transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none desktop:col-span-7 desktop:rounded-[.63vw]"
            href={href}
            aria-label={`${eclipseWork.name} ${eclipseWork.subtitle} — ${work.visit}`}
          >
            <Image
              src={eclipseThumbnail.src}
              alt=""
              width={eclipseThumbnail.width}
              height={eclipseThumbnail.height}
              sizes="(min-width: 761px) 54vw, 90vw"
              priority
              className="aspect-video w-full object-cover"
            />
          </a>

          <div className="mt-[8.21vw] desktop:col-span-4 desktop:col-start-9 desktop:mt-0">
            {/* 作品名 */}
            <h3 className="font-bold text-[10.26vw] leading-[1] tracking-[-.02em] desktop:text-[3.33vw]">
              {eclipseWork.name}
              <span className="mt-[1.03vw] block text-[5.13vw] text-brown desktop:mt-[.42vw] desktop:text-[1.67vw]">{eclipseWork.subtitle}</span>
            </h3>

            {/* 説明 */}
            <p className="mt-[6.15vw] text-[4.1vw] leading-[1.6] font-semibold desktop:mt-[1.67vw] desktop:text-[max(14px,1.25vw)]">{work.title}</p>
            <p className="mt-[2.05vw] text-[3.85vw] leading-[1.9] desktop:mt-[.42vw] desktop:text-[max(13px,1.04vw)]">{work.description}</p>

            {/* 制作情報 */}
            <dl className="mt-[6.15vw] border-b border-black/20 desktop:mt-[1.67vw]">
              {facts.map((fact) => (
                <div
                  key={fact.term}
                  className="flex gap-[4.1vw] border-t border-black/20 py-[3.08vw] text-[3.59vw] leading-[1.6] desktop:gap-[1.25vw] desktop:py-[.73vw] desktop:text-[max(13px,1.04vw)]"
                >
                  <dt className="w-[22.56vw] flex-none text-brown desktop:w-[6.25vw]">{fact.term}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* 作品解説 */}
        <dl className="mt-[12.31vw] grid gap-[6.15vw] desktop:mt-[5vw] desktop:grid-cols-3 desktop:gap-[1.67vw]">
          {work.notes.map((note) => (
            <div
              key={note.term}
              className="border-t border-black/20 pt-[4.1vw] desktop:pt-[1.25vw]"
            >
              <dt className="text-[4.1vw] font-semibold desktop:text-[max(14px,1.25vw)]">{note.term}</dt>
              <dd className="mt-[2.05vw] text-[3.85vw] leading-[1.9] desktop:mt-[.63vw] desktop:text-[max(13px,1.04vw)]">{note.body}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  );
}
