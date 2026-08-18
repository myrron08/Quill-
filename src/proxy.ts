import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_SESSION } from "@/lib/constants";
import { verifyToken } from "@/lib/auth/crypto";
import { safePath } from "@/lib/utils";

const PROTECTED = ["/dashboard", "/profile", "/pricing/checkout"];
const AUTH_PAGES = ["/login", "/register"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_SESSION)?.value;
  let authenticated = false;

  if (token) {
    try {
      await verifyToken(token);
      authenticated = true;
    } catch {
      authenticated = false;
    }
  }

  if (PROTECTED.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    if (!authenticated) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", safePath(pathname));
      return NextResponse.redirect(loginUrl);
    }
  }

  if (authenticated && AUTH_PAGES.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/profile",
    "/profile/:path*",
    "/pricing/checkout",
    "/login",
    "/register",
  ],
};
