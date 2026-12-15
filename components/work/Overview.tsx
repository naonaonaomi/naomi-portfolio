import { FaGithub } from "react-icons/fa";
import { MdOutlineCalendarMonth, MdOutlineCode, MdOutlineKeyboardArrowRight, MdOutlinePerson, MdWarningAmber } from "react-icons/md";
import { eclipseWork } from "@/lib/constants/site";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { workNotices, type WorkNotice } from "@/lib/i18n/dictionaries/work-notices";

// 注意書きを、太字にする言葉の前、その言葉、後ろの3つに分ける
function splitByMark({ text, mark }: WorkNotice) {
  const start = mark ? text.indexOf(mark) : -1;
  if (!mark || start < 0) return [text];

  return [text.slice(0, start), mark, text.slice(start + mark.length)];
}

// 作品の概要。制作情報、注意書き、サイトとGitHubへのボタンをまとめたカード
export default function Overview({ locale, dict, href }: {
  locale: Locale;
  dict: Pick<Dictionary, "home">;
  href: string; // 作品のサイトのURL
}) {
  const { work } = dict.home;

  // 制作情報。items は札にして並べる
  const facts: { Icon: typeof MdOutlineCode; term: string; value?: string; items?: readonly string[] }[] = [
    { Icon: MdOutlineCalendarMonth, term: work.meta.period, value: work.meta.periodValue },
    { Icon: MdOutlinePerson,        term: work.meta.role,   items: work.meta.roleValue.split(/[、,]\s*/) },
    { Icon: MdOutlineCode,          term: work.meta.stack,  items: eclipseWork.stack },
  ];

  return (
    <section
      className="rounded-[2.05vw] border border-black/20 px-[5.13vw] py-[6.15vw] text-[3.85vw] leading-[1.8]
        desktop:rounded-[.63vw] desktop:px-[1.88vw] desktop:py-[1.88vw] desktop:text-[max(12px,.83vw)]"
      aria-labelledby="works-overview-title"
    >
      {/* 見出し */}
      <h3
        id="works-overview-title"
        className="text-[4.1vw] leading-[1.4] font-semibold tracking-[.08em] desktop:text-[max(14px,1.04vw)]"
      >
        {work.overview}
      </h3>

      {/* 制作情報 */}
      <dl className="mt-[3.08vw] desktop:mt-[.83vw]">
        {facts.map(({ Icon, term, value, items }) => (
          <div
            key={term}
            className="flex items-start gap-[3.59vw] border-b border-black/10 py-[4.1vw] desktop:gap-[1.04vw] desktop:py-[1.04vw]"
          >
            {/* 項目のアイコン */}
            <span className="flex h-[9.23vw] w-[9.23vw] flex-none items-center justify-center rounded-full bg-gray/15 desktop:h-[max(28px,2.19vw)] desktop:w-[max(28px,2.19vw)]">
              <Icon
                className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[max(14px,1.15vw)] desktop:w-[max(14px,1.15vw)]"
                aria-hidden="true"
              />
            </span>

            <div className="min-w-0 flex-1">
              <dt className="text-[3.08vw] leading-[1.6] text-gray desktop:text-[max(10px,.73vw)]">{term}</dt>
              <dd className="mt-[1.03vw] wrap-anywhere desktop:mt-[.21vw]">
                {items ? (
                  <ul className="flex flex-wrap gap-[1.54vw] desktop:gap-[.42vw]">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-gray/15 px-[3.08vw] py-[.51vw] leading-[1.6] desktop:px-[.83vw] desktop:py-[.1vw]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="font-semibold">{value}</span>
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>

      {/* 注意書き */}
      {workNotices[locale].map((notice) => (
        <p
          key={notice.text}
          className="mt-[5.13vw] flex gap-[2.05vw] rounded-[2.05vw] bg-red/10 px-[3.59vw] py-[3.08vw] leading-[1.7] whitespace-pre-line text-red
            desktop:mt-[1.46vw] desktop:gap-[.52vw] desktop:rounded-[.63vw] desktop:px-[1.04vw] desktop:py-[.83vw]"
        >
          <MdWarningAmber
            className="mt-[.77vw] h-[4.62vw] w-[4.62vw] flex-none desktop:mt-[.1vw] desktop:h-[max(14px,1.25vw)] desktop:w-[max(14px,1.25vw)]"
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

      {/* サイトとGitHubへのボタン */}
      <div className="mt-[5.13vw] grid gap-[3.08vw] desktop:mt-[1.46vw] desktop:grid-cols-2 desktop:gap-[.83vw]">
        <a
          className="hidden min-h-[44px] items-center justify-center gap-[.31vw] rounded-[.63vw] bg-black font-semibold tracking-[.08em] text-white
            transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none desktop:flex"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {work.visit}
          <MdOutlineKeyboardArrowRight
            className="h-[max(14px,1.25vw)] w-[max(14px,1.25vw)] flex-none"
            aria-hidden="true"
          />
        </a>
        <a
          className="flex min-h-[44px] items-center justify-center gap-[2.05vw] rounded-[2.05vw] border border-black/20 font-semibold tracking-[.08em]
            transition-colors duration-200 hover:bg-gray/15 motion-reduce:transition-none desktop:gap-[.52vw] desktop:rounded-[.63vw]"
          href={eclipseWork.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub
            className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[max(14px,1.15vw)] desktop:w-[max(14px,1.15vw)]"
            aria-hidden="true"
          />
          GitHub
        </a>
      </div>
    </section>
  );
}
