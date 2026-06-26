import fastify from "fastify";
import routes from "./routes";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import {
  serializerCompiler,
  validatorCompiler,
  jsonSchemaTransform,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(swagger, {
  openapi: {
    info: {
      title: "Todo List API",
      description: "Documentação da API de lista de tarefas",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:3333",
      },
    ],
    tags: [
      { name: "Usuários", description: "Gerenciamento de usuários" },
      { name: "Tarefas", description: "Gerenciamento de tarefas" },
    ],
  },
  transform: jsonSchemaTransform,
});

app.register(swaggerUi, {
  routePrefix: "/docs",
});
app.register(routes);

app.listen({ port: 3333 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
