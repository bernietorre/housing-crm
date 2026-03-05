import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ExpedienteDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Expediente · Carlos Méndez</h1>
          <p className="text-sm text-muted-foreground">Teléfono 55 1234 5678 · carlos@example.com · RFC MEXC900101XX1</p>
        </div>
        <Button asChild>
          <Link href="/expedientes/new">Agregar operación</Link>
        </Button>
      </div>
      <Tabs defaultValue="operaciones">
        <TabsList>
          <TabsTrigger value="operaciones">Operaciones</TabsTrigger>
          <TabsTrigger value="timeline">Notas/Timeline</TabsTrigger>
          <TabsTrigger value="documentos">Documentos</TabsTrigger>
          <TabsTrigger value="tareas">Tareas</TabsTrigger>
        </TabsList>
        <TabsContent value="operaciones">
          <Card>
            <CardHeader>
              <CardTitle>Operaciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/operaciones/1" className="flex items-center justify-between rounded-md border p-3 hover:bg-muted">
                <div>
                  <div className="font-medium">OP-1001 · Banamex</div>
                  <div className="text-sm text-muted-foreground">Etapa 3 · $2.4M</div>
                </div>
                <span>Ver wizard →</span>
              </Link>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Notas y actividades</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">Sin notas registradas.</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="documentos">
          <Card>
            <CardHeader>
              <CardTitle>Documentos</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">Sin documentos cargados.</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="tareas">
          <Card>
            <CardHeader>
              <CardTitle>Tareas</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">Sin tareas pendientes.</CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
