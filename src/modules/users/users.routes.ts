import type { FastifyInstance } from "fastify";
import {
  createUserController,
  deleteUserController,
  getUserController,
  listUsersController,
  updateUserController,
} from "./users.controller";

export default async function usersRoutes(app: FastifyInstance) {
  app.get("/:id", getUserController);

  app.get("/", listUsersController);

  app.post("/", createUserController);

  app.patch("/:id", updateUserController);

  app.delete("/:id", deleteUserController);
}
