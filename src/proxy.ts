import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET || "tovirex-super-secret-key-123456789";
const key = new TextEncoder().encode(secretKey);

export async function proxy(request: NextRequest) {
  const url = request.nextUrl;

  if (url.pathname.startsWith('/admin') && !url.pathname.startsWith('/admin/login')) {
    const session = request.cookies.get('session')?.value;

    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      await jwtVerify(session, key, { algorithms: ["HS256"] });
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Redirect authenticated users away from the login page
  if (url.pathname.startsWith('/admin/login')) {
    const session = request.cookies.get('session')?.value;
    if (session) {
      try {
        await jwtVerify(session, key, { algorithms: ["HS256"] });
        return NextResponse.redirect(new URL('/admin', request.url));
      } catch (error) {
        // invalid session, proceed to login
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};

