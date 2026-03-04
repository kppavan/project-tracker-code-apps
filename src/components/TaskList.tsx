import { useEffect, useState } from "react";
import { Pcodes_tasksService } from "../generated";
import type { Pcodes_tasks } from "../generated/models/Pcodes_tasksModel";
import {
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from "@fluentui/react-components";
import dayjs from "dayjs";

interface Props {
  projectId: string;
}
export function TaskList({ projectId }: Props) {
  const [taskList, setTaskList] = useState<Pcodes_tasks[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const result = await Pcodes_tasksService.getAll({
          select: [
            "pcodes_taskid",
            "pcodes_taskname",
            "pcodes_duedate",
            "pcodes_completed",
          ],
          filter: `_pcodes_projectid_value eq '${projectId}'`,
        });
        if (result.data) {
          setTaskList(result.data);
        }
      } catch (error) {
        console.error("Failed to load projects", error);
      }
    };
    fetchTasks();
  }, [projectId]);
  return (
    <div>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Task Name</TableHeaderCell>
          <TableHeaderCell>Due Date</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
        </TableRow>
      </TableHeader>

      <TableBody>
        {taskList.map((task) => {
          return (
            <TableRow key={task.pcodes_taskid}>
              <TableCell>{task.pcodes_taskname}</TableCell>
              <TableCell>
                {dayjs(task.pcodes_duedate).format("MM/DD/YYYY")}
              </TableCell>
              <TableCell>
                {task.pcodes_completed ? "Completed" : "Pending"}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </div>
  );
}
