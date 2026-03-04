import { useState, useEffect } from "react";
import { Pcodes_projectsService } from "../generated";
import type { Pcodes_projects } from "../generated/models/Pcodes_projectsModel";
import {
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

type props = {
  refreshKey: number;
  selectedProjectId: string | null;
  onProjectSelect: (projectId: string) => void;
};
export function ProjectList({
  refreshKey,
  selectedProjectId,
  onProjectSelect,
}: props) {
  const [projects, setProjects] = useState<Pcodes_projects[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const result = await Pcodes_projectsService.getAll({
          select: [
            "pcodes_projectid",
            "pcodes_budget",
            "pcodes_projectname",
            "pcodes_startdate",
          ],
          orderBy: ["createdon desc"],
        });
        if (result.data) {
          setProjects(result.data);
        }
      } catch (err) {
        console.error("Failed to load projects", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [refreshKey]);

  if (isLoading) {
    return <Spinner label="Loading projects..." />;
  }

  if (!projects.length) {
    return <Text className="app-empty-state">No projects found.</Text>;
  }

  return (
    <Table aria-label="Projects table" className="app-data-table">
      <TableHeader>
        <TableRow>
          <TableHeaderCell className="app-table-header-cell">
            Project Name
          </TableHeaderCell>
          <TableHeaderCell className="app-table-header-cell">
            Budget
          </TableHeaderCell>
          <TableHeaderCell className="app-table-header-cell">
            Start Date
          </TableHeaderCell>
        </TableRow>
      </TableHeader>

      <TableBody>
        {projects.map((project) => {
          const isSelected = project.pcodes_projectid === selectedProjectId;
          return (
            <TableRow
              key={project.pcodes_projectid}
              onClick={() => onProjectSelect(project.pcodes_projectid)}
              className="app-table-row"
              style={{
                cursor: "pointer",
                backgroundColor: isSelected ? "#e8f2ff" : "transparent",
                borderLeft: isSelected
                  ? "3px solid #0f6cbd"
                  : "3px solid transparent",
              }}
            >
              <TableCell>{project.pcodes_projectname}</TableCell>
              <TableCell>{project.pcodes_budget}</TableCell>
              <TableCell>
                {dayjs(project.pcodes_startdate).format("MM/DD/YYYY")}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
