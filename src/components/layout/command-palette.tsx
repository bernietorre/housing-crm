"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const quickActions = [
  { label: "Nuevo expediente", href: "/expedientes/new" },
  { label: "Nueva tarea", href: "/expedientes?newTask=true" },
  { label: "Nueva nota", href: "/expedientes?newNote=true" }
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <Card className="w-full max-w-xl space-y-4 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Buscar en MUTTUO CRM</h2>
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
            Cerrar
          </Button>
        </div>
        <Input
          placeholder="Buscar expediente, operación o acción"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="space-y-2 text-sm">
          <div className="text-xs uppercase text-muted-foreground">Acciones rápidas</div>
          <div className="grid gap-2">
            {quickActions
              .filter((action) => action.label.toLowerCase().includes(query.toLowerCase()))
              .map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="rounded-md border px-3 py-2 hover:bg-muted"
                  onClick={() => setOpen(false)}
                >
                  {action.label}
                </Link>
              ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
