import BasicPart from "@/components/work/202612_eclipse/documents/common/BasicPart";
import Topic from "@/components/work/202612_eclipse/documents/common/Topic";
import designPoints from "@/lib/content/202612_eclipse/work-documents/4_design-points";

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
