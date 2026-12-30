import { NextResponse } from 'next/server';
import { SITE, getAnkaraOpenStatus } from '@/lib/siteData';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    framework: 'Next.js (React) + Node.js',
    nodeVersion: process.version,
    aiConfigured: Boolean((process.env.GEMINI_API_KEY || '').trim()),
    model: (process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite').trim(),
    phone: SITE.phoneDisplay,
    status: getAnkaraOpenStatus()
  });
}
