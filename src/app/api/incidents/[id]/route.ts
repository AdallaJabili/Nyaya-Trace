import { NextRequest, NextResponse } from 'next/server';
import { getCaseById } from '@/lib/case-store';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const foundCase = getCaseById(id);

    if (!foundCase) {
      return NextResponse.json(
        { success: false, error: `Incident or Case with ID "${id}" not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      case: foundCase,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
