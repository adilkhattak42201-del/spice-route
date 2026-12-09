import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Optimistic guard only: checks that a Supabase session cookie exists.
// The real role check (admin or not) happens server-side in the
// /admin layout, which is the authoritative authorization point.
export function proxy(request: NextRequest) {
  const hasSession = request.cookies.getAll().some((c) =>
    c.name.startsWith("sb-") && c.name.includes("auth-token"),
  );

  if (!hasSession) {
    const url = new URL("/admin/login", request.url);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/((?!login).*)", "/admin"],
};
