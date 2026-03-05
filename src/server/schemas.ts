import { z } from "zod";

export const clientCreateSchema = z.object({
  name: z.string().min(3),
  phone: z.string().min(6),
  email: z.string().email(),
  rfc: z.string().min(10),
  officeId: z.string().optional(),
  primaryOperationId: z.string().optional()
});

export const operationCreateSchema = z.object({
  clientId: z.string(),
  ownerUserId: z.string().optional(),
  bankId: z.string().optional(),
  amount: z.number().positive(),
  stage: z.number().min(1).max(7).default(1),
  estimatedSigningDate: z.string().datetime().optional()
});

export const operationUpdateSchema = z.object({
  stage: z.number().min(1).max(7).optional(),
  bankId: z.string().optional().nullable(),
  amount: z.number().positive().optional(),
  priority: z.string().optional(),
  estimatedSigningDate: z.string().datetime().optional().nullable(),
  primary: z.boolean().optional()
});

export const checklistTemplateSchema = z.object({
  bankId: z.string().optional().nullable(),
  stage: z.number().min(1).max(7),
  name: z.string().min(2),
  items: z.array(z.string().min(1))
});

export const officeSchema = z.object({
  name: z.string().min(2),
  city: z.string(),
  state: z.string(),
  address: z.string(),
  phone: z.string(),
  status: z.string().default("active")
});

export const userSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  role: z.enum(["SUPERUSER", "ADVISOR"]),
  officeId: z.string().optional().nullable(),
  password: z.string().min(8),
  active: z.boolean().default(true)
});
