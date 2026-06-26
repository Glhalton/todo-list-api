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

export const userResponseSchema = z.object({
  id: z.number(),
  nome: z.string(),
  email: z.string(),
  criado_em: z.date(),
  modificado_em: z.date(),
});

export const usersListResponseSchema = z.array(userResponseSchema);

export const messageResponseSchema = z.object({
  message: z.string(),
});

export type UserCreateBody = z.infer<typeof userCreateBodySchema>;
export type UserUpdateBody = z.infer<typeof userUpdateBodySchema>;
