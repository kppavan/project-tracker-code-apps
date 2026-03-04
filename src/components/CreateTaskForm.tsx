import { Button, Checkbox, Field, Input } from "@fluentui/react-components";
import { useState } from "react";
import { Pcodes_tasksService } from "../generated";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import dayjs from "dayjs";

interface Props {
  projectId: string;
  onTaskCreated?: () => void;
}

export function CreateTaskForm({ projectId, onTaskCreated }: Props) {
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [completed, setCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createTask = async () => {
    if (!taskName.trim()) {
      return;
    }

    const newTask = {
      pcodes_taskname: taskName,
      pcodes_duedate: dueDate ? dayjs(dueDate).format("YYYY-MM-DD") : "",
      pcodes_completed: completed,
      "pcodes_ProjectID@odata.bind": `/pcodes_projects(${projectId})`,
    } as unknown as Parameters<typeof Pcodes_tasksService.create>[0];

    try {
      setIsSubmitting(true);
      const result = await Pcodes_tasksService.create(newTask);

      console.log(result);
      setTaskName("");
      setDueDate(null);
      setCompleted(false);
      onTaskCreated?.();
    } catch (err) {
      console.error("Failed to create task", err);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div>
      <Field label="Task Name">
        <Input
          value={taskName}
          placeholder="Sample Task"
          required
          onChange={(e) => setTaskName(e.target.value)}
        ></Input>
      </Field>
      <Field label="Due Date">
        <DatePicker
          value={dueDate}
          placeholder="Select due date"
          onSelectDate={(date) => setDueDate(date ?? null)}
        />
      </Field>
      <Field label="Completed">
        <Checkbox
          checked={completed}
          label={completed ? "Yes" : "No"}
          onChange={(_, data) => setCompleted(!!data.checked)}
        />
      </Field>
      <Button
        appearance="primary"
        onClick={createTask}
        disabled={isSubmitting}
        className="app-cta-btn"
      >
        Create
      </Button>
    </div>
  );
}
