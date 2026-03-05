import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, isSuperuser } from "@/server/rbac";
import { clientCreateSchema } from "@/server/schemas";

export async function GET(request: Request) {
  const user = await requireUser();
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  const where: Record<string, unknown> = { deletedAt: null };

  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { phone: { contains: q } },
      { email: { contains: q, mode: "insensitive" } },
      { rfc: { contains: q, mode: "insensitive" } },
      { operations: { some: { folio: { contains: q, mode: "insensitive" } } } }
    ];
  }

  if (!isSuperuser(user)) {
    where.operations = { some: { ownerUserId: user.id, deletedAt: null } };
  }

  const clients = await prisma.client.findMany({
    where,
    include: {
      primaryOperation: true,
      operations: isSuperuser(user) ? false : { where: { ownerUserId: user.id, deletedAt: null } }
    }
  });

  return NextResponse.json({ data: clients });
}

export async function POST(request: Request) {
  const user = await requireUser();
  const payload = await request.json();
  const parsed = clientCreateSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const client = await prisma.client.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      rfc: parsed.data.rfc,
      officeId: isSuperuser(user) ? parsed.data.officeId ?? null : user.officeId ?? null
    }
  });

  return NextResponse.json({ data: client }, { status: 201 });
}
