import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { readJsonList } from '@/lib/adminStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function csvCell(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Yönetici oturumu gerekli.' }, { status: 401 });
  }

  const items = await readJsonList('registrations.json');
  const header = ['Takip No', 'Tarih', 'Durum', 'Veli Adı', 'Telefon', 'Sınıf', 'Yemek/Servis', 'Veli Notu', 'Yönetici Notu'];
  const rows = items.map((x) => [
    x.id,
    x.createdAt ? new Date(x.createdAt).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }) : '',
    x.status || 'Yeni',
    x.parentName,
    x.phone,
    x.grade,
    x.extras ? 'Evet' : 'Hayır',
    x.note || '',
    x.adminNote || ''
  ].map(csvCell).join(';'));

  const csv = '\uFEFF' + [header.map(csvCell).join(';'), ...rows].join('\n');

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="altincinar-on-kayitlar-${new Date().toISOString().slice(0, 10)}.csv"`
    }
  });
}
