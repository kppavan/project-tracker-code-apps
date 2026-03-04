import { CreateTaskForm } from "./CreateTaskForm";
import { TaskHeader } from "./TaskHeader";
import { TaskList } from "./TaskList";

type Props = {
  projectId: string | null;
};

export function TaskWorkspace({ projectId }: Props) {
  if (!projectId) {
    return (
      <div style={{ flex: 1, padding: "20px" }}>
        <h2>Select a project to view tasks</h2>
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
        gap: "20px",
      }}
    >
      <TaskHeader projectId={projectId} />
      <TaskList projectId={projectId} />
      <CreateTaskForm projectId={projectId} />
    </div>
  );
}
