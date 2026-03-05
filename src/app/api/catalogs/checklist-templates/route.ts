import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, isSuperuser } from "@/server/rbac";
import { checklistTemplateSchema } from "@/server/schemas";

export async function GET() {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const templates = await prisma.checklistTemplate.findMany({ where: { deletedAt: null } });
  return NextResponse.json({ data: templates });
}

export async function POST(request: Request) {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const payload = await request.json();
  const parsed = checklistTemplateSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const template = await prisma.checklistTemplate.create({
    data: {
      bankId: parsed.data.bankId ?? null,
      stage: parsed.data.stage,
      name: parsed.data.name,
      items: parsed.data.items
    }
  });
  return NextResponse.json({ data: template }, { status: 201 });
}
