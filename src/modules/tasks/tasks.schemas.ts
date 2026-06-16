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

export type TaskCreateBody = z.infer<typeof taskCreateBodySchema>;
export type TaskUpdateBody = z.infer<typeof taskUpdateBodySchema>;
