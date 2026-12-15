import DesignConcept from "@/components/home/documents/DesignConcept";
import DesignPoints from "@/components/home/documents/DesignPoints";
import DocumentTabs from "@/components/home/documents/DocumentTabs";
import GameOverview from "@/components/home/documents/GameOverview";
import ProjectOverview from "@/components/home/documents/ProjectOverview";
import SiteOverview from "@/components/home/documents/SiteOverview";
import WorkProcess from "@/components/home/documents/WorkProcess";
import projectOverview from "@/lib/i18n/dictionaries/work-documents/1_project";
import designConcept from "@/lib/i18n/dictionaries/work-documents/2_design-concept";
import workProcess from "@/lib/i18n/dictionaries/work-documents/3_process";
import designPoints from "@/lib/i18n/dictionaries/work-documents/4_design-points";
import siteOverview from "@/lib/i18n/dictionaries/work-documents/5_site";
import gameOverview from "@/lib/i18n/dictionaries/work-documents/6_game";

// 作品の制作資料。タブの名前と中身を、並び順にまとめて渡す
export default function Documents({ label }: {
  label: string; // 読み上げ用の名前
}) {
  return (
    <DocumentTabs
      tabs={[
        { name: projectOverview.name, content: <ProjectOverview /> },
        { name: designConcept.name,   content: <DesignConcept /> },
        { name: workProcess.name,     content: <WorkProcess /> },
        { name: designPoints.name,    content: <DesignPoints /> },
        { name: siteOverview.name,    content: <SiteOverview /> },
        { name: gameOverview.name,    content: <GameOverview /> },
      ]}
      label={label}
    />
  );
}
