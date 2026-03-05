import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const expedientes = [
  {
    id: "1",
    nombre: "Carlos Méndez",
    telefono: "55 1234 5678",
    correo: "carlos@example.com",
    primaryOperation: "OP-1001",
    stage: 3
  },
  {
    id: "2",
    nombre: "Laura Pérez",
    telefono: "55 9988 1122",
    correo: "laura@example.com",
    primaryOperation: "OP-1002",
    stage: 2
  }
];

export default function ExpedientesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Expedientes</h1>
          <p className="text-sm text-muted-foreground">Seguimiento de clientes y operaciones principales.</p>
        </div>
        <Button asChild>
          <Link href="/expedientes/new">Nuevo expediente</Link>
        </Button>
      </div>
      <div className="grid gap-4">
        {expedientes.map((item) => (
          <Link key={item.id} href={`/expedientes/${item.id}`}>
            <Card className="hover:border-primary">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{item.nombre}</CardTitle>
                  <p className="text-sm text-muted-foreground">{item.telefono} · {item.correo}</p>
                </div>
                <Badge>Etapa {item.stage}</Badge>
              </CardHeader>
              <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Operación principal: {item.primaryOperation}</span>
                <span>Ver detalle →</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
