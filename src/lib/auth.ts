import db from "@db/index";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin as adminPlugin } from "better-auth/plugins";
import { ac, admin, teacher, student, representative } from "./permissions";

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  plugins: [
    adminPlugin({
      ac,
      roles: {
        admin,
        teacher,
        student,
        representative,
      },
    }),
  ],
});
