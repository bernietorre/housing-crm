import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OfficesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Oficinas</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Administra oficinas (solo superuser).
      </CardContent>
    </Card>
  );
}
