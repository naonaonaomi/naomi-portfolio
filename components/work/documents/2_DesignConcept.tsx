import { MdOutlineDeveloperBoard, MdOutlineMonitor, MdOutlinePrecisionManufacturing } from "react-icons/md";
import BasicPart from "@/components/work/documents/common/BasicPart";
import Topic from "@/components/work/documents/common/Topic";
import { sampleFonts } from "@/lib/fonts";
import designConcept from "@/lib/i18n/dictionaries/work-documents/2_design-concept";
import type { DesignPart, MotifIcon } from "@/lib/i18n/dictionaries/work-documents/types";

// モチーフのカードの見出しに付けるアイコン
const motifIcons: Record<MotifIcon, typeof MdOutlineMonitor> = {
  machine: MdOutlinePrecisionManufacturing,
  monitor: MdOutlineMonitor,
  circuit: MdOutlineDeveloperBoard,
};

// 暗い色か。上に重ねる文字を白にするかどうかを決める
function isDarkColor(code: string) {
  const [red, green, blue] = [1, 3, 5].map((start) => parseInt(code.slice(start, start + 2), 16));

  return red * .299 + green * .587 + blue * .114 < 128;
}

// 本文のひとかたまりを、種類に合わせた形で出す
function DesignPartView({ part }: {
  part: DesignPart;
}) {
  if (part.kind === "keywords") {
    return (
      <ul className="flex flex-wrap gap-[2.56vw] desktop:gap-[.83vw]">
        {part.items.map((item, index) => (
          <li
            key={index}
            className="rounded-full bg-gray-2 px-[4.1vw] py-[1.03vw] leading-[1.6] desktop:px-[1.25vw] desktop:py-[.31vw]"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  if (part.kind === "motifs") {
    return (
      <ul className="grid gap-[4.1vw] desktop:grid-cols-3 desktop:gap-[1.46vw]">
        {part.items.map((item) => {
          const Icon = motifIcons[item.icon];

          return (
            <li
              key={item.name}
              className="overflow-hidden rounded-[2.05vw] border border-black/10 bg-white desktop:rounded-[.63vw]"
            >
              {/* モチーフの名前 */}
              <p className="flex items-center gap-[2.05vw] bg-gray-2 px-[4.1vw] py-[2.56vw] leading-[1.6] font-semibold desktop:gap-[.52vw] desktop:px-[1.25vw] desktop:py-[.73vw]">
                <Icon
                  className="h-[5.13vw] w-[5.13vw] flex-none text-cyan desktop:h-[max(16px,1.25vw)] desktop:w-[max(16px,1.25vw)]"
                  aria-hidden="true"
                />
                {item.name}
              </p>

              {/* モチーフを表す形 */}
              <div className="px-[4.1vw] py-[4.1vw] desktop:px-[1.25vw] desktop:py-[1.25vw]">
                <BasicPart part={{ kind: "list", items: item.shapes }} />
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  if (part.kind === "colors") {
    return (
      <ul
        className="-mx-[var(--gutter)] flex snap-x scroll-px-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]
          desktop:mx-0 desktop:grid desktop:grid-cols-4 desktop:overflow-visible desktop:px-0"
      >
        {part.items.map((item) => (
          <li
            key={item.code}
            className="w-[51.28vw] flex-none snap-start overflow-hidden border-y border-s border-black/10 bg-white first:rounded-s-[2.05vw] last:rounded-e-[2.05vw] last:border-e
              desktop:w-auto desktop:first:rounded-s-[.63vw] desktop:last:rounded-e-[.63vw]"
          >
            {/* 色見本と、その上のカラーコード */}
            <span
              className={`flex h-[20.51vw] flex-col items-center justify-center border-b border-black/20 leading-[1.5] desktop:h-[5.21vw] ${isDarkColor(item.code) ? "text-white" : "text-black"}`}
              style={{ backgroundColor: item.code }}
            >
              <span className="font-semibold tracking-[.04em]">{item.code}</span>
              <span>{item.name}</span>
            </span>

            {/* 選んだ理由 */}
            <span className="block px-[4.1vw] py-[3.08vw] leading-[1.8] desktop:px-[1.04vw] desktop:py-[.83vw]">{item.reason}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (part.kind === "fonts") {
    return (
      <ul
        className="-mx-[var(--gutter)] flex snap-x scroll-px-[var(--gutter)] gap-[3.08vw] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]
          desktop:mx-0 desktop:grid desktop:grid-cols-2 desktop:gap-[1.46vw] desktop:overflow-visible desktop:px-0"
      >
        {part.items.map((item, index) => (
          <li
            key={index}
            className="flex w-[71.79vw] flex-none snap-start flex-col overflow-hidden rounded-[2.05vw] border border-black/10 bg-gray-2
              desktop:row-span-2 desktop:grid desktop:w-auto desktop:grid-rows-subgrid desktop:gap-y-0 desktop:rounded-[.63vw]"
          >
            {/* 書体の名前と使用箇所。名前はその書体で出す */}
            <span className="flex flex-1 flex-col justify-center px-[4.1vw] py-[5.13vw] leading-[1.4] desktop:px-[1.04vw] desktop:py-[1.46vw]">
              {item.names.map((name) => (
                <span
                  key={name.font}
                  className={`block text-[6.15vw] desktop:text-[max(18px,1.67vw)] ${sampleFonts[name.font]}`}
                >
                  {name.text}
                </span>
              ))}
              <span className="mt-[1.54vw] block text-cyan desktop:mt-[.42vw]">{item.usage}</span>
            </span>

            {/* 選んだ理由 */}
            <span className="block bg-white px-[4.1vw] py-[3.08vw] leading-[1.8] desktop:px-[1.04vw] desktop:py-[.83vw]">{item.reason}</span>
          </li>
        ))}
      </ul>
    );
  }

  return <BasicPart part={part} />;
}

// 「デザインコンセプト」のタブの中身
export default function DesignConcept() {
  return (
    <>
      {designConcept.topics.map((topic) => (
        <Topic
          key={topic.label}
          label={topic.label}
        >
          {topic.parts.map((part, index) => (
            <DesignPartView
              key={index}
              part={part}
            />
          ))}
        </Topic>
      ))}
    </>
  );
}
