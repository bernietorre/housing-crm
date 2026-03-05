import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const columns = [
  {
    stage: 1,
    name: "Prospección",
    items: [{ id: "1", label: "Carlos Méndez · OP-1001" }]
  },
  {
    stage: 2,
    name: "Corridas",
    items: [{ id: "2", label: "Laura Pérez · OP-1002" }]
  },
  {
    stage: 3,
    name: "Integración",
    items: [{ id: "3", label: "Jorge Ruiz · OP-1003" }]
  }
];

export default function PipelinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pipeline</h1>
        <p className="text-sm text-muted-foreground">Vista kanban con operaciones principales.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((column) => (
          <Card key={column.stage}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">{column.name}</CardTitle>
              <Badge variant="secondary">{column.items.length}</Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              {column.items.map((item) => (
                <Link key={item.id} href={`/operaciones/${item.id}`} className="block rounded-md border p-3 hover:bg-muted">
                  {item.label}
                </Link>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
