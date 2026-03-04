import { useEffect, useState } from "react";
import { Pcodes_tasksService } from "../generated";
import type { Pcodes_tasks } from "../generated/models/Pcodes_tasksModel";
import {
  Badge,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Text,
} from "@fluentui/react-components";
import dayjs from "dayjs";

interface Props {
  projectId: string;
  refreshKey?: number;
}
export function TaskList({ projectId, refreshKey = 0 }: Props) {
  const [taskList, setTaskList] = useState<Pcodes_tasks[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setIsLoading(true);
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
      } finally {
        setIsLoading(false);
      }
    };
    fetchTasks();
  }, [projectId, refreshKey]);

  if (isLoading) {
    return (
      <div style={{ padding: "16px" }}>
        <Spinner label="Loading tasks..." />
      </div>
    );
  }

  if (!taskList.length) {
    return (
      <div style={{ padding: "16px" }} className="app-empty-state">
        <Text>No tasks exist for this project yet.</Text>
      </div>
    );
  }

  return (
    <Table aria-label="Tasks table" className="app-data-table">
      <TableHeader>
        <TableRow>
          <TableHeaderCell className="app-table-header-cell">
            Task Name
          </TableHeaderCell>
          <TableHeaderCell className="app-table-header-cell">
            Due Date
          </TableHeaderCell>
          <TableHeaderCell className="app-table-header-cell">
            Status
          </TableHeaderCell>
        </TableRow>
      </TableHeader>

      <TableBody>
        {taskList.map((task) => {
          const isDone = Boolean(task.pcodes_completed);
          return (
            <TableRow key={task.pcodes_taskid} className="app-table-row">
              <TableCell>{task.pcodes_taskname}</TableCell>
              <TableCell>
                {dayjs(task.pcodes_duedate).format("MM/DD/YYYY")}
              </TableCell>
              <TableCell>
                <Badge
                  appearance="tint"
                  color={isDone ? "success" : "warning"}
                >
                  {isDone ? "Completed" : "Pending"}
                </Badge>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
