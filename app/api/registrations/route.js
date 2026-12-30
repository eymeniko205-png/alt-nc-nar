import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { readJsonList } from '@/lib/adminStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const token = (process.env.ADMIN_TOKEN || '').trim();
  const url = new URL(request.url);
  const provided = (request.headers.get('x-admin-token') || url.searchParams.get('token') || '').trim();
  const hasCookie = isAdminAuthenticated();

  if (!hasCookie && (!token || provided !== token)) {
    return NextResponse.json(
      { error: 'Yetkisiz erişim. Yönetici panelinden giriş yapınız.' },
      { status: 403 }
    );
  }

  const items = await readJsonList('registrations.json');
  return NextResponse.json({ ok: true, items });
}
