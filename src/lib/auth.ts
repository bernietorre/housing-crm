import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt"
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const ip = req?.headers?.["x-forwarded-for"] ?? "unknown";
        const rate = checkRateLimit(`${parsed.data.email}-${ip}`);
        if (!rate.allowed) {
          return null;
        }

        const user = await prisma.user.findFirst({
          where: { email: parsed.data.email, deletedAt: null, active: true }
        });

        if (!user) {
          return null;
        }

        const valid = await compare(parsed.data.password, user.password);
        if (!valid) {
          return null;
        }

        await prisma.auditLog.create({
          data: {
            userId: user.id,
            action: "LOGIN",
            entity: "User",
            entityId: user.id,
            summary: `Login exitoso de ${user.email}`
          }
        });

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          officeId: user.officeId
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
        token.officeId = (user as { officeId?: string }).officeId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = token.role as string;
        session.user.officeId = token.officeId as string | undefined;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login"
  }
};
