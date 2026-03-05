import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const kpis = [
  { label: "Colocación del mes (MDP)", value: "$18.5", href: "/expedientes?metric=colocacion-mes" },
  { label: "Operaciones firmadas (mes)", value: "12", href: "/expedientes?metric=firmadas-mes" },
  { label: "Etapa 2 (Corridas)", value: "9", href: "/pipeline?stage=2" },
  { label: "Etapa 3 (Integración)", value: "7", href: "/pipeline?stage=3" }
];

const alerts = [
  {
    label: "Autorización por vencer",
    description: "Cliente X - Banco Y - vence 10/06",
    href: "/operaciones/1"
  },
  {
    label: "Avalúo retrasado",
    description: "Cliente Y - Valuador Z - SLA vencido",
    href: "/operaciones/2"
  },
  {
    label: "Firma próxima",
    description: "Cliente Z - Notaría 3 - 14/06",
    href: "/operaciones/3"
  },
  {
    label: "Tarea vencida",
    description: "Llamar al cliente - Responsable Ana",
    href: "/expedientes/1"
  }
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard operativo</h1>
        <p className="text-sm text-muted-foreground">
          Indicadores accionables y alertas prioritarias del pipeline hipotecario.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Link key={kpi.label} href={kpi.href}>
            <Card className="hover:border-primary">
              <CardHeader>
                <CardDescription>{kpi.label}</CardDescription>
                <CardTitle>{kpi.value}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Alertas</CardTitle>
          <CardDescription>Eventos que requieren atención inmediata.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {alerts.map((alert) => (
            <Link key={alert.label} href={alert.href} className="flex items-center justify-between rounded-md border p-3 hover:bg-muted">
              <div>
                <div className="font-medium">{alert.label}</div>
                <div className="text-sm text-muted-foreground">{alert.description}</div>
              </div>
              <Badge variant="secondary">Ver</Badge>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
