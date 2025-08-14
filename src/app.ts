import { authMiddleware } from "@middleware/auth";
import { responseMiddleware } from "@middleware/response";
import { auth } from "@routes/auth";
import { factory } from "@utils/factory";
import { APIError } from "better-auth/api";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import type { StatusCode } from "hono/utils/http-status";

const app = factory.createApp();

app.use(logger());
app.use(responseMiddleware);
app.use(
  "*",
  cors({
    origin: "http://localhost:8080",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
  authMiddleware
);

const routes = [auth] as const;

routes.forEach((route) => {
  app.route("/api", route);
});

app.onError((err, c) => {
  let statusCode: StatusCode = 500;
  let content: Record<string, unknown> = { message: "Internal server error" };

  if (err instanceof APIError) {
    const path = c.req.path.split("auth")[1];
    const code = err.body?.code;

    if (code === "INVALID_EMAIL_OR_PASSWORD" && path === "/signin") {
      content = {
        email: "Invalid email or password",
        password: "Invalid email or password",
      };
      statusCode = 400;
    }
  }

  return c.json(content, statusCode);
});

app.notFound((c) => {
  return c.json({ route: `Route ${c.req.path} not found` }, 404);
});

export default app;
