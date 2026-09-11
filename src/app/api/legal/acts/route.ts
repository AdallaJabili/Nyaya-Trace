import { NextResponse } from 'next/server';
import { VERIFIED_ACTS } from '@/lib/legal-store';

export async function GET() {
  return NextResponse.json({
    success: true,
    total: VERIFIED_ACTS.length,
    acts: VERIFIED_ACTS,
  });
}
