import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, ruoloSessione } from "@/lib/admin-auth";

// Primo filtro. Il ruolo si controlla di nuovo in ogni pagina e API (lib/admin-guard.ts).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === "/admin/login";
  const isLoginApi = pathname === "/api/admin/login";

  if (isLoginApi) return NextResponse.next();

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  const ok = ruoloSessione(token);

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    if (!ok && !isLogin) {
      if (pathname.startsWith("/api/admin")) {
        return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
      }
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "";
      return NextResponse.redirect(url);
    }
    if (ok && isLogin) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
