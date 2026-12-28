import { MdOutlinePersonAddAlt, MdOutlineSportsEsports } from "react-icons/md";
import BasicPart from "@/components/work/202612_eclipse/documents/common/BasicPart";
import Topic from "@/components/work/202612_eclipse/documents/common/Topic";
import projectOverview from "@/lib/content/202612_eclipse/work-documents/1_project";
import type { PersonaIcon, ProjectPart } from "@/lib/content/202612_eclipse/work-documents/types";

// ターゲットのカードの見出しに付けるアイコン
const personaIcons: Record<PersonaIcon, typeof MdOutlineSportsEsports> = {
  fan:      MdOutlineSportsEsports,
  newcomer: MdOutlinePersonAddAlt,
};

// 本文のひとかたまりを、種類に合わせた形で出す
function ProjectPartView({ part }: {
  part: ProjectPart;
}) {
  if (part.kind === "goals") {
    return (
      <div>
        <p className="font-semibold text-cyan">{part.lead}</p>

        {/* 目標 */}
        <ul className="mt-[3.08vw] grid grid-cols-2 gap-[3.08vw] desktop:mt-[.83vw] desktop:grid-cols-4 desktop:gap-[1.04vw]">
          {part.items.map((item, index) => (
            <li
              key={index}
              className="rounded-[2.05vw] bg-gray-2 px-[4.1vw] py-[3.59vw] leading-[1.6] desktop:rounded-[.63vw] desktop:px-[1.04vw] desktop:py-[1.04vw]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (part.kind === "personas") {
    return (
      <ul className="grid gap-[4.1vw] desktop:grid-cols-2 desktop:gap-[1.46vw]">
        {part.items.map((item) => {
          const Icon = personaIcons[item.icon];

          return (
            <li
              key={item.tag}
              className="overflow-hidden rounded-[2.05vw] border border-black/10 bg-white desktop:rounded-[.63vw]"
            >
              {/* 区分と、どんな人か */}
              <div className="flex items-center gap-[3.08vw] bg-gray-2 px-[4.1vw] py-[3.59vw] leading-[1.6] desktop:gap-[.83vw] desktop:px-[1.25vw] desktop:py-[1.04vw]">
                <Icon
                  className="h-[7.18vw] w-[7.18vw] flex-none desktop:h-[1.88vw] desktop:w-[1.88vw]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[3.08vw] font-semibold tracking-[.08em] text-cyan desktop:text-[.83vw]">{item.tag}</p>
                  <p className="mt-[1.03vw] font-semibold desktop:mt-[.21vw]">{item.name}</p>
                </div>
              </div>

              {/* 求めていること */}
              <div className="px-[4.1vw] py-[4.1vw] desktop:px-[1.25vw] desktop:py-[1.25vw]">
                <BasicPart part={{ kind: "list", items: item.needs }} />
              </div>
            </li>
          );
        })}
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
