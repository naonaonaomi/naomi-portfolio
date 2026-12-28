import ProjectOverview from "@/components/work/202612_eclipse/documents/1_ProjectOverview";
import DesignConcept from "@/components/work/202612_eclipse/documents/2_DesignConcept";
import WorkProcess from "@/components/work/202612_eclipse/documents/3_WorkProcess";
import DesignPoints from "@/components/work/202612_eclipse/documents/4_DesignPoints";
import GameOverview from "@/components/work/202612_eclipse/documents/5_GameOverview";
import DocumentTabs from "@/components/work/202612_eclipse/documents/common/DocumentTabs";
import projectOverview from "@/lib/content/202612_eclipse/work-documents/1_project";
import designConcept from "@/lib/content/202612_eclipse/work-documents/2_design-concept";
import workProcess from "@/lib/content/202612_eclipse/work-documents/3_process";
import designPoints from "@/lib/content/202612_eclipse/work-documents/4_design-points";
import gameOverview from "@/lib/content/202612_eclipse/work-documents/5_game";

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
        { name: gameOverview.name,    content: <GameOverview /> },
      ]}
      label={label}
    />
  );
}
