/**
 * Next.js Middleware
 * 
 * NOTE: Authentication is handled client-side via AuthProvider and layout redirects.
 * This middleware doesn't check tokens because they're stored in localStorage,
 * which is not accessible to server-side middleware.
 * 
 * For production with server-side auth checks, consider using httpOnly cookies.
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Let all requests pass through
  // Client-side components handle authentication:
  // - AuthProvider: Initializes auth state on app load
  // - Auth layout: Redirects authenticated users away from auth pages
  // - Dashboard pages: Redirect unauthenticated users to login
  // - Login page: Redirects to dashboard after successful login
  
  return NextResponse.next();
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|_next).*)",
  ],
};

