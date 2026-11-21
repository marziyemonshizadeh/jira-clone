import { forwardAuthRequest } from "@/lib/auth/forward-request";

export const runtime = "nodejs";

export function POST(request: Request) {
  return forwardAuthRequest(request, "sign-in/email");
}
