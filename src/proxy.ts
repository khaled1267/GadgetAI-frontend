import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Define paths that require authentication
  const isProtectedPath = path.startsWith('/add-gadget') || path.startsWith('/manage-gadgets');

  // Retrieve token cookie
  const token = request.cookies.get('token')?.value;

  if (isProtectedPath && !token) {
    // If accessing a protected route without a token cookie, redirect to login
    const loginUrl = new URL('/login', request.url);
    // Remember previous destination path to redirect back after sign-in
    loginUrl.searchParams.set('redirectTo', path);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect users away from login/register if they are already logged in
  const isAuthPath = path === '/login' || path === '/register';
  if (isAuthPath && token) {
    return NextResponse.redirect(new URL('/explore', request.url));
  }

  return NextResponse.next();
}

// Specify matcher to run proxy on target routes only
export const config = {
  matcher: ['/add-gadget/:path*', '/manage-gadgets/:path*', '/login', '/register'],
};
