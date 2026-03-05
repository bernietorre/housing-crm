import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UsersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Usuarios</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Administra usuarios y asesores (solo superuser).
      </CardContent>
    </Card>
  );
}
