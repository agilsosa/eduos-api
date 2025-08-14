import type { auth } from "@lib/auth";
import { createFactory } from "hono/factory";

interface HonoEnv {
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}

export const factory = createFactory<HonoEnv>();
