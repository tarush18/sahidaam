import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const destination = request.nextUrl.clone();
  destination.pathname = "/";
  destination.search = "";
  return NextResponse.redirect(destination);
}

export const config = {
  matcher: ["/customer/:path*", "/advisor/:path*", "/admin/:path*"],
};
