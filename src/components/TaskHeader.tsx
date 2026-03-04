import { Card, CardHeader } from "@fluentui/react-components";

interface Props {
  projectId: string;
}

export function TaskHeader({ projectId }: Props) {
  return (
    <Card className="app-highlight-card">
      <CardHeader
        header="Tasks"
        description={`Project ID: ${projectId}`}
      ></CardHeader>
    </Card>
  );
}
