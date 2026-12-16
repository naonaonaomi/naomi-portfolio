import { MdOutlineAutoAwesome, MdOutlineBrush, MdOutlineCode, MdOutlineDescription, MdOutlineImageSearch, MdOutlineTune } from "react-icons/md";
import workProcess from "@/lib/i18n/dictionaries/work-documents/3_process";
import type { ProcessIcon } from "@/lib/i18n/dictionaries/work-documents/types";

// 工程のカードの見出しに付けるアイコン
const processIcons: Record<ProcessIcon, typeof MdOutlineDescription> = {
  brief:    MdOutlineDescription,
  research: MdOutlineImageSearch,
  idea:     MdOutlineAutoAwesome,
  draft:    MdOutlineBrush,
  adjust:   MdOutlineTune,
  code:     MdOutlineCode,
};

// 「制作プロセス」のタブの中身。工程を上から順に、線でつないで出す
export default function WorkProcess() {
  return (
    <ol className="py-[8.21vw] desktop:py-[2.5vw]">
      {workProcess.steps.map((step) => (
        <li
          key={step.label}
          className="group grid grid-cols-[3.59vw_1fr] gap-x-[3.59vw] desktop:grid-cols-[max(10px,.83vw)_1fr] desktop:gap-x-[1.46vw]"
        >
          {/* 目印と線 */}
          <div
            className="flex flex-col items-center pt-[.36vw] desktop:pt-[.15vw]"
            aria-hidden="true"
          >
            <span className="h-[3.59vw] w-[3.59vw] flex-none rounded-full border-[length:var(--line-2)] border-cyan bg-white desktop:h-[max(10px,.83vw)] desktop:w-[max(10px,.83vw)]" />
            <span className="w-px flex-1 bg-black/10 group-last:hidden" />
          </div>

          {/* 工程 */}
          <div className="pb-[10.26vw] group-last:pb-0 desktop:pb-[2.92vw]">
            <h4 className="flex items-baseline gap-[2.05vw] text-[3.59vw] leading-[1.2] font-bold text-cyan desktop:gap-[.52vw] desktop:text-[max(15px,1.04vw)]">
              <span className="flex-none text-[3.08vw] tracking-[.08em] desktop:text-[max(12px,.83vw)]">{step.label}</span>
              {step.title}
            </h4>

            {/* 説明 */}
            <div
              className={`mt-[4.62vw] grid gap-[4.1vw]
                desktop:mt-[1.25vw] desktop:gap-[1.46vw] desktop:ps-[2.08vw] ${step.details.length === 3 ? "desktop:grid-cols-3" : "desktop:grid-cols-2"}`}
            >
              {step.details.map((detail, index) => {
                if ("badges" in detail) {
                  return (
                    <ul
                      key={index}
                      className="flex flex-wrap gap-[2.56vw] desktop:col-span-full desktop:gap-[.83vw]"
                    >
                      {detail.badges.map((badge) => (
                        <li
                          key={badge}
                          className="rounded-full bg-gray-2 px-[4.1vw] py-[1.03vw] leading-[1.6] desktop:px-[1.25vw] desktop:py-[.31vw]"
                        >
                          {badge}
                        </li>
                      ))}
                    </ul>
                  );
                }

                const Icon = processIcons[detail.card.icon];

                return (
                  <div
                    key={index}
                    className="overflow-hidden rounded-[2.05vw] border border-black/10 bg-white desktop:rounded-[.63vw]"
                  >
                    {/* カードの見出し */}
                    <p className="flex items-center gap-[2.05vw] bg-gray-2 px-[4.1vw] py-[2.56vw] leading-[1.6] font-semibold desktop:gap-[.52vw] desktop:px-[1.25vw] desktop:py-[.73vw]">
                      <Icon
                        className="h-[5.13vw] w-[5.13vw] flex-none text-cyan desktop:h-[max(16px,1.25vw)] desktop:w-[max(16px,1.25vw)]"
                        aria-hidden="true"
                      />
                      {detail.card.name}
                    </p>

                    <p className="px-[4.1vw] py-[4.1vw] whitespace-pre-line desktop:px-[1.25vw] desktop:py-[1.25vw]">{detail.lines.join("\n")}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
