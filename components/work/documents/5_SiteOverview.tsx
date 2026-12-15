import { MdOutlineAccessibilityNew, MdOutlineDevices, MdOutlineSpeed, MdOutlineTravelExplore } from "react-icons/md";
import BasicPart from "@/components/work/documents/common/BasicPart";
import Topic from "@/components/work/documents/common/Topic";
import siteOverview from "@/lib/i18n/dictionaries/work-documents/5_site";
import type { FeatureIcon, SitePart } from "@/lib/i18n/dictionaries/work-documents/types";

// 「実装の工夫」のカードの見出しに付けるアイコン
const featureIcons: Record<FeatureIcon, typeof MdOutlineDevices> = {
  responsive:    MdOutlineDevices,
  speed:         MdOutlineSpeed,
  accessibility: MdOutlineAccessibilityNew,
  search:        MdOutlineTravelExplore,
};

// 本文のひとかたまりを、種類に合わせた形で出す
function SitePartView({ part }: {
  part: SitePart;
}) {
  if (part.kind === "pages") {
    return (
      <ul className="grid grid-cols-2 gap-[3.08vw] desktop:gap-[1.04vw]">
        {part.items.map((item) => (
          <li
            key={item.name}
            className="rounded-[2.05vw] bg-gray-2 px-[3.08vw] py-[3.59vw] leading-[1.6] first:col-span-2 desktop:rounded-[.63vw] desktop:px-[1.25vw] desktop:py-[1.04vw]"
          >
            <p className="font-semibold">{item.name}</p>

            {/* ページ内のセクション */}
            {item.sections && (
              <ul className="mt-[2.56vw] flex flex-wrap gap-[1.54vw] desktop:mt-[.63vw] desktop:gap-[.42vw]">
                {item.sections.map((section) => (
                  <li
                    key={section}
                    className="rounded-full bg-white px-[3.08vw] py-[.51vw] text-[3.08vw] tracking-[.04em] desktop:px-[.83vw] desktop:py-[.1vw] desktop:text-[max(10px,.73vw)]"
                  >
                    {section}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    );
  }

  if (part.kind === "stats") {
    return (
      <ul className="flex gap-[8.21vw] desktop:gap-[2.5vw]">
        {part.items.map((item) => (
          <li
            key={item.unit}
            className="flex items-baseline gap-[1.54vw] leading-[1.2] desktop:gap-[.42vw]"
          >
            <span className="text-[10.26vw] font-semibold tracking-[-.02em] desktop:text-[max(28px,2.5vw)]">{item.value}</span>
            <span className="text-cyan">{item.unit}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (part.kind === "features") {
    return (
      <ul className="grid gap-[4.1vw] desktop:grid-cols-2 desktop:gap-[1.46vw]">
        {part.items.map((item) => {
          const Icon = featureIcons[item.icon];

          return (
            <li
              key={item.title}
              className="overflow-hidden rounded-[2.05vw] border border-black/10 bg-white desktop:rounded-[.63vw]"
            >
              {/* 見出し */}
              <p className="flex items-center gap-[2.05vw] bg-gray-2 px-[4.1vw] py-[2.56vw] leading-[1.6] font-semibold desktop:gap-[.52vw] desktop:px-[1.25vw] desktop:py-[.73vw]">
                <Icon
                  className="h-[5.13vw] w-[5.13vw] flex-none text-cyan desktop:h-[max(16px,1.25vw)] desktop:w-[max(16px,1.25vw)]"
                  aria-hidden="true"
                />
                {item.title}
              </p>

              {/* 工夫した点 */}
              <div className="px-[4.1vw] py-[4.1vw] desktop:px-[1.25vw] desktop:py-[1.25vw]">
                <BasicPart part={{ kind: "list", items: item.points }} />
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  return <BasicPart part={part} />;
}

// 「サイト概要」のタブの中身
export default function SiteOverview() {
  return (
    <>
      {siteOverview.topics.map((topic) => (
        <Topic
          key={topic.label}
          label={topic.label}
        >
          {topic.parts.map((part, index) => (
            <SitePartView
              key={index}
              part={part}
            />
          ))}
        </Topic>
      ))}
    </>
  );
}
