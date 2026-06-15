import { z } from "zod";

export const usersParamsSchema = z.object({
  id: z.coerce.number(),
});

export const userCreateBodySchema = z.object({
  nome: z.string(),
  email: z.string(),
  senha: z.string(),
});

export const userUpdateBodySchema = z.object({
  nome: z.string().optional(),
  email: z.string().optional(),
  senha: z.string().optional(),
});

export type UserCreateBody = z.infer<typeof userCreateBodySchema>;
export type UserUpdateBody = z.infer<typeof userUpdateBodySchema>;
