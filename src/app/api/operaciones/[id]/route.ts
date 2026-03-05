import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, canAccessOperation, isSuperuser } from "@/server/rbac";
import { operationUpdateSchema } from "@/server/schemas";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  const allowed = await canAccessOperation(user, params.id);

  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const operation = await prisma.operation.findFirst({
    where: { id: params.id, deletedAt: null },
    include: { client: true, bank: true, checklistItems: true }
  });

  return NextResponse.json({ data: operation });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  const allowed = await canAccessOperation(user, params.id);

  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const payload = await request.json();
  const parsed = operationUpdateSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const operation = await prisma.operation.update({
    where: { id: params.id },
    data: {
      stage: parsed.data.stage,
      bankId: parsed.data.bankId ?? undefined,
      amount: parsed.data.amount,
      priority: parsed.data.priority,
      estimatedSigningDate: parsed.data.estimatedSigningDate
        ? new Date(parsed.data.estimatedSigningDate)
        : parsed.data.estimatedSigningDate === null
          ? null
          : undefined
    }
  });

  if (parsed.data.primary && isSuperuser(user)) {
    await prisma.client.update({
      where: { id: operation.clientId },
      data: { primaryOperationId: operation.id }
    });
  }

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      action: "UPDATE",
      entity: "Operation",
      entityId: operation.id,
      summary: "Actualización de operación"
    }
  });

  return NextResponse.json({ data: operation });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const operation = await prisma.operation.update({
    where: { id: params.id },
    data: { deletedAt: new Date() }
  });

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      action: "DELETE",
      entity: "Operation",
      entityId: operation.id,
      summary: "Borrado suave de operación"
    }
  });

  return NextResponse.json({ data: operation });
}
