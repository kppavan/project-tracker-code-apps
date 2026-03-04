import { useState } from "react";
import { CreateProjectForm } from "../components/CreateProjectForm";
import { ProjectList } from "../components/ProjectList";
import { Card, CardHeader } from "@fluentui/react-components";

interface Props {
  selectedProjectId: string | null;
  onProjectSelect: (projectId: string) => void;
}

export function ProjectsSideBar({ selectedProjectId, onProjectSelect }: Props) {
  const [refreshKey, setRefreshkey] = useState(0);

  const refreshProjects = () => {
    setRefreshkey((prev) => prev + 1);
  };
  return (
    <div
      style={{
        width: "320px",
        borderRight: "1px solid #ddd",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        height: "100%",
        minHeight: 0,
      }}
    >
      <Card>
        <CardHeader header="Create Project" />
        <CreateProjectForm onProjectCreated={refreshProjects} />
      </Card>
      <Card
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardHeader header="Projects" />
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
          <ProjectList
            refreshKey={refreshKey}
            selectedProjectId={selectedProjectId}
            onProjectSelect={onProjectSelect}
          />
        </div>
      </Card>
    </div>
  );
}
