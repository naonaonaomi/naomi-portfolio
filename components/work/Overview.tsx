import { FaGithub } from "react-icons/fa";
import { MdWarningAmber } from "react-icons/md";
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

// 作品の概要。制作情報、注意書き、GitHubへのボタンをまとめたカード
export default function Overview({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "home">;
}) {
  const { work } = dict.home;

  // 制作情報。items は札にして並べる
  const facts: { term: string; value?: string; items?: readonly string[]; outlined?: boolean }[] = [
    { term: work.meta.period, value: work.meta.periodValue },
    { term: work.meta.role,   items: work.meta.roleValue.split(/[、,]\s*/) },
    { term: work.meta.stack,  items: eclipseWork.stack, outlined: true }, // 白い札にする
  ];

  return (
    <section
      className="flex flex-col gap-[5.13vw] rounded-[2.05vw] border border-black/10 bg-white p-[5.13vw] text-[3.85vw] leading-[1.8]
        desktop:gap-[1.46vw] desktop:rounded-[.63vw] desktop:p-[1.88vw] desktop:text-[max(12px,.83vw)]"
      aria-label={work.overview}
    >
      {/* 制作情報 */}
      <dl className="flex flex-col gap-[4.1vw] desktop:gap-[1.04vw]">
        {facts.map(({ term, value, items, outlined }) => (
          <div
            key={term}
            className="flex flex-col gap-[1.03vw] desktop:flex-row desktop:items-baseline desktop:gap-[1.04vw]"
          >
            <dt className="text-[3.08vw] leading-[1.6] font-semibold text-cyan desktop:w-[6.25vw] desktop:flex-none desktop:text-[max(10px,.73vw)]">{term}</dt>
            <dd className="min-w-0 wrap-anywhere desktop:flex-1">
              {items ? (
                <ul className="flex flex-wrap gap-[1.54vw] desktop:gap-[.42vw]">
                  {items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full border px-[3.08vw] py-[.51vw] leading-[1.6] desktop:px-[.83vw] desktop:py-[.1vw] ${outlined ? "border-black/20 bg-white" : "border-transparent bg-gray-2"}`}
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
        ))}
      </dl>

      {/* 注意書きとボタン */}
      <div className="mt-[3.08vw] flex flex-col gap-[3.08vw] desktop:mt-[1.04vw] desktop:gap-[1.04vw]">
        {/* 注意書き */}
        {workNotices[locale].map((notice) => (
          <p
            key={notice.text}
            className="flex gap-[2.05vw] rounded-[2.05vw] bg-red px-[3.59vw] py-[3.08vw] leading-[1.7] whitespace-pre-line text-white
              desktop:gap-[.52vw] desktop:rounded-[.63vw] desktop:px-[1.04vw] desktop:py-[.83vw]"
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

        {/* GitHubへのボタン */}
        <a
          className="flex min-h-[44px] items-center justify-center gap-[2.05vw] rounded-[2.05vw] border border-black/20 font-semibold tracking-[.08em]
            transition-colors duration-200 hover:border-cyan hover:bg-cyan/10 motion-reduce:transition-none desktop:gap-[.52vw] desktop:rounded-[.63vw]"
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
