import { NextRequest, NextResponse } from "next/server";

const DEMO_EMAIL = "demo@example.com";
const DEMO_PASSWORD = "password123";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "ایمیل و رمز عبور الزامی است." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { message: "ایمیل و رمز عبور الزامی است." },
      { status: 400 },
    );
  }

  const { email, password, rememberMe } = body as Record<string, unknown>;

  if (typeof email !== "string" || typeof password !== "string") {
    return NextResponse.json(
      { message: "ایمیل و رمز عبور الزامی است." },
      { status: 400 },
    );
  }

  // TODO: replace with real auth
  if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    return NextResponse.json(
      { message: "ایمیل یا رمز عبور نادرست است." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set("session", crypto.randomUUID(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: rememberMe === true ? 60 * 60 * 24 * 30 : 60 * 60 * 24,
  });

  return response;
}
