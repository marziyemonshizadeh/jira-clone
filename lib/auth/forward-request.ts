import "server-only";
import { z } from "zod";
import { getAuth } from "./auth";

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(8).max(128),
  rememberMe: z.boolean().optional(),
  name: z.string().trim().min(1).max(100).optional(),
});

export async function forwardAuthRequest(
  request: Request,
  endpoint: "sign-in/email" | "sign-up/email",
) {
  const result = credentialsSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!result.success || (endpoint === "sign-up/email" && !result.data.name)) {
    return Response.json(
      { message: "نام، ایمیل معتبر و رمز عبور الزامی است." },
      { status: 400 },
    );
  }
  const url = new URL(request.url);
  url.pathname = `/api/auth/${endpoint}`;
  const headers = new Headers(request.headers);
  headers.delete("content-length");
  return getAuth().handler(
    new Request(url, {
      method: "POST",
      headers,
      body: JSON.stringify(result.data),
    }),
  );
}
