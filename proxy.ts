import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";

export async function proxy(request: NextRequest) {
  void request;
  void auth;
  // const { pathname, search } = request.nextUrl;
  // const session = await auth();
  // const isAuthRoute =
  //   pathname === "/login" ||
  //   pathname === "/signup" ||
  //   pathname === "/verify-email";
  //
  // if (isAuthRoute && session) {
  //   return NextResponse.redirect(new URL("/", request.url));
  // }
  // if (!isAuthRoute && !session) {
  //   const loginUrl = new URL("/login", request.url);
  //   loginUrl.searchParams.set("continue", `${pathname}${search}`);
  //   return NextResponse.redirect(loginUrl);
  // }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
