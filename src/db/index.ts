import { drizzle } from "drizzle-orm/postgres-js";
import * as authSchema from "./schema/auth";

const db = drizzle({
  connection: {
    url: process.env.DATABASE_URL,
    ssl: false,
  },
  casing: "snake_case",
  schema: authSchema,
});

export default db;
