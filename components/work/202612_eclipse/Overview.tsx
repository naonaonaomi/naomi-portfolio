import Links from "@/components/work/common/Links";
import Notices from "@/components/work/common/Notices";
import work from "@/lib/content/202612_eclipse/eclipse";

// 作品の概要。制作情報、リンク、注意書きをまとめたカード
export default function Overview() {
  // 制作情報
  const facts = [
    { term: work.meta.period,      value: work.meta.periodValue },
    { term: work.meta.role,        value: work.meta.roleValue },
    { term: work.meta.environment, value: work.meta.environmentValue },
  ];

  return (
    <section
      className="flex flex-col gap-[5.13vw] rounded-[8.21vw] border border-black/10 bg-white p-[7.18vw] text-[3.85vw] leading-[1.8]
        desktop:gap-[1.46vw] desktop:rounded-[3.33vw] desktop:p-[2.71vw] desktop:text-[.94vw]"
      aria-label={work.overview}
    >
      {/* 制作情報 */}
      <dl className="flex flex-col gap-[4.1vw] desktop:gap-[1.04vw]">
        {facts.map(({ term, value }) => (
          <div
            key={term}
            className="flex flex-col gap-[1.03vw] desktop:flex-row desktop:items-baseline desktop:gap-[1.04vw]"
          >
            <dt className="text-[3.08vw] leading-[1.6] font-semibold text-cyan desktop:w-[5.21vw] desktop:flex-none desktop:text-[.83vw]">{term}</dt>
            <dd className="min-w-0 wrap-anywhere desktop:flex-1">{value}</dd>
          </div>
        ))}
      </dl>

      <Links />
      <Notices />
    </section>
  );
}
