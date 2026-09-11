import { NextRequest, NextResponse } from 'next/server';
import { analyzeIncidentWithGemini, isGeminiConfigured } from '@/lib/gemini';
import { createNewCase, getStoredCases } from '@/lib/case-store';
import { IncidentCategory } from '@/lib/types';

export async function GET() {
  const cases = getStoredCases();
  return NextResponse.json({
    success: true,
    total: cases.length,
    incidents: cases.map(c => ({
      caseId: c.id,
      title: c.title,
      category: c.category,
      status: c.status,
      date: c.incidentDate,
      location: c.location,
      summary: c.incident.aiSummary,
    })),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      statement = '',
      category = 'Traffic' as IncidentCategory,
      location = 'Hyderabad, Telangana',
      date = new Date().toISOString().split('T')[0],
      time = '10:00 AM',
      jurisdiction = 'Telangana',
      evidenceItems = [],
      voiceUrl = '',
    } = body;

    if (!statement || statement.trim().length < 5) {
      return NextResponse.json(
        { success: false, error: 'Incident statement is required (at least 5 characters).' },
        { status: 400 }
      );
    }

    // AI Analysis via Google Gemini (or robust fallback)
    const analysis = await analyzeIncidentWithGemini(
      statement,
      category,
      location,
      date,
      time
    );

    // Create persisted case record
    const newCase = createNewCase({
      title: `${category} Case: ${analysis.mainIssue.slice(0, 60)}`,
      category,
      rawStatement: statement,
      date,
      time,
      location,
      jurisdiction: jurisdiction === 'Telangana' ? 'Telangana' : 'India / Central',
      authority: analysis.authorityInvolved,
      evidenceItems,
      aiSummary: analysis.aiSummary,
      mainIssue: analysis.mainIssue,
      partiesInvolved: analysis.partiesInvolved,
      evidenceMentioned: analysis.evidenceMentioned,
      missingInformation: analysis.missingInformation,
    });

    return NextResponse.json({
      success: true,
      caseId: newCase.id,
      case: newCase,
      analysis,
      aiConfigured: isGeminiConfigured(),
      notice: isGeminiConfigured()
        ? 'AI analysis synthesized via Google Gemini 2.5 Flash.'
        : 'AI service is not configured. Please add GEMINI_API_KEY to your environment variables. Using verified statutory rules engine.',
    });
  } catch (err: any) {
    console.error('Error in /api/incidents:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
