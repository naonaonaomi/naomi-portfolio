import BasicPart from "@/components/work/202612_eclipse/documents/common/BasicPart";
import Topic from "@/components/work/202612_eclipse/documents/common/Topic";
import gameOverview from "@/lib/content/202612_eclipse/work-documents/5_game";
import type { GamePart } from "@/lib/content/202612_eclipse/work-documents/types";

// 本文のひとかたまりを、種類に合わせた形で出す
function GamePartView({ part }: {
  part: GamePart;
}) {
  if (part.kind === "keywords") {
    return (
      <ul className="flex flex-wrap gap-[2.56vw] desktop:gap-[.83vw]">
        {part.items.map((item) => (
          <li
            key={item}
            className="rounded-full bg-gray-2 px-[4.1vw] py-[1.03vw] leading-[1.6] desktop:px-[1.25vw] desktop:py-[.31vw]"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return <BasicPart part={part} />;
}

// 「ゲーム概要」のタブの中身
export default function GameOverview() {
  return (
    <>
      {gameOverview.topics.map((topic) => (
        <Topic
          key={topic.label}
          label={topic.label}
        >
          {topic.parts.map((part, index) => (
            <GamePartView
              key={index}
              part={part}
            />
          ))}
        </Topic>
      ))}
    </>
  );
}
