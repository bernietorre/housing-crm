"use client";

import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Topbar() {
  const { data } = useSession();
  const [query, setQuery] = useState("");

  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      <div className="flex w-full max-w-xl items-center gap-2">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar expediente, teléfono, correo o folio"
        />
      </div>
      <div className="ml-6 flex items-center gap-3">
        <div className="text-sm">
          <div className="font-medium">{data?.user?.name ?? "Usuario"}</div>
          <div className="text-xs text-muted-foreground">{data?.user?.email}</div>
        </div>
        <Button variant="outline" size="sm" onClick={() => signOut({ callbackUrl: "/login" })}>
          Salir
        </Button>
      </div>
    </header>
  );
}
