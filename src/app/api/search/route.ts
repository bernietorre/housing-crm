import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, isSuperuser } from "@/server/rbac";

export async function GET(request: Request) {
  const user = await requireUser();
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json({ data: { clients: [], operations: [] } });
  }

  const clientWhere: Record<string, unknown> = {
    deletedAt: null,
    OR: [
      { name: { contains: q, mode: "insensitive" } },
      { phone: { contains: q } },
      { email: { contains: q, mode: "insensitive" } },
      { rfc: { contains: q, mode: "insensitive" } }
    ]
  };

  if (!isSuperuser(user)) {
    clientWhere.operations = { some: { ownerUserId: user.id, deletedAt: null } };
  }

  const operationWhere: Record<string, unknown> = {
    deletedAt: null,
    folio: { contains: q, mode: "insensitive" }
  };

  if (!isSuperuser(user)) {
    operationWhere.ownerUserId = user.id;
  }

  const [clients, operations] = await Promise.all([
    prisma.client.findMany({ where: clientWhere, take: 10 }),
    prisma.operation.findMany({ where: operationWhere, take: 10 })
  ]);

  return NextResponse.json({ data: { clients, operations } });
}
