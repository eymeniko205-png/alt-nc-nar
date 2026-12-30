import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { readJsonList, writeJsonList } from '@/lib/adminStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json({ error: 'Yönetici oturumu gerekli.' }, { status: 401 });
}

export async function GET() {
  const items = await readJsonList('announcements.json');
  return NextResponse.json({ ok: true, items });
}

export async function POST(request) {
  if (!isAdminAuthenticated()) return unauthorized();
  const body = await request.json().catch(() => ({}));
  const title = String(body?.title || '').trim().slice(0, 140);
  const category = String(body?.category || 'Duyuru').trim().slice(0, 40);
  const dateLabel = String(body?.dateLabel || '').trim().slice(0, 40);
  const summary = String(body?.summary || '').trim().slice(0, 600);

  if (!title || !summary) {
    return NextResponse.json({ error: 'Başlık ve içerik zorunludur.' }, { status: 400 });
  }

  const record = {
    id: `DY-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    title,
    category,
    dateLabel: dateLabel || new Date().toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul' }),
    summary
  };

  const items = await readJsonList('announcements.json');
  items.unshift(record);
  await writeJsonList('announcements.json', items);

  return NextResponse.json({ ok: true, item: record }, { status: 201 });
}

export async function DELETE(request) {
  if (!isAdminAuthenticated()) return unauthorized();
  const { searchParams } = new URL(request.url);
  const id = String(searchParams.get('id') || '').trim();
  if (!id) return NextResponse.json({ error: 'Duyuru ID eksik.' }, { status: 400 });

  const items = await readJsonList('announcements.json');
  const filtered = items.filter((x) => x.id !== id);
  await writeJsonList('announcements.json', filtered);
  return NextResponse.json({ ok: true, deletedId: id });
}
