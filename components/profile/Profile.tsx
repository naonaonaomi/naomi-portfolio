import Image from "next/image";
import { portfolioSite, profileSkills } from "@/lib/constants/site";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// プロフィール。自己紹介と経歴、スキルのカードを並べる
export default function Profile({ dict }: {
  dict: Pick<Dictionary, "home">;
}) {
  const { about, skills, career } = dict.home.profile;

  // 札にして並べるスキルの分類
  const skillGroups: { name: string; items: readonly string[] }[] = [
    skills.design,
    { name: profileSkills.frontend.name, items: [...profileSkills.frontend.items, ...skills.frontend] },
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
          className="min-w-0 rounded-[2.05vw] border border-black/10 bg-white p-[5.13vw] desktop:col-span-7 desktop:col-start-6 desktop:rounded-[.63vw] desktop:p-[1.88vw]"
        >
          <dl className="flex flex-col gap-[5.13vw] desktop:gap-[1.46vw]">
            {skillGroups.map(({ name, items }) => (
              <div
                key={name}
                className="flex flex-col gap-[3.08vw] border-t border-black/10 pt-[5.13vw] first:border-t-0 first:pt-0 desktop:gap-[.83vw] desktop:pt-[1.46vw]"
              >
                <dt className="text-[3.59vw] leading-[1.4] font-bold tracking-[.06em] text-cyan desktop:text-[max(13px,.94vw)]">{name}</dt>
                <dd className="min-w-0">
                  <ul className="flex flex-wrap gap-[2.05vw] desktop:gap-[.52vw]">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-gray-2 px-[3.59vw] py-[1.03vw] leading-[1.6] desktop:px-[1.04vw] desktop:py-[.26vw]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}

            {/* ツールと使用用途 */}
            <div className="flex flex-col gap-[1.03vw] border-t border-black/10 pt-[5.13vw] desktop:gap-[.42vw] desktop:pt-[1.46vw]">
              <dt className="text-[3.59vw] leading-[1.4] font-bold tracking-[.06em] text-cyan desktop:text-[max(13px,.94vw)]">{profileSkills.tools.name}</dt>
              <dd className="min-w-0">
                <table className="block w-full text-left leading-[1.6] desktop:table">
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">{skills.tools.tool}</th>
                      <th scope="col">{skills.tools.usage}</th>
                    </tr>
                  </thead>
                  <tbody className="block desktop:table-row-group">
                    {profileSkills.tools.items.map((item) => (
                      <tr
                        key={item.id}
                        className="block border-t border-black/10 py-[3.08vw] first:border-t-0 desktop:table-row desktop:py-0 desktop:align-baseline"
                      >
                        <th
                          className="block font-semibold desktop:table-cell desktop:py-[.63vw] desktop:pe-[1.67vw] desktop:whitespace-nowrap"
                          scope="row"
                        >
                          {item.name}
                        </th>
                        <td className="block text-[3.59vw] desktop:table-cell desktop:py-[.63vw] desktop:text-[length:inherit]">{skills.tools.usages[item.id]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
