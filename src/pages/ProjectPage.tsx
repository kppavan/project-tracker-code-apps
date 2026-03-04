import { useState } from "react";
import { ProjectsSideBar } from "../components/ProjectsSideBar";
import { TaskWorkspace } from "../components/TaskWorkspace";

export function ProjectsPage() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
  };
  return (
    <div
      style={{
        display: "flex",
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      <ProjectsSideBar
        selectedProjectId={selectedProjectId}
        onProjectSelect={handleProjectSelect}
      ></ProjectsSideBar>
      <TaskWorkspace projectId={selectedProjectId} />
    </div>
  );
}
