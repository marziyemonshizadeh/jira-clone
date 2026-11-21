import "server-only";
import { z } from "zod";

const environmentSchema = z.object({
  DATABASE_URL: z.url().refine((value) => /^postgres(ql)?:/.test(value)),
  BETTER_AUTH_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32),
});

export function getServerEnv() {
  const result = environmentSchema.safeParse(process.env);
  if (!result.success) {
    const keys = result.error.issues
      .map((issue) => issue.path.join("."))
      .join(", ");
    throw new Error(`Missing or invalid server environment variables: ${keys}`);
  }
  return result.data;
}
