import { NextResponse } from "next/server";
import { requireUser, isSuperuser } from "@/server/rbac";

const taskTypes = [
  { id: "llamada", label: "Llamada" },
  { id: "documentos", label: "Documentos" },
  { id: "visita", label: "Visita" }
];

export async function GET() {
  await requireUser();
  return NextResponse.json({ data: taskTypes });
}

export async function POST() {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
