import BasicPart from "@/components/home/documents/BasicPart";
import Topic from "@/components/home/documents/Topic";
import projectOverview from "@/lib/i18n/dictionaries/work-documents/1_project";
import type { ProjectPart } from "@/lib/i18n/dictionaries/work-documents/types";

// 本文のひとかたまりを、種類に合わせた形で出す
function ProjectPartView({ part }: {
  part: ProjectPart;
}) {
  if (part.kind === "goals") {
    return (
      <div>
        <p className="font-semibold">{part.lead}</p>

        {/* 番号付きの目標 */}
        <ol className="mt-[3.08vw] grid grid-cols-2 gap-[3.08vw] desktop:mt-[.83vw] desktop:grid-cols-4 desktop:gap-[1.04vw]">
          {part.items.map((item, index) => (
            <li
              key={index}
              className="rounded-[2.05vw] border border-black/20 px-[4.1vw] py-[3.59vw] leading-[1.6] desktop:rounded-[.63vw] desktop:px-[1.04vw] desktop:py-[1.04vw]"
            >
              <span
                className="block text-[5.13vw] leading-[1.2] font-semibold tracking-[.04em] text-gray desktop:text-[max(16px,1.25vw)]"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-[1.54vw] block desktop:mt-[.42vw]">{item}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (part.kind === "personas") {
    return (
      <ul className="grid gap-[4.1vw] desktop:grid-cols-2 desktop:gap-[1.46vw]">
        {part.items.map((item) => (
          <li
            key={item.tag}
            className="overflow-hidden rounded-[2.05vw] border border-black/20 desktop:rounded-[.63vw]"
          >
            {/* 区分と、どんな人か */}
            <div className="bg-gray/15 px-[4.1vw] py-[3.59vw] leading-[1.6] desktop:px-[1.25vw] desktop:py-[1.04vw]">
              <p className="text-[3.08vw] font-semibold tracking-[.08em] text-gray desktop:text-[max(10px,.73vw)]">{item.tag}</p>
              <p className="mt-[1.03vw] font-semibold desktop:mt-[.21vw]">{item.name}</p>
            </div>

            {/* 求めていること */}
            <div className="px-[4.1vw] py-[4.1vw] desktop:px-[1.25vw] desktop:py-[1.25vw]">
              <BasicPart part={{ kind: "list", items: item.needs }} />
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return <BasicPart part={part} />;
}

// 「プロジェクト概要」のタブの中身
export default function ProjectOverview() {
  return (
    <>
      {projectOverview.topics.map((topic) => (
        <Topic
          key={topic.label}
          label={topic.label}
        >
          {topic.parts.map((part, index) => (
            <ProjectPartView
              key={index}
              part={part}
            />
          ))}
        </Topic>
      ))}
    </>
  );
}
