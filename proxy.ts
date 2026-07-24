import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export function proxy(req: NextRequest) {
  const token = req.cookies.get("admin-token")?.value;

  const { pathname } = req.nextUrl;

  // If already logged in, don't allow visiting /login
  if (pathname === "/login") {
    if (token && verifyToken(token)) {
      return NextResponse.redirect(
        new URL("/admin", req.url)
      );
    }

    return NextResponse.next();
  }

  // Protect all admin routes
  if (pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(
        new URL("/login", req.url)
      );
    }

    const payload = verifyToken(token);

    if (!payload) {
      const response = NextResponse.redirect(
        new URL("/login", req.url)
      );

      response.cookies.delete("admin-token");

      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/login",
  ],
};