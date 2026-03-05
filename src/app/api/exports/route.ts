import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, ownerFilter } from "@/server/rbac";

function toCsv(rows: Record<string, string | number | null>[]) {
  if (rows.length === 0) {
    return "";
  }
  const headers = Object.keys(rows[0]);
  const escape = (value: string | number | null) => {
    if (value === null || value === undefined) return "";
    const str = String(value);
    if (str.includes(",") || str.includes("\n") || str.includes('"')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((header) => escape(row[header])).join(","));
  }
  return lines.join("\n");
}

export async function GET(request: Request) {
  const user = await requireUser();
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  if (type === "expedientes") {
    const clients = await prisma.client.findMany({
      where: { deletedAt: null, ...(user.role === "SUPERUSER" ? {} : { operations: { some: { ownerUserId: user.id } } }) }
    });

    const rows = clients.map((client) => ({
      id: client.id,
      nombre: client.name,
      telefono: client.phone,
      correo: client.email,
      rfc: client.rfc
    }));

    const csv = toCsv(rows);
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=expedientes.csv"
      }
    });
  }

  const operations = await prisma.operation.findMany({
    where: { deletedAt: null, ...ownerFilter(user) },
    include: { client: true, bank: true }
  });

  const rows = operations.map((op) => ({
    id: op.id,
    folio: op.folio,
    cliente: op.client.name,
    banco: op.bank?.name ?? "",
    etapa: op.stage,
    monto: op.amount
  }));

  const csv = toCsv(rows);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=operaciones.csv"
    }
  });
}
