import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { requireUser, isSuperuser } from "@/server/rbac";
import { userSchema } from "@/server/schemas";

export async function GET() {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const users = await prisma.user.findMany({ where: { deletedAt: null } });
  return NextResponse.json({ data: users });
}

export async function POST(request: Request) {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const payload = await request.json();
  const parsed = userSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const hashed = await hash(parsed.data.password, 10);
  const created = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      role: parsed.data.role,
      officeId: parsed.data.officeId ?? null,
      active: parsed.data.active,
      password: hashed
    }
  });

  return NextResponse.json({ data: created }, { status: 201 });
}
