import BasicPart from "@/components/home/documents/BasicPart";
import Topic from "@/components/home/documents/Topic";
import gameOverview from "@/lib/i18n/dictionaries/work-documents/6_game";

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
            <BasicPart
              key={index}
              part={part}
            />
          ))}
        </Topic>
      ))}
    </>
  );
}
