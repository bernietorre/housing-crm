import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BanksPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bancos</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Administra bancos y productos (solo superuser).
      </CardContent>
    </Card>
  );
}
