import { Card, CardHeader } from "@fluentui/react-components";

interface Props {
  projectId: string;
}

export function TaskHeader({ projectId }: Props) {
  return (
    <Card>
      <CardHeader
        header="Tasks"
        description={`Project ID: ${projectId}`}
      ></CardHeader>
    </Card>
  );
}
