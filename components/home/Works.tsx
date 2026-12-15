import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { MdOutlineKeyboardArrowRight, MdWarningAmber } from "react-icons/md";
import DocumentTabs from "@/components/home/DocumentTabs";
import { eclipseThumbnail, eclipseUrl, eclipseWork, portfolioSite } from "@/lib/constants/site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { workNotices, type WorkNotice } from "@/lib/i18n/dictionaries/work-notices";
import { workDocuments } from "@/lib/i18n/dictionaries/work-documents";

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

  // 作品名を入れた見出し
  const title = work.title.replace("{game}", `${eclipseWork.name}: ${eclipseWork.subtitle.toUpperCase()}`);

  // 制作情報。href があればリンクにする
  const facts: { term: string; value: string; href?: string }[] = [
    { term: work.meta.period, value: work.meta.periodValue },
    { term: work.meta.role, value: work.meta.roleValue },
    { term: work.meta.stack, value: eclipseWork.stack.join(" / ") },
    { term: "GitHub", value: eclipseWork.githubUrl.replace("https://", ""), href: eclipseWork.githubUrl },
  ];

  return (
    <section
      id="works"
      className="px-[var(--gutter)] pt-[22.56vw] pb-[16.41vw] desktop:pt-[7.5vw] desktop:pb-[6.25vw]"
    >
      <h1 className="sr-only">{portfolioSite.title}</h1>

      <h2 className="text-[4.62vw] leading-[1.6] font-semibold tracking-[.06em] uppercase desktop:text-[max(18px,1.46vw)] desktop:tracking-[.14em]">{title}</h2>

      <article className="mt-[6.15vw] desktop:mt-[2.5vw]">
        <div className="desktop:grid desktop:grid-cols-12 desktop:items-center desktop:gap-x-[1.67vw]">
          {/* スクリーンショット */}
          <a
            className="block overflow-hidden rounded-[2.05vw] border border-black/20 transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none desktop:col-span-7 desktop:rounded-[.63vw]"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} — ${work.visit}`}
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

          {/* サイトへのボタン */}
          <a
            className="mt-[4.1vw] flex min-h-[44px] items-center justify-center gap-[1.03vw] rounded-[2.05vw] bg-black text-[3.85vw] font-semibold tracking-[.08em] text-white desktop:hidden"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {work.visit}
            <MdOutlineKeyboardArrowRight
              className="h-[5.13vw] w-[5.13vw] flex-none"
              aria-hidden="true"
            />
          </a>

          <div className="mt-[10.26vw] desktop:col-span-5 desktop:col-start-8 desktop:mt-0">
            {/* 概要 */}
            <section
              className="relative rounded-[2.05vw] border border-black/20 px-[5.13vw] pt-[7.18vw] pb-[5.13vw] text-[3.59vw] leading-[1.8]
                desktop:rounded-[.63vw] desktop:px-[1.67vw] desktop:pt-[2.29vw] desktop:pb-[1.67vw] desktop:text-[max(12px,.83vw)]"
              aria-labelledby="works-overview-title"
            >
              {/* 見出し */}
              <h3
                id="works-overview-title"
                className="absolute top-0 left-[3.08vw] -translate-y-1/2 bg-white px-[2.05vw] text-[3.33vw] leading-none font-semibold tracking-[.08em]
                  desktop:left-[1.04vw] desktop:px-[.63vw] desktop:text-[max(12px,.83vw)]"
              >
                {work.overview}
              </h3>

              {/* 注意書き */}
              {workNotices[locale].map((notice) => (
                <p
                  key={notice.text}
                  className="flex gap-[1.54vw] leading-[1.6] whitespace-pre-line text-red desktop:gap-[.42vw]"
                >
                  <MdWarningAmber
                    className="mt-[.51vw] h-[4.62vw] w-[4.62vw] flex-none desktop:mt-[.05vw] desktop:h-[1.25vw] desktop:w-[1.25vw]"
                    aria-hidden="true"
                  />
                  <span>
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
                  </span>
                </p>
              ))}

              <dl className="mt-[4.1vw] grid gap-[3.08vw] desktop:mt-[1.25vw] desktop:gap-[.63vw]">
                {facts.map((fact) => (
                  <div
                    key={fact.term}
                    className="leading-[1.6] desktop:flex desktop:gap-[1.25vw]"
                  >
                    <dt className="text-[3.08vw] text-gray desktop:w-[max(6.25vw,4.5em)] desktop:flex-none desktop:text-[length:inherit]">{fact.term}</dt>
                    <dd className="min-w-0 wrap-anywhere">
                      {fact.href ? (
                        <a
                          className="inline-flex min-h-[44px] items-center gap-[2.05vw] underline underline-offset-[.3em] hover:text-gray desktop:min-h-0 desktop:gap-[.52vw]"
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
            </section>
          </div>
        </div>

        {/* ドキュメント */}
        <div className="mt-[12.31vw] text-[3.85vw] leading-[1.8] desktop:mt-[5vw] desktop:text-[max(12px,.83vw)]">
          <DocumentTabs
            documents={workDocuments}
            label={work.documents}
          />
        </div>
      </article>
    </section>
  );
}
