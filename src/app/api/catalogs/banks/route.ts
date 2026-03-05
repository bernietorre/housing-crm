import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, isSuperuser } from "@/server/rbac";

export async function GET() {
  const user = await requireUser();
  const banks = await prisma.bank.findMany({ where: { deletedAt: null } });
  if (user.role === "ADVISOR") {
    return NextResponse.json({ data: banks });
  }
  return NextResponse.json({ data: banks });
}

export async function POST(request: Request) {
  const user = await requireUser();
  if (!isSuperuser(user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const payload = await request.json();
  const bank = await prisma.bank.create({
    data: {
      name: payload.name,
      executive: payload.executive,
      contact: payload.contact,
      notes: payload.notes,
      status: payload.status ?? "active"
    }
  });

  return NextResponse.json({ data: bank }, { status: 201 });
}
