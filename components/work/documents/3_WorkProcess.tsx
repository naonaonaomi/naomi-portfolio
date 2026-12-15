import BasicPart from "@/components/work/documents/common/BasicPart";
import Topic from "@/components/work/documents/common/Topic";
import workProcess from "@/lib/i18n/dictionaries/work-documents/3_process";

// 「制作プロセス」のタブの中身
export default function WorkProcess() {
  return (
    <>
      {workProcess.topics.map((topic) => (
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
