import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stages = [
  "Prospección",
  "Corridas financieras",
  "Integración de expediente",
  "Autorización",
  "Avalúo",
  "Formalización y firma",
  "Cobro"
];

export default function OperacionWizardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Operación OP-1001 · Etapa 3</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {stages.map((stage, index) => (
                <Badge key={stage} variant={index === 2 ? "default" : "outline"}>
                  {index + 1}. {stage}
                </Badge>
              ))}
            </div>
            <div className="rounded-md border p-4">
              <h3 className="font-medium">Checklist de la etapa</h3>
              <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-muted-foreground">
                <li>INE vigente</li>
                <li>Comprobantes de ingresos</li>
                <li>Estados de cuenta</li>
              </ul>
            </div>
            <div className="flex gap-2">
              <Button>Guardar y continuar</Button>
              <Button variant="outline">Cambiar etapa</Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div>12/06 · Etapa actualizada a Integración</div>
          <div>11/06 · Nota: cliente envió documentos</div>
          <div>10/06 · Tarea completada: validar ingresos</div>
        </CardContent>
      </Card>
    </div>
  );
}
