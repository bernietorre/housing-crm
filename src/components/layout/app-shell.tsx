import Link from "next/link";
import { ReactNode } from "react";
import { CommandPalette } from "@/components/layout/command-palette";
import { Topbar } from "@/components/layout/topbar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r bg-background lg:flex lg:flex-col">
          <div className="flex h-16 items-center border-b px-6 text-lg font-semibold">MUTTUO CRM</div>
          <nav className="flex flex-1 flex-col gap-2 p-4 text-sm">
            <Link className="rounded-md px-3 py-2 hover:bg-muted" href="/dashboard">
              Dashboard
            </Link>
            <Link className="rounded-md px-3 py-2 hover:bg-muted" href="/expedientes">
              Expedientes
            </Link>
            <Link className="rounded-md px-3 py-2 hover:bg-muted" href="/pipeline">
              Pipeline
            </Link>
            <Link className="rounded-md px-3 py-2 hover:bg-muted" href="/admin/oficinas">
              Oficinas
            </Link>
            <Link className="rounded-md px-3 py-2 hover:bg-muted" href="/admin/usuarios">
              Usuarios
            </Link>
            <Link className="rounded-md px-3 py-2 hover:bg-muted" href="/admin/bancos">
              Bancos
            </Link>
          </nav>
        </aside>
        <div className="flex flex-1 flex-col">
          <Topbar />
          <main className="flex-1 p-6">
            {children}
            <CommandPalette />
          </main>
        </div>
      </div>
    </div>
  );
}
