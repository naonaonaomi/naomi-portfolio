import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// プロフィール
export default function Profile({ dict }: {
  dict: Pick<Dictionary, "home">;
}) {
  return (
    <section
      id="profile"
      className="px-[var(--gutter)] pb-[16.41vw] desktop:pb-[6.25vw]"
    >
      <SectionHeading title="Profile" />

      <div className="mt-[8.21vw] desktop:mt-[2.5vw] desktop:grid desktop:grid-cols-12 desktop:items-start desktop:gap-x-[1.67vw]">
        {/* 猫のいる窓 */}
        <div className="relative h-[30.51vw] w-[24.1vw] overflow-hidden rounded-t-[12.05vw] bg-beige desktop:col-span-2 desktop:h-[12.19vw] desktop:w-[8.33vw] desktop:rounded-t-[4.17vw]">
          <Image
            src="/cat.png"
            alt=""
            width={1280}
            height={960}
            sizes="(min-width: 761px) 12vw, 35vw"
            className="absolute -bottom-[.87vw] -left-[4.1vw] w-[34.1vw] max-w-none origin-bottom animate-[sway_2.6s_ease-in-out_infinite] motion-reduce:animate-none
              desktop:-bottom-[.31vw] desktop:-left-[1.35vw] desktop:w-[11.77vw]"
          />
        </div>

        {/* プロフィールの項目 */}
        <dl className="mt-[8.21vw] border-b border-black/20 desktop:col-span-9 desktop:col-start-4 desktop:mt-0">
          {dict.home.profile.map((item) => (
            <div
              key={item.heading}
              className="border-t border-black/20 py-[5.13vw] desktop:flex desktop:gap-[1.67vw] desktop:py-[1.67vw]"
            >
              <dt className="text-[4.1vw] leading-[1.6] font-semibold desktop:w-[14.58vw] desktop:flex-none desktop:text-[max(14px,1.25vw)]">{item.heading}</dt>
              <dd className="mt-[2.05vw] text-[3.85vw] leading-[1.9] desktop:mt-0 desktop:text-[max(13px,1.04vw)]">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
