import { FaGithub } from "react-icons/fa";
import { MdLanguage, MdWarningAmber } from "react-icons/md";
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

// 作品の概要。制作情報、リンク、注意書きをまとめたカード
export default function Overview({ href, locale, dict }: {
  href: string; // 作品のサイトのURL
  locale: Locale;
  dict: Pick<Dictionary, "home">;
}) {
  const { work } = dict.home;

  // 使用技術を、言語に合った区切りでつないだ文字
  const stack = new Intl.ListFormat(locale, { type: "conjunction" }).format(eclipseWork.stack);

  // 制作情報
  const facts = [
    { term: work.meta.period,      value: work.meta.periodValue },
    { term: work.meta.role,        value: work.meta.roleValue },
    { term: work.meta.environment, value: work.meta.environmentValue.replace("{tool}", eclipseWork.imageTool).replace("{stack}", stack) },
  ];

  // 作品のサイトとソースコードへのリンク
  const links = [
    { label: work.site,   href,                       Icon: MdLanguage, filled: true }, // 黒く塗ったボタンにする
    { label: work.source, href: eclipseWork.githubUrl, Icon: FaGithub,   filled: false },
  ];

  return (
    <section
      className="flex flex-col gap-[5.13vw] rounded-[2.05vw] border border-black/10 bg-white p-[5.13vw] text-[3.85vw] leading-[1.8]
        desktop:gap-[1.46vw] desktop:rounded-[.63vw] desktop:p-[1.88vw] desktop:text-[max(14px,.94vw)]"
      aria-label={work.overview}
    >
      {/* 制作情報 */}
      <dl className="flex flex-col gap-[4.1vw] desktop:gap-[1.04vw]">
        {facts.map(({ term, value }) => (
          <div
            key={term}
            className="flex flex-col gap-[1.03vw] desktop:flex-row desktop:items-baseline desktop:gap-[1.04vw]"
          >
            <dt className="text-[3.08vw] leading-[1.6] font-semibold text-cyan desktop:w-[7.14vw] desktop:flex-none desktop:text-[max(12px,.83vw)]">{term}</dt>
            <dd className="min-w-0 wrap-anywhere desktop:flex-1">{value}</dd>
          </div>
        ))}
      </dl>

      {/* リンク */}
      <ul className="grid grid-cols-2 gap-[2.05vw] desktop:gap-[.52vw]">
        {links.map(({ label, href, Icon, filled }) => (
          <li key={href}>
            <a
              className={`flex h-full min-h-[44px] items-center justify-center gap-[2.05vw] rounded-[2.05vw] border px-[3.08vw] py-[2.05vw] leading-[1.5] font-semibold
                transition-[opacity,background-color,border-color] duration-200 motion-reduce:transition-none desktop:gap-[.52vw] desktop:rounded-[.63vw] desktop:px-[.83vw] desktop:py-[.52vw]
                ${filled ? "border-black bg-black text-white hover:opacity-80" : "border-black/20 hover:border-cyan hover:bg-cyan/10"}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon
                className="h-[4.62vw] w-[4.62vw] flex-none desktop:h-[max(14px,1.15vw)] desktop:w-[max(14px,1.15vw)]"
                aria-hidden="true"
              />
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* 注意書き */}
      <div className="flex flex-col gap-[3.08vw] desktop:gap-[1.04vw]">
        {workNotices[locale].map((notice) => (
          <p
            key={notice.text}
            className="flex gap-[2.05vw] leading-[1.7] whitespace-pre-line text-red desktop:gap-[.52vw]"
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
      </div>
    </section>
  );
}
