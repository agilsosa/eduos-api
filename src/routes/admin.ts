import { auth as betterAuth } from "@lib/auth";
import { signInUserSchema } from "@lib/schema/auth";
import { validate } from "@middleware/validate";
import { factory } from "@utils/factory";

const auth = factory.createApp().basePath("admin");

auth.post("/student", validate(signInUserSchema), async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json;
  }

  const hasPermission = betterAuth.api.userHasPermission({
    body: {
      permission: {
        classroom: ["create"],
      },
    },
  });

  const result = await betterAuth.api.createUser({
    body: {
      email: "user@example.com",
      password: "some-secure-password",
      name: "James Smith",
      role: "student",
      data: { customField: "customValue" },
    },
  });

  return c.json(result.user, 201);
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
