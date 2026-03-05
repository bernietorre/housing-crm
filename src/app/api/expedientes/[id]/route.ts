import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, canAccessClient, isSuperuser } from "@/server/rbac";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  const allowed = await canAccessClient(user, params.id);

  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const client = await prisma.client.findFirst({
    where: { id: params.id, deletedAt: null },
    include: {
      primaryOperation: true,
      operations: isSuperuser(user) ? true : { where: { ownerUserId: user.id, deletedAt: null } },
      tasks: true,
      notes: true,
      documents: true
    }
  });

  return NextResponse.json({ data: client });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  const allowed = await canAccessClient(user, params.id);

  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const payload = await request.json();
  const client = await prisma.client.update({
    where: { id: params.id },
    data: {
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      rfc: payload.rfc,
      primaryOperationId: payload.primaryOperationId
    }
  });

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      action: "UPDATE",
      entity: "Client",
      entityId: client.id,
      summary: "Actualización de expediente"
    }
  });

  return NextResponse.json({ data: client });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const client = await prisma.client.update({
    where: { id: params.id },
    data: { deletedAt: new Date() }
  });

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      action: "DELETE",
      entity: "Client",
      entityId: client.id,
      summary: "Borrado suave de expediente"
    }
  });

  return NextResponse.json({ data: client });
}
