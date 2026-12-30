import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { readJsonList, writeJsonList, REGISTRATION_STATUSES } from '@/lib/adminStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json({ error: 'Yönetici oturumu gerekli.' }, { status: 401 });
}

export async function GET() {
  if (!isAdminAuthenticated()) return unauthorized();
  const items = await readJsonList('registrations.json');
  const normalized = items.map((item) => ({
    ...item,
    status: REGISTRATION_STATUSES.includes(item.status) ? item.status : 'Yeni',
    adminNote: typeof item.adminNote === 'string' ? item.adminNote : ''
  }));
  return NextResponse.json({ ok: true, items: normalized, statuses: REGISTRATION_STATUSES });
}

export async function PATCH(request) {
  if (!isAdminAuthenticated()) return unauthorized();
  const body = await request.json().catch(() => ({}));
  const id = String(body?.id || '').trim();
  if (!id) return NextResponse.json({ error: 'Kayıt ID eksik.' }, { status: 400 });

  const items = await readJsonList('registrations.json');
  const idx = items.findIndex((x) => x.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Kayıt bulunamadı.' }, { status: 404 });

  if (typeof body.status === 'string' && REGISTRATION_STATUSES.includes(body.status)) {
    items[idx].status = body.status;
  }
  if (typeof body.adminNote === 'string') {
    items[idx].adminNote = body.adminNote.slice(0, 500);
  }
  items[idx].updatedAt = new Date().toISOString();

  await writeJsonList('registrations.json', items);
  return NextResponse.json({ ok: true, item: items[idx] });
}

export async function DELETE(request) {
  if (!isAdminAuthenticated()) return unauthorized();
  const { searchParams } = new URL(request.url);
  const id = String(searchParams.get('id') || '').trim();
  if (!id) return NextResponse.json({ error: 'Kayıt ID eksik.' }, { status: 400 });

  const items = await readJsonList('registrations.json');
  const filtered = items.filter((x) => x.id !== id);
  if (filtered.length === items.length) {
    return NextResponse.json({ error: 'Kayıt bulunamadı.' }, { status: 404 });
  }

  await writeJsonList('registrations.json', filtered);
  return NextResponse.json({ ok: true, deletedId: id });
}
