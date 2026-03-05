import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/server/auth";

export type CurrentUser = {
  id: string;
  role: "SUPERUSER" | "ADVISOR";
  officeId?: string | null;
};

export async function requireUser(): Promise<CurrentUser> {
  const session = await getAuthSession();
  if (!session?.user?.id || !session.user.role) {
    throw new Error("UNAUTHORIZED");
  }
  return {
    id: session.user.id,
    role: session.user.role as CurrentUser["role"],
    officeId: session.user.officeId ?? null
  };
}

export function isSuperuser(user: CurrentUser) {
  return user.role === "SUPERUSER";
}

export function ownerFilter(user: CurrentUser) {
  if (user.role === "SUPERUSER") {
    return {};
  }
  return { ownerUserId: user.id };
}

export async function canAccessClient(user: CurrentUser, clientId: string) {
  if (user.role === "SUPERUSER") {
    return true;
  }
  const count = await prisma.operation.count({
    where: {
      clientId,
      ownerUserId: user.id,
      deletedAt: null
    }
  });
  return count > 0;
}

export async function canAccessOperation(user: CurrentUser, operationId: string) {
  if (user.role === "SUPERUSER") {
    return true;
  }
  const operation = await prisma.operation.findFirst({
    where: { id: operationId, ownerUserId: user.id, deletedAt: null }
  });
  return Boolean(operation);
}
