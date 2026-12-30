import { NextResponse } from 'next/server';

export function middleware(request) {
  const rawPath = request.nextUrl.pathname;
  if (!rawPath.toLowerCase().includes('adminpanelalt')) {
    return NextResponse.next();
  }

  let decoded = rawPath;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    decoded = rawPath;
  }

  const normalized = decoded.toLowerCase().replace(/\/+$/, '');
  if (normalized === '/adminpanelaltın') {
    const url = request.nextUrl.clone();
    url.pathname = '/adminpanelaltin';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|assets/|api/).*)']
};
