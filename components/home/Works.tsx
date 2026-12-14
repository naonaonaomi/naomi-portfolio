import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import SectionHeading from "@/components/common/SectionHeading";
import { eclipseThumbnail, eclipseUrl, eclipseWork, portfolioSite } from "@/lib/constants/site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { workNotices } from "@/lib/i18n/dictionaries/work-notices";

// 作品の紹介
export default function Works({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "home">;
}) {
  const { work } = dict.home;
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

      <SectionHeading title="Works" />

      <article className="mt-[6.15vw] desktop:mt-[2.5vw]">
        <div className="desktop:grid desktop:grid-cols-12 desktop:items-start desktop:gap-x-[1.67vw]">
          {/* スクリーンショット */}
          <a
            className="block overflow-hidden rounded-[2.05vw] border border-black/20 transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none desktop:col-span-7 desktop:rounded-[.63vw]"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${eclipseWork.name} | ${work.title} — ${work.visit}`}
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

          <div className="mt-[8.21vw] desktop:col-span-5 desktop:col-start-8 desktop:mt-0 desktop:pl-[2.08vw]">
            {/* 作品名 */}
            <div className="flex items-center justify-between gap-[2.05vw] desktop:gap-[.63vw]">
              <h3 className="text-[4.1vw] leading-[1.6] font-semibold desktop:text-[1.25vw]">
                {eclipseWork.name} | {work.title}
              </h3>
              <a
                className="flex min-h-[44px] min-w-[44px] flex-none items-center justify-center transition-opacity hover:opacity-60 motion-reduce:transition-none"
                href={eclipseWork.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ECLIPSE GitHub"
              >
                <FaGithub
                  className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* 注意書き */}
            <div className="mt-[4.1vw] space-y-[2.05vw] text-[3.08vw] leading-[1.9] desktop:mt-[1.04vw] desktop:space-y-[.52vw] desktop:text-[.73vw]">
              {workNotices[locale].map((notice) => (
                <p key={notice}>{notice}</p>
              ))}
            </div>

          </div>
        </div>

        {/* 作品解説 */}
        <dl className="mt-[12.31vw] grid gap-[8.21vw] desktop:mt-[5vw] desktop:grid-cols-2 desktop:gap-[1.67vw]">
          {work.notes.map((note, index) => (
            <div key={note.term}>
              <dt className="text-[4.1vw] font-semibold desktop:text-[max(14px,1.25vw)]">{note.term}</dt>
              <dd className="mt-[2.05vw] text-[3.85vw] leading-[1.9] desktop:mt-[.63vw] desktop:text-[max(13px,1.04vw)]">
                {index === 0 ? (
                  <dl className="grid gap-[2.05vw] desktop:gap-[.63vw]">
                    {facts.map((fact) => (
                      <div
                        key={fact.term}
                        className="flex gap-[4.1vw] text-[3.59vw] leading-[1.6] desktop:gap-[1.25vw] desktop:text-[1.04vw]"
                      >
                        <dt className="w-[22.56vw] flex-none text-gray desktop:w-[6.25vw]">{fact.term}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : note.body}
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  );
}
