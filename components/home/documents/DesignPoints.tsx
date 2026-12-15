import BasicPart from "@/components/home/documents/BasicPart";
import Topic from "@/components/home/documents/Topic";
import designPoints from "@/lib/i18n/dictionaries/work-documents/4_design-points";

// 「デザインの工夫」のタブの中身
export default function DesignPoints() {
  return (
    <>
      {designPoints.topics.map((topic) => (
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
