import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  verifyAdminPassword,
  createSessionToken
} from '@/lib/adminAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const attempts = new Map();
const MAX_FAILS = 8;
const WINDOW_MS = 10 * 60 * 1000;

function isBlocked(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  attempts.set(ip, list);
  return list.length >= MAX_FAILS;
}

function recordFail(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  list.push(now);
  attempts.set(ip, list);
}

export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for') || 'local';
  if (isBlocked(ip)) {
    return NextResponse.json(
      { error: 'Çok fazla hatalı deneme yapıldı. Lütfen 10 dakika bekleyin.' },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const password = String(body?.password || '');

  if (!verifyAdminPassword(password)) {
    recordFail(ip);
    return NextResponse.json(
      { error: 'Şifre hatalı. Lütfen kontrol edip tekrar deneyin.' },
      { status: 401 }
    );
  }

  attempts.delete(ip);
  const token = createSessionToken();
  const isHttps =
    request.headers.get('x-forwarded-proto') === 'https' ||
    request.url.startsWith('https://');

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 12 * 60 * 60
  });
  return res;
}
