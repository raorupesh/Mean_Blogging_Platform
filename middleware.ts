import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { verifyToken } from "./lib/auth"

// Add paths that should be protected
const protectedPaths = ["/posts/new", "/posts/edit", "/calls"]

// Add paths that should redirect if already authenticated
const authPaths = ["/auth"]

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")
  const pathname = request.nextUrl.pathname

  // Check if the path is protected
  const isProtectedPath = protectedPaths.some((path) => pathname.startsWith(path))

  // Check if the path is an auth path
  const isAuthPath = authPaths.some((path) => pathname.startsWith(path))

  // Verify token
  const user = token ? verifyToken(token.value) : null

  // Redirect to login if accessing protected path without authentication
  if (isProtectedPath && !user) {
    const url = new URL("/auth", request.url)
    url.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(url)
  }

  // Redirect to home if accessing auth path while authenticated
  if (isAuthPath && user) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/posts/new", "/posts/:id/edit", "/calls/:path*", "/auth"],
}
