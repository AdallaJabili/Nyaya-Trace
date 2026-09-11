import { NextRequest, NextResponse } from 'next/server';
import { searchLegalProvisions, VERIFIED_SECTIONS } from '@/lib/legal-store';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const jurisdiction = (searchParams.get('jurisdiction') as any) || 'ALL';
    const status = searchParams.get('status') || undefined;

    const results = searchLegalProvisions(query, { jurisdiction, status });

    return NextResponse.json({
      success: true,
      total: results.length,
      query,
      results,
      disclaimer:
        'Authoritative statutory legal text retrieved from India Code & official Gazette sources. NyayaTrace strictly adheres to: NO SOURCE = NO LEGAL CLAIM.',
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
