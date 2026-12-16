import Image from "next/image";
import { portfolioSite, profileSkills } from "@/lib/constants/site";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// プロフィール。自己紹介と経歴、スキルのカードを並べる
export default function Profile({ dict }: {
  dict: Pick<Dictionary, "home">;
}) {
  const { about, skills, career } = dict.home.profile;

  // スキルの分類
  const skillGroups: { name: string; items: readonly string[]; outlined?: boolean }[] = [
    skills.design,
    { ...profileSkills.frontend, outlined: true }, // 白い札にする
    profileSkills.tools,
  ];

  return (
    <section
      id="profile"
      className="px-[var(--gutter)] pb-[24.62vw] desktop:pb-[9.38vw]"
    >
      <h2 className="text-[4.62vw] leading-[1.6] font-semibold tracking-[.06em] uppercase desktop:text-[max(20px,1.67vw)] desktop:tracking-[.14em]">{about.heading}</h2>

      <div
        className="mt-[8.21vw] grid gap-y-[12.31vw] text-[3.85vw] leading-[1.8]
          desktop:mt-[3.33vw] desktop:grid-cols-12 desktop:items-start desktop:gap-x-[2.5vw] desktop:gap-y-[5vw] desktop:text-[max(14px,1.04vw)]"
      >
        {/* 自己紹介 */}
        <div className="min-w-0 desktop:col-span-5">
          {/* アイコンと名前 */}
          <div className="flex items-center gap-[4.1vw] desktop:gap-[1.25vw]">
            <Image
              src={portfolioSite.icons.app512}
              alt=""
              width={512}
              height={512}
              sizes="(min-width: 761px) 5vw, 19vw"
              className="h-[18.46vw] w-[18.46vw] flex-none rounded-full border border-black/10 desktop:h-[max(64px,5vw)] desktop:w-[max(64px,5vw)]"
            />
            <p className="text-[5.13vw] leading-[1.6] font-semibold tracking-[.06em] desktop:text-[max(20px,1.67vw)]">{portfolioSite.headerName}</p>
          </div>

          <div className="mt-[6.15vw] grid gap-[3.08vw] desktop:mt-[1.67vw] desktop:gap-[.83vw]">
            {about.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {/* 経歴 */}
          <div className="mt-[6.15vw] border-t border-black/10 pt-[5.13vw] desktop:mt-[1.67vw] desktop:pt-[1.46vw]">
            <h3 className="text-[3.08vw] leading-[1.6] font-semibold text-cyan desktop:text-[max(12px,.83vw)]">{career.heading}</h3>

            <ol className="mt-[1.54vw] grid gap-[1.03vw] text-[3.33vw] leading-[1.6] desktop:mt-[.42vw] desktop:gap-[.21vw] desktop:text-[max(13px,.94vw)]">
              {career.items.map((item) => (
                <li
                  key={item.period}
                  className="flex items-baseline gap-[3.08vw] desktop:gap-[1.04vw]"
                >
                  <p className="flex-none whitespace-nowrap tabular-nums opacity-60">{item.period}</p>
                  <p>{item.role}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* スキル */}
        <div
          className="flex min-w-0 flex-col gap-[5.13vw] rounded-[2.05vw] border border-black/10 bg-white p-[5.13vw]
            desktop:col-span-6 desktop:col-start-7 desktop:gap-[1.46vw] desktop:rounded-[.63vw] desktop:p-[1.88vw]"
        >
          <h3 className="text-[4.1vw] leading-[1.6] font-semibold desktop:text-[max(16px,1.25vw)]">{skills.heading}</h3>

          <dl className="flex flex-col gap-[6.15vw] desktop:gap-[1.67vw]">
            {skillGroups.map(({ name, items, outlined }) => (
              <div
                key={name}
                className="flex flex-col gap-[1.03vw] desktop:flex-row desktop:items-baseline desktop:gap-[1.04vw]"
              >
                <dt className="text-[3.08vw] leading-[1.6] font-semibold text-cyan desktop:w-[max(64px,5.21vw)] desktop:flex-none desktop:text-[max(12px,.83vw)]">{name}</dt>
                <dd className="min-w-0 desktop:flex-1">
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
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
