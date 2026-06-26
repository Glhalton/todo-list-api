import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  createUserController,
  deleteUserController,
  getUserController,
  listUsersController,
  updateUserController,
} from "./users.controller";
import {
  messageResponseSchema,
  userCreateBodySchema,
  userResponseSchema,
  usersListResponseSchema,
  usersParamsSchema,
  userUpdateBodySchema,
} from "./users.schemas";

export default async function usersRoutes(app: FastifyInstance) {
  const route = app.withTypeProvider<ZodTypeProvider>();

  route.get(
    "/:id",
    {
      schema: {
        tags: ["Usuários"],
        summary: "Buscar um usuário pelo ID",
        params: usersParamsSchema,
        response: {
          200: userResponseSchema,
          404: messageResponseSchema,
        },
      },
    },
    getUserController,
  );

  route.get(
    "/",
    {
      schema: {
        tags: ["Usuários"],
        summary: "Listar todos os usuários",
        response: {
          200: usersListResponseSchema,
        },
      },
    },
    listUsersController,
  );

  route.post(
    "/",
    {
      schema: {
        tags: ["Usuários"],
        summary: "Criar um novo usuário",
        body: userCreateBodySchema,
        response: {
          201: userResponseSchema,
          409: messageResponseSchema,
        },
      },
    },
    createUserController,
  );

  route.patch(
    "/:id",
    {
      schema: {
        tags: ["Usuários"],
        summary: "Atualizar um usuário existente",
        params: usersParamsSchema,
        body: userUpdateBodySchema,
        response: {
          200: userResponseSchema,
          404: messageResponseSchema,
        },
      },
    },
    updateUserController,
  );

  route.delete(
    "/:id",
    {
      schema: {
        tags: ["Usuários"],
        summary: "Remover um usuário",
        params: usersParamsSchema,
        response: {
          200: userResponseSchema,
          404: messageResponseSchema,
        },
      },
    },
    deleteUserController,
  );
}
