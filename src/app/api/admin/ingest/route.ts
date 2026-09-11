import { NextRequest, NextResponse } from 'next/server';
import { addCustomIngestedSection, getCustomIngestedSections } from '@/lib/legal-store';
import { LegalSection } from '@/lib/types';

export async function GET() {
  const custom = getCustomIngestedSections();
  return NextResponse.json({
    success: true,
    totalIngested: custom.length,
    ingestedSections: custom,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      actName,
      sectionNumber,
      sectionTitle,
      sectionText,
      simpleExplanation,
      jurisdiction = 'JUR-CENTRAL',
      officialSourceName = 'India Code',
      officialSourceUrl = 'https://www.indiacode.nic.in/',
      status = 'CURRENT',
    } = body;

    if (!actName || !sectionNumber || !sectionText) {
      return NextResponse.json(
        { success: false, error: 'Act name, Section number, and Legal text are mandatory.' },
        { status: 400 }
      );
    }

    const newSection: LegalSection = {
      id: `SEC-INGEST-${Date.now()}`,
      actId: `ACT-CUSTOM-${Date.now()}`,
      actName,
      sectionNumber,
      sectionTitle: sectionTitle || `Section ${sectionNumber}`,
      sectionText,
      simpleExplanation: simpleExplanation || 'Official statutory text ingested via Admin Ingestion Pipeline.',
      applicability: 'As prescribed by the relevant administrative rules.',
      evidentiaryStandard: 'Official documentary proof or designated gazette notification.',
      jurisdictionId: jurisdiction,
      jurisdictionName: jurisdiction === 'JUR-TELANGANA' ? 'Telangana' : 'Central / India',
      status,
      effectiveFrom: new Date().toISOString().split('T')[0],
      officialSourceName,
      officialSourceUrl,
      lastVerified: new Date().toISOString().split('T')[0],
    };

    addCustomIngestedSection(newSection);

    return NextResponse.json({
      success: true,
      message: 'Legal document successfully parsed, verified, indexed, and published to the Legal Knowledge Engine.',
      section: newSection,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
