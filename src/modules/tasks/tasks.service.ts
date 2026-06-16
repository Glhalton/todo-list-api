import { prisma } from "../../lib/prisma";
import type { TaskCreateBody, TaskUpdateBody } from "./tasks.schemas";

export const getTaskService = async (id: number) => {
  const task = await prisma.tarefas.findUnique({ where: { id } });

  return task;
};

export const listTasksService = async () => {
  const tasks = await prisma.tarefas.findMany({});

  return tasks;
};

export const createTaskService = async ({
  data_limite,
  descricao,
  prioridade,
  titulo,
  id_usuario,
}: TaskCreateBody) => {
  const taskCreated = await prisma.tarefas.create({
    data: {
      data_limite,
      descricao,
      prioridade,
      titulo,
      id_usuario,
    },
  });

  return taskCreated;
};

export const updateTaskService = async (
  id: number,
  { data_limite, descricao, prioridade, titulo, status }: TaskUpdateBody,
) => {
  const taskUpdated = await prisma.tarefas.update({
    where: { id },
    data: {
      data_limite,
      descricao,
      prioridade,
      titulo,
      status
    },
  });

  return taskUpdated;
};

export const deleteTaskService = async (id: number) => {
  const taskDeleted = await prisma.tarefas.delete({
    where: { id },
  });

  return taskDeleted;
};
