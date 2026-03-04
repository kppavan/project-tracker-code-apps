import { useState } from "react";
import { Pcodes_projectsService } from "../generated";
import { Button, Field, Input } from "@fluentui/react-components";

type props = {
  onProjectCreated: () => void;
};

export function CreateProjectForm({ onProjectCreated }: props) {
  const [name, setName] = useState("");
  const [budget, setBudget] = useState(0);
  const [startDate, setStartDate] = useState("");

  const createProject = async () => {
    const newProject: any = {
      pcodes_projectname: name,
      pcodes_budget: budget,
      pcodes_startdate: startDate,
    };

    try {
      const result = await Pcodes_projectsService.create(newProject);
      console.log(result);

      setName("");
      setBudget(0);
      setStartDate("");

      onProjectCreated();
    } catch (err) {
      console.error("Failed to create project", err);
    }
  };

  return (
    <div>
      <h3>Create Project</h3>
      <Field label="Project Name">
        <Input
          value={name}
          placeholder="Project name"
          onChange={(e) => setName(e.target.value)}
        ></Input>
      </Field>

      <Field label="Budget">
        <Input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
        />
      </Field>

      <Field label="Start Date">
        <Input
          type="date"
          value={startDate}
          onChange={(e) => {
            setStartDate(e.target.value);
          }}
        ></Input>
      </Field>
      <Button appearance="primary" onClick={createProject}>
        Create Project
      </Button>
    </div>
  );
}
