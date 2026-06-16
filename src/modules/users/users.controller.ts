import type { FastifyRequest, FastifyReply } from "fastify";
import {
  userCreateBodySchema,
  usersParamsSchema,
  userUpdateBodySchema,
} from "./users.schemas";
import {
  createUserService,
  deleteUserService,
  getUserService,
  listUsersService,
  updateUserService,
} from "./users.service";
import { prisma } from "../../lib/prisma";

export async function getUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { id } = usersParamsSchema.parse(request.params);

    const user = await getUserService(id);

    if (!user) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    return reply.status(200).send(user);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function listUsersController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const user = await listUsersService();

    return reply.status(200).send(user);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function createUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { email, nome, senha } = userCreateBodySchema.parse(request.body);

    const exist = await prisma.usuarios.findUnique({ where: { email } });

    if (exist) {
      return reply
        .status(409)
        .send({ message: "Email já cadastrado no sistema" });
    }

    const user = await createUserService({
      email,
      nome,
      senha,
    });

    return reply.status(201).send(user);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function updateUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { id } = usersParamsSchema.parse(request.params);
    const { email, nome, senha } = userUpdateBodySchema.parse(request.body);

    const user = await getUserService(id);

    if (!user) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    const userUpdated = await updateUserService(id, {
      email,
      nome,
      senha,
    });

    return reply.status(200).send(userUpdated);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}

export async function deleteUserController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { id } = usersParamsSchema.parse(request.params);

    const user = await getUserService(id);

    if (!user) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    const userDeleted = await deleteUserService(id);

    return reply.status(200).send(userDeleted);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}
