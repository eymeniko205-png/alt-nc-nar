import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { SITE } from '@/lib/siteData';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getDataFile() {
  const dir = process.env.VERCEL
    ? path.join('/tmp', 'altincinar-data')
    : path.join(process.cwd(), 'data');
  return { dir, file: path.join(dir, 'registrations.json') };
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const parentName = String(body?.parentName || '').trim().slice(0, 100);
    const phone = String(body?.phone || '').trim().slice(0, 30);
    const grade = String(body?.grade || '').trim().slice(0, 50);
    const extras = Boolean(body?.extras);
    const note = String(body?.note || '').trim().slice(0, 500);

    if (!parentName || !phone || !grade) {
      return NextResponse.json(
        { error: 'Veli adı, telefon ve sınıf seçimi zorunludur.' },
        { status: 400 }
      );
    }

    const record = {
      id: `AC-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      branch: SITE.branch,
      contactPhone: SITE.phoneDisplay,
      parentName,
      phone,
      grade,
      extras,
      note,
      status: 'Yeni',
      adminNote: ''
    };

    try {
      const { dir, file } = getDataFile();
      await fs.mkdir(dir, { recursive: true });
      let list = [];
      try {
        const raw = await fs.readFile(file, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
      list.unshift(record);
      await fs.writeFile(file, JSON.stringify(list, null, 2), 'utf-8');
    } catch {
      // Salt okunur sunucu ortamında bile takip numarası ve WhatsApp bağlantısı sorunsuz üretilir
    }

    const waText = encodeURIComponent(
      `Merhaba Altınçınar Eğitim Kurumları,\nTakip No: ${record.id}\nVeli: ${parentName}\nTel: ${phone}\nSınıf: ${grade}\nŞube: ${SITE.branch}\nNot: ${extras ? 'Yemek ve Servis bilgisi dahil' : 'Sadece eğitim'}${note ? ' · ' + note : ''}`
    );

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        whatsappUrl: `https://wa.me/${SITE.whatsapp}?text=${waText}`,
        phone: SITE.phoneDisplay
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Ön kayıt talebi işlenirken bir hata oluştu.' },
      { status: 500 }
    );
  }
}
