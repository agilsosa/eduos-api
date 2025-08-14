import { zValidator } from "@hono/zod-validator";
import type { Context } from "hono";
import z from "zod";

export function validate(schema: z.ZodType) {
  return zValidator("json", schema, (result, c: Context) => {
    if (!result.success) {
      return c.json(z.flattenError(result.error).fieldErrors, 400);
    }
  });
}
