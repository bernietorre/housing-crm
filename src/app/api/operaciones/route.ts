import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, isSuperuser, ownerFilter } from "@/server/rbac";
import { operationCreateSchema } from "@/server/schemas";

export async function GET() {
  const user = await requireUser();
  const operations = await prisma.operation.findMany({
    where: { deletedAt: null, ...ownerFilter(user) },
    include: { client: true, bank: true }
  });

  return NextResponse.json({ data: operations });
}

export async function POST(request: Request) {
  const user = await requireUser();
  const payload = await request.json();
  const parsed = operationCreateSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const ownerUserId = isSuperuser(user) && parsed.data.ownerUserId ? parsed.data.ownerUserId : user.id;

  const operation = await prisma.operation.create({
    data: {
      clientId: parsed.data.clientId,
      ownerUserId,
      bankId: parsed.data.bankId,
      amount: parsed.data.amount,
      stage: parsed.data.stage,
      estimatedSigningDate: parsed.data.estimatedSigningDate ? new Date(parsed.data.estimatedSigningDate) : null,
      folio: `OP-${Math.floor(Math.random() * 100000)}`
    }
  });

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      action: "CREATE",
      entity: "Operation",
      entityId: operation.id,
      summary: "Alta de operación"
    }
  });

  return NextResponse.json({ data: operation }, { status: 201 });
}
