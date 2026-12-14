import Image from "next/image";
import SectionHeading from "@/components/home/SectionHeading";
import WorkNotes from "@/components/home/WorkNotes";
import { eclipseThumbnail, eclipseUrl, eclipseWork, portfolioSite } from "@/lib/constants/site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { workNotices, workNoticesTitle, type WorkNotice } from "@/lib/i18n/dictionaries/work-notices";

// 注意書きを、赤字にする言葉の前、その言葉、後ろの3つに分ける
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

  // 制作情報
  const facts = [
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
            <h3
              id="work-notices-title"
              className="relative -mb-px flex min-h-[44px] w-fit items-center border border-black/20 border-b-pink bg-pink px-[6.15vw] text-[3.85vw] font-semibold
                desktop:px-[2.08vw] desktop:text-[max(13px,1.04vw)]"
            >
              {workNoticesTitle[locale]}
            </h3>
            <div
              className="space-y-[5.13vw] border border-black/20 bg-pink px-[6.41vw] py-[5.13vw] text-[3.59vw] leading-[1.8] font-semibold
                desktop:space-y-[1.67vw] desktop:px-[2.08vw] desktop:py-[1.67vw] desktop:text-[max(12px,.94vw)]"
              role="note"
              aria-labelledby="work-notices-title"
            >
              {workNotices[locale].map((notice) => (
                <p
                  key={notice.text}
                  className={`whitespace-pre-line ${notice.large ? "text-[4.62vw] leading-[1.6] desktop:text-[max(15px,1.25vw)]" : ""}`}
                >
                  {splitByMark(notice).map((part, index) => (
                    index === 1 ? (
                      <strong
                        key={index}
                        className="font-extrabold text-red"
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

          </div>
        </div>

        {/* 作品解説 */}
        <WorkNotes
          notes={work.notes}
          facts={facts}
        />
      </article>
    </section>
  );
}
