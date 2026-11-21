import { NextRequest, NextResponse } from "next/server";
import { getAuth } from "@/lib/auth/auth";

export async function proxy(request: NextRequest) {
  // const { pathname, search } = request.nextUrl;
  // const session = await getAuth().api.getSession({ headers: request.headers });
  // const isAuthRoute = pathname === "/login" || pathname === "/signup";

  // if (isAuthRoute && session)
  //   return NextResponse.redirect(new URL("/", request.url));
  // if (!isAuthRoute && !session) {
  //   const loginUrl = new URL("/login", request.url);
  //   loginUrl.searchParams.set("continue", `${pathname}${search}`);
  //   return NextResponse.redirect(loginUrl);
  // }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
