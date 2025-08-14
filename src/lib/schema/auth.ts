import z from "zod";

const signInUserSchema = z.object({
  email: z.email(),
  password: z.string().min(12).max(255),
});

type SignInUserDTO = z.infer<typeof signInUserSchema>;

export { signInUserSchema };

export type { SignInUserDTO };
