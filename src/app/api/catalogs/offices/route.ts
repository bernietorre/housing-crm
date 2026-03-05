import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, isSuperuser } from "@/server/rbac";
import { officeSchema } from "@/server/schemas";

export async function GET() {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const offices = await prisma.office.findMany({ where: { deletedAt: null } });
  return NextResponse.json({ data: offices });
}

export async function POST(request: Request) {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const payload = await request.json();
  const parsed = officeSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const office = await prisma.office.create({ data: parsed.data });
  return NextResponse.json({ data: office }, { status: 201 });
}
