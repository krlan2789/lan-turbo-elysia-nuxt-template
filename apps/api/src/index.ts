import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { jwt } from "@elysiajs/jwt";
import { cors } from "@elysiajs/cors";
import { env } from "./config/env";
import { authRoutes } from "./features/auth";
import { appRoutes } from "./features/apps";

const app = new Elysia()
  .use(cors())
  .use(
    swagger({
      path: "/docs",
      documentation: {
        info: {
          title: "NUEL API",
          description: "Centralized REST API for LAN app guidelines",
          version: "1.0.0",
        },
        components: {
          securitySchemes: {
            JwtAuth: {
              type: "http",
              scheme: "bearer",
              bearerFormat: "JWT",
            },
          },
        },
      },
    })
  )
  .use(
    jwt({
      name: "jwt",
      secret: env.JWT_SECRET,
    })
  )
  .group(env.API_PREFIX, (app) =>
    app
      .use(authRoutes)
      .use(appRoutes)
  )
  .get("/", () => ({
    success: true,
    message: "NUEL API is running",
    data: {
      version: "1.0.0",
      docs: "/docs",
    },
  }))
  .listen(env.PORT);

console.log(
  `🦊 NUEL is running at http://${app.server?.hostname}:${app.server?.port}`,
);
console.log(
  `📚 Swagger docs → http://${app.server?.hostname}:${app.server?.port}/docs`,
);

export type App = typeof app;
