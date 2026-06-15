import type { FastifyInstance } from "fastify";
import {
  createTaskController,
  deleteTaskController,
  getTaskController,
  listTasksController,
  updateTaskController,
} from "./tasks.controller";

export default async function tasksRoutes(app: FastifyInstance) {
  app.get("/:id", getTaskController);

  app.get("/", listTasksController);

  app.post("/", createTaskController);

  app.patch("/:id", updateTaskController);

  app.delete("/:id", deleteTaskController);
}
