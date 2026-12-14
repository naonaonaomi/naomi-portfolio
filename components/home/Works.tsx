import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import NoteBox from "@/components/home/NoteBox";
import SectionHeading from "@/components/home/SectionHeading";
import { eclipseThumbnail, eclipseUrl, eclipseWork, portfolioSite } from "@/lib/constants/site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { workNotices, workNoticesTitle, type WorkNotice } from "@/lib/i18n/dictionaries/work-notices";

// 注意書きを、太字にする言葉の前、その言葉、後ろの3つに分ける
function splitByMark({ text, mark }: WorkNotice) {
  const start = mark ? text.indexOf(mark) : -1;
  if (!mark || start < 0) return [text];

  return [text.slice(0, start), mark, text.slice(start + mark.length)];
}

// 作品の紹介
export default function Works({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "home">;
}) {
  const { work } = dict.home;
  const href = `${eclipseUrl}/${localeMeta[locale].eclipse}`;

  // 制作情報。href があればリンクにする
  const facts: { term: string; value: string; href?: string }[] = [
    { term: work.meta.period, value: work.meta.periodValue },
    { term: work.meta.role, value: work.meta.roleValue },
    { term: work.meta.tools, value: eclipseWork.tools.join(" / ") },
    { term: work.meta.stack, value: eclipseWork.stack.join(" / ") },
    { term: "GitHub", value: eclipseWork.githubUrl.replace("https://", ""), href: eclipseWork.githubUrl },
  ];

  return (
    <section
      id="works"
      className="px-[var(--gutter)] pt-[22.56vw] pb-[16.41vw] desktop:pt-[7.5vw] desktop:pb-[6.25vw]"
    >
      <h1 className="sr-only">{portfolioSite.title}</h1>

      <SectionHeading title={`${work.label} | ${work.title}`} />

      <article className="mt-[6.15vw] desktop:mt-[2.5vw]">
        <div className="desktop:grid desktop:grid-cols-12 desktop:items-center desktop:gap-x-[1.67vw]">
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
              sizes="(min-width: 761px) 40vw, 90vw"
              priority
              className="aspect-video w-full object-cover"
            />
          </a>

          <div className="mt-[8.21vw] desktop:col-span-5 desktop:col-start-8 desktop:mt-0 desktop:pl-[2.08vw]">
            {/* 注意書き */}
            <NoteBox title={workNoticesTitle[locale]}>
              <div className="space-y-[5.13vw] text-[3.59vw] leading-[1.8] font-semibold desktop:space-y-[1.67vw] desktop:text-[max(12px,.94vw)]">
                {workNotices[locale].map((notice) => (
                  <p
                    key={notice.text}
                    className={`whitespace-pre-line ${notice.large ? "text-[4.62vw] leading-[1.6] desktop:text-[max(15px,1.25vw)]" : ""}`}
                  >
                    {splitByMark(notice).map((part, index) => (
                      index === 1 ? (
                        <strong
                          key={index}
                          className="font-extrabold"
                        >
                          {part}
                        </strong>
                      ) : part
                    ))}
                    {notice.note && (
                      <span className="block text-[3.08vw] leading-[1.8] font-normal text-gray desktop:text-[max(10px,.73vw)]">{notice.note}</span>
                    )}
                  </p>
                ))}
              </div>
            </NoteBox>
          </div>
        </div>

        {/* 作品解説 */}
        <div className="mt-[12.31vw] space-y-[8.21vw] desktop:mt-[5vw] desktop:space-y-[2.5vw]">
          {work.notes.map((note, index) => (
            <NoteBox
              key={note.term}
              title={note.term}
            >
              {index === 0 ? (
                <dl className="grid gap-[2.05vw] desktop:gap-[.63vw]">
                  {facts.map((fact) => (
                    <div
                      key={fact.term}
                      className="flex gap-[4.1vw] text-[3.59vw] leading-[1.6] desktop:gap-[1.25vw] desktop:text-[1.04vw]"
                    >
                      <dt className="w-[22.56vw] flex-none text-gray desktop:w-[6.25vw]">{fact.term}</dt>
                      <dd className="min-w-0 break-words">
                        {fact.href ? (
                          <a
                            className="inline-flex items-center gap-[2.05vw] underline underline-offset-[.3em] hover:text-gray desktop:gap-[.52vw]"
                            href={fact.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FaGithub
                              className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
                              aria-hidden="true"
                            />
                            {fact.value}
                          </a>
                        ) : fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>{note.body}</p>
              )}
            </NoteBox>
          ))}
        </div>
      </article>
    </section>
  );
}
