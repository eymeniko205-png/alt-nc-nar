import { NextResponse } from 'next/server';
import { SITE, HOURS_LIST, GLOBAL_KEYWORDS, getAnkaraOpenStatus } from '@/lib/siteData';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ...SITE,
    liveStatus: getAnkaraOpenStatus(),
    hours: HOURS_LIST,
    keywords: GLOBAL_KEYWORDS
  });
}
