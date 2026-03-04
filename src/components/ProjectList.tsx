import { useState, useEffect } from "react";
import { Pcodes_projectsService } from "../generated";
import type { Pcodes_projects } from "../generated/models/Pcodes_projectsModel";
import {
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await Pcodes_projectsService.getAll({
          select: [
            "pcodes_projectid",
            "pcodes_budget",
            "pcodes_projectname",
            "pcodes_startdate",
          ],
        });
        if (result.data) {
          setProjects(result.data);
        }
      } catch (err) {
        console.error("Failed to load projects", err);
      }
    };

    fetchData();
  }, [refreshKey]);

  return (
    <>
      <h2>Projects</h2>

      <TableHeader>
        <TableRow>
          <TableHeaderCell>Project Name</TableHeaderCell>
          <TableHeaderCell>Budget</TableHeaderCell>
          <TableHeaderCell>Start Date</TableHeaderCell>
        </TableRow>
      </TableHeader>

      <TableBody>
        {projects.map((project) => {
          const isSelected = project.pcodes_projectid === selectedProjectId;
          return (
            <TableRow
              key={project.pcodes_projectid}
              onClick={() => onProjectSelect(project.pcodes_projectid)}
              style={{
                cursor: "pointer",
                backgroundColor: isSelected ? "#f3f2f1" : "transparent",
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
    </>
  );
}
