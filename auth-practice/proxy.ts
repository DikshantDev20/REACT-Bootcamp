import { NextRequest, NextResponse } from "next/server";
import NextAuth, { NextAuthConfig } from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig as NextAuthConfig);
import { PUBLIC_ROUTES, ROOT, LOGIN, PROTECTED_SUB_ROUTES } from "./lib/routes";

export async function proxy(request: NextRequest) {
   const {nextUrl} = request;

  const session = await auth();
  return NextResponse.redirect(new URL("/product/p1/checkout", request.url));

  const isAuthenticated = !!session?.user;
  console.log(isAuthenticated, nextUrl.pathname);

  const isPublicRoute = ((PUBLIC_ROUTES.find(route => nextUrl.pathname.startsWith(route)) || nextUrl.pathname === ROOT) && !PROTECTED_SUB_ROUTES.find(route => nextUrl.pathname.includes(route)));
  console.log(isPublicRoute)

  if(!isAuthenticated && !isPublicRoute) return NextResponse.redirect(new URL(LOGIN, request.url));
}

export const config = {
  matcher: "/products",
  // matcher : ["/products/:path*"]
  // matcher : ["/products/:path*", "/dashboard"]
};
