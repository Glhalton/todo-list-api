import * as z from "zod";
import {
  PrioridadeTarefa,
  StatusTarefa,
} from "../../../generated/prisma/client";

export const taskParamsSchema = z.object({
  id: z.coerce.number(),
});

export const taskCreateBodySchema = z.object({
  id_usuario: z.number(),
  titulo: z.string(),
  descricao: z.string(),
  prioridade: z.enum(PrioridadeTarefa),
  data_limite: z.coerce.date(),
});

export const taskUpdateBodySchema = z.object({
  titulo: z.string().optional(),
  descricao: z.string().optional(),
  status: z.enum(StatusTarefa).optional(),
  prioridade: z.enum(PrioridadeTarefa).optional(),
  data_limite: z.date().optional(),
});

export const taskResponseSchema = z.object({
  id: z.number(),
  id_usuario: z.number(),
  titulo: z.string(),
  descricao: z.string(),
  status: z.enum(StatusTarefa).nullable(),
  prioridade: z.enum(PrioridadeTarefa),
  data_limite: z.date(),
  criado_em: z.date(),
  modificado_em: z.date(),
});

export const tasksListResponseSchema = z.array(taskResponseSchema);

export const messageResponseSchema = z.object({
  message: z.string(),
});

export type TaskCreateBody = z.infer<typeof taskCreateBodySchema>;
export type TaskUpdateBody = z.infer<typeof taskUpdateBodySchema>;
