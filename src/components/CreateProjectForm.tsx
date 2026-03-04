import { useState } from "react";
import { Pcodes_projectsService } from "../generated";
import { Button, Field, Input } from "@fluentui/react-components";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import dayjs from "dayjs";

type props = {
  onProjectCreated: () => void;
};

export function CreateProjectForm({ onProjectCreated }: props) {
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);

  const createProject = async () => {
    const newProject = {
      pcodes_projectname: name,
      pcodes_budget: budget ? Number(budget) : 0,
      pcodes_startdate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : "",
    } as unknown as Parameters<typeof Pcodes_projectsService.create>[0];

    try {
      const result = await Pcodes_projectsService.create(newProject);
      console.log(result);

      setName("");
      setBudget("");
      setStartDate(null);

      onProjectCreated();
    } catch (err) {
      console.error("Failed to create project", err);
    }
  };

  return (
    <div>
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
          placeholder="Budget amount"
          onChange={(e) => setBudget(e.target.value)}
        />
      </Field>

      <Field label="Start Date">
        <DatePicker
          value={startDate}
          placeholder="Select start date"
          onSelectDate={(date) => setStartDate(date ?? null)}
        />
      </Field>
      <Button appearance="primary" onClick={createProject} className="app-cta-btn">
        Create Project
      </Button>
    </div>
  );
}
