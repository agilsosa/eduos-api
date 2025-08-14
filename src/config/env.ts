import { config } from "dotenv";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().min(1000),
  DATABASE_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(1),
  BETTER_AUTH_URL: z.url(),
  RESEND_API_KEY: z.string().min(1),
  SMTP_PASS: z.string().min(1),
  SMTP_USER: z.string().min(1),
});

config({ quiet: true });

const result = envSchema.safeParse(process.env);

if (result.error) {
  console.error("Error in enviroment variables:");
  console.error(JSON.stringify(result.error.issues, null, 2));
  throw new Error("Error in enviroment variables");
}

export default result.data;
