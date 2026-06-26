import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  createTaskController,
  deleteTaskController,
  getTaskController,
  listTasksController,
  updateTaskController,
} from "./tasks.controller";
import {
  messageResponseSchema,
  taskCreateBodySchema,
  taskParamsSchema,
  taskResponseSchema,
  tasksListResponseSchema,
  taskUpdateBodySchema,
} from "./tasks.schemas";

export default async function tasksRoutes(app: FastifyInstance) {
  const route = app.withTypeProvider<ZodTypeProvider>();

  route.get(
    "/:id",
    {
      schema: {
        tags: ["Tarefas"],
        summary: "Buscar uma tarefa pelo ID",
        params: taskParamsSchema,
        response: {
          200: taskResponseSchema,
          404: messageResponseSchema,
        },
      },
    },
    getTaskController,
  );

  route.get(
    "/",
    {
      schema: {
        tags: ["Tarefas"],
        summary: "Listar todas as tarefas",
        response: {
          200: tasksListResponseSchema,
        },
      },
    },
    listTasksController,
  );

  route.post(
    "/",
    {
      schema: {
        tags: ["Tarefas"],
        summary: "Criar uma nova tarefa",
        body: taskCreateBodySchema,
        response: {
          201: taskResponseSchema,
          404: messageResponseSchema,
        },
      },
    },
    createTaskController,
  );

  route.patch(
    "/:id",
    {
      schema: {
        tags: ["Tarefas"],
        summary: "Atualizar uma tarefa existente",
        params: taskParamsSchema,
        body: taskUpdateBodySchema,
        response: {
          200: taskResponseSchema,
          404: messageResponseSchema,
        },
      },
    },
    updateTaskController,
  );

  route.delete(
    "/:id",
    {
      schema: {
        tags: ["Tarefas"],
        summary: "Remover uma tarefa",
        params: taskParamsSchema,
        response: {
          200: taskResponseSchema,
          404: messageResponseSchema,
        },
      },
    },
    deleteTaskController,
  );
}
