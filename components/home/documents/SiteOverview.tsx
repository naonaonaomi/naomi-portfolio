import BasicPart from "@/components/home/documents/BasicPart";
import Topic from "@/components/home/documents/Topic";
import siteOverview from "@/lib/i18n/dictionaries/work-documents/5_site";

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
