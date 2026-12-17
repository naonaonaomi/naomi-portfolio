import Image from "next/image";
import { Fragment } from "react";
import { portfolioSite, profileSkills } from "@/lib/constants/site";
import profile from "@/lib/content/profile";

// プロフィール。自己紹介と経歴、スキルのカードを並べる
export default function Profile() {
  const { about, skills, career } = profile;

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
      <h2 className="text-center text-[4.62vw] leading-[1.6] font-semibold tracking-[.06em] uppercase desktop:text-left desktop:text-[1.67vw] desktop:tracking-[.14em]">{about.heading}</h2>

      <div
        className="mt-[8.21vw] grid gap-y-[12.31vw] text-[3.85vw] leading-[1.8]
          desktop:mt-[3.33vw] desktop:grid-cols-12 desktop:items-start desktop:gap-x-[2.5vw] desktop:gap-y-[5vw] desktop:text-[1.04vw]"
      >
        {/* 自己紹介 */}
        <div className="min-w-0 text-center desktop:col-span-5 desktop:text-left">
          {/* アイコンと名前 */}
          <div className="flex items-center justify-center gap-[4.1vw] desktop:justify-start desktop:gap-[1.25vw]">
            <Image
              src={portfolioSite.icons.app512}
              alt=""
              width={512}
              height={512}
              sizes="(min-width: 761px) 5vw, 19vw"
              className="h-[18.46vw] w-[18.46vw] flex-none rounded-full border border-black/10 desktop:h-[5vw] desktop:w-[5vw]"
            />
            <p className="text-[5.13vw] leading-[1.6] font-semibold tracking-[.06em] desktop:text-[1.67vw]">{portfolioSite.headerName}</p>
          </div>

          <div className="mx-auto mt-[6.15vw] grid w-[76.92vw] gap-[3.08vw] desktop:mx-0 desktop:mt-[1.67vw] desktop:w-auto desktop:gap-[.83vw]">
            {about.lines.map((line) => (
              <p key={line}>
                {line.split("\n").map((part, index) => (
                  <Fragment key={part}>
                    {index > 0 && <br className="desktop:hidden" />}
                    {part.trim()}
                  </Fragment>
                ))}
              </p>
            ))}
          </div>

          {/* 経歴 */}
          <div className="mt-[6.15vw] border-t border-black/10 pt-[5.13vw] desktop:mt-[1.67vw] desktop:pt-[1.46vw]">
            <div className="mx-auto w-fit text-left desktop:mx-0 desktop:w-auto">
              <h3 className="-ms-[3.08vw] text-[3.08vw] leading-[1.6] font-semibold text-cyan desktop:ms-0 desktop:text-[.83vw]">{career.heading}</h3>

              <ol className="mt-[1.54vw] grid gap-[1.03vw] text-[3.33vw] leading-[1.6] desktop:mt-[.42vw] desktop:gap-[.21vw] desktop:text-[.94vw]">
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
                <dt className="text-[3.59vw] leading-[1.4] font-bold tracking-[.06em] text-cyan desktop:text-[.94vw]">{name}</dt>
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
            <div className="flex flex-col gap-[2.05vw] border-t border-black/10 pt-[5.13vw] desktop:gap-[.52vw] desktop:pt-[1.46vw]">
              <dt className="text-[3.59vw] leading-[1.4] font-bold tracking-[.06em] text-cyan desktop:text-[.94vw]">{profileSkills.tools.name}</dt>
              <dd className="min-w-0 ps-[3.08vw] desktop:ps-[.83vw]">
                <table className="w-full text-left text-[3.08vw] leading-[1.6] desktop:text-[length:inherit]">
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">{skills.tools.tool}</th>
                      <th scope="col">{skills.tools.usage}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profileSkills.tools.items.map((item) => (
                      <tr
                        key={item.id}
                        className="align-baseline"
                      >
                        <th
                          className="py-[1.03vw] pe-[3.08vw] font-semibold whitespace-nowrap desktop:py-[.31vw] desktop:pe-[1.67vw]"
                          scope="row"
                        >
                          {item.name}
                        </th>
                        <td className="w-full py-[1.03vw] desktop:py-[.31vw]">{skills.tools.usages[item.id]}</td>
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
