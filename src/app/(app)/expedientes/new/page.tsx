"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const schema = z.object({
  nombre: z.string().min(3),
  telefono: z.string().min(6),
  correo: z.string().email(),
  rfc: z.string().min(10),
  monto: z.string().min(1)
});

type FormValues = z.infer<typeof schema>;

export default function NewExpedientePage() {
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nuevo expediente + operación</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium">Nombre completo</label>
            <Input {...form.register("nombre")} />
          </div>
          <div>
            <label className="text-sm font-medium">Teléfono</label>
            <Input {...form.register("telefono")} />
          </div>
          <div>
            <label className="text-sm font-medium">Correo</label>
            <Input type="email" {...form.register("correo")} />
          </div>
          <div>
            <label className="text-sm font-medium">RFC</label>
            <Input {...form.register("rfc")} />
          </div>
          <div>
            <label className="text-sm font-medium">Monto solicitado</label>
            <Input {...form.register("monto")} />
          </div>
          <div className="flex items-end">
            <Button type="submit">Crear expediente</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
