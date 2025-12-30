import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Protected routes
  const isProtectedRoute = path.startsWith('/driver') || path.startsWith('/parent');

  // Get token from cookie or header
  const token = request.cookies.get('safe-taxi-auth')?.value;

  // Redirect to home if trying to access protected route without token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/driver/:path*', '/parent/:path*'],
};

