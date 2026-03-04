import { useState } from "react";
import { Card, CardHeader, Text } from "@fluentui/react-components";
import { CreateTaskForm } from "./CreateTaskForm";
import { TaskHeader } from "./TaskHeader";
import { TaskList } from "./TaskList";

type Props = {
  projectId: string | null;
};

export function TaskWorkspace({ projectId }: Props) {
  const [taskRefreshKey, setTaskRefreshKey] = useState(0);

  const refreshTasks = () => {
    setTaskRefreshKey((prev) => prev + 1);
  };

  if (!projectId) {
    return (
      <div
        style={{
          flex: 1,
          padding: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Card>
          <CardHeader header="Tasks" />
          <Text>Select a project to view tasks.</Text>
        </Card>
      </div>
    );
  }

  return (
    <div
      style={{
        flex: 1,
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        minHeight: 0,
      }}
    >
      <TaskHeader projectId={projectId} />
      <Card
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          padding: "8px",
        }}
      >
        <TaskList projectId={projectId} refreshKey={taskRefreshKey} />
      </Card>
      <Card>
        <CardHeader header="Create Task" />
        <CreateTaskForm projectId={projectId} onTaskCreated={refreshTasks} />
      </Card>
    </div>
  );
}
