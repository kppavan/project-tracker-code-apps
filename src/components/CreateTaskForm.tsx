import { Button, Checkbox, Field, Input } from "@fluentui/react-components";
import { useState } from "react";
import { Pcodes_tasksService } from "../generated";

interface Props {
  projectId: string;
}

export function CreateTaskForm({ projectId }: Props) {
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [completed, setCompleted] = useState(false);

  const createTask = async () => {
    const newTask: any = {
      pcodes_taskname: taskName,
      pcodes_duedate: dueDate,
      pcodes_completed: completed,
      "pcodes_ProjectID@odata.bind": `/pcodes_projects(${projectId})`,
    };

    try {
      const result = await Pcodes_tasksService.create(newTask);

      console.log(result);
      setTaskName("");
      setDueDate("");
      setCompleted(false);
    } catch (err) {
      console.error("Failed to create task", err);
    }
  };
  return (
    <div>
      <h3>Create Task</h3>
      <Field label="Task Name">
        <Input
          value={taskName}
          placeholder="Sample Task"
          onChange={(e) => setTaskName(e.target.value)}
        ></Input>
      </Field>
      <Field label="Due Date">
        <Input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        ></Input>
      </Field>
      <Field label="Completed">
        <Checkbox
          checked={completed}
          label={completed ? "Yes" : "No"}
          onChange={(ev, data) => setCompleted(!!data.checked)}
        />
      </Field>
      <Button appearance="primary" onClick={createTask}>
        Create
      </Button>
    </div>
  );
}
