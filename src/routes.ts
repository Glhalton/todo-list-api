import type { FastifyInstance } from "fastify";
import usersRoutes from "./modules/users/users.routes";
import tasksRoutes from "./modules/tasks/tasks.routes";

export default async function (app: FastifyInstance) {
  app.register(usersRoutes, {
    prefix: "/users",
  });
  app.register(tasksRoutes, {
    prefix: "/tasks",
  });
}
