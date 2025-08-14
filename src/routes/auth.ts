import { auth as betterAuth } from "@lib/auth";
import type { SignInUserDTO } from "@lib/schema/auth";
import { signInUserSchema } from "@lib/schema/auth";
import { validate } from "@middleware/validate";
import { factory } from "@utils/factory";

const auth = factory.createApp().basePath("auth");

auth.post("/signin", validate(signInUserSchema), async (c) => {
  const body: SignInUserDTO = await c.req.json();

  const result = await betterAuth.api.signInEmail({
    body,
  });

  return c.json(result, 200);
});

auth.get("/session", (c) => {
  const session = c.get("session");
  const user = c.get("user");

  if (!user) return c.json({ session: "Session not found" }, 401);

  return c.json(
    {
      session,
      user,
    },
    200
  );
});

auth.post("/signout", async (c) => {
  const session = c.get("session");

  if (!session) return c.json({ session: "Session not found" }, 401);

  const result = await betterAuth.api.signOut({ headers: c.req.header() });

  if (result.success) {
    return c.json({ session: "Succesfully signed out" }, 200);
  } else {
    return c.json({ message: "An error ocurred while signin out" }, 500);
  }
});

auth.on(["POST", "GET"], "*", (c) => {
  return betterAuth.handler(c.req.raw);
});

export { auth };
