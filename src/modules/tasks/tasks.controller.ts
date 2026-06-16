import type { FastifyRequest, FastifyReply } from "fastify";
import {
  taskCreateBodySchema,
  taskParamsSchema,
  taskUpdateBodySchema,
} from "./tasks.schemas";
import {
  createTaskService,
  deleteTaskService,
  getTaskService,
  listTasksService,
  updateTaskService,
} from "./tasks.service";
import { getUserService } from "../users/users.service";

export async function getTaskController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { id } = taskParamsSchema.parse(request.params);

    const task = await getTaskService(id);

    if (!task) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    return reply.status(200).send(task);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function listTasksController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const task = await listTasksService();

    return reply.status(200).send(task);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function createTaskController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { data_limite, descricao, prioridade, titulo, id_usuario } =
      taskCreateBodySchema.parse(request.body);

    const user = await getUserService(id_usuario);

    if (!user) {
      return reply.status(404).send({ message: "Usuário não encontrado" });
    }

    const task = await createTaskService({
      data_limite,
      descricao,
      prioridade,
      titulo,
      id_usuario,
    });

    return reply.status(201).send(task);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function updateTaskController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { id } = taskParamsSchema.parse(request.params);
    const { data_limite, descricao, prioridade, titulo, status } =
      taskUpdateBodySchema.parse(request.body);

    const task = await getTaskService(id);

    if (!task) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    const taskUpdated = await updateTaskService(id, {
      data_limite,
      descricao,
      prioridade,
      titulo,
      status,
    });

    return reply.status(200).send(taskUpdated);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function deleteTaskController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { id } = taskParamsSchema.parse(request.params);

    const task = await getTaskService(id);

    if (!task) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    const taskDeleted = await deleteTaskService(id);

    return reply.status(200).send(taskDeleted);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}
