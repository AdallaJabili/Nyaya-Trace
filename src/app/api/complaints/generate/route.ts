import { NextRequest, NextResponse } from 'next/server';
import { ComplaintDraft, CaseRecord } from '@/lib/types';
import { getCaseById, saveComplaintForCase } from '@/lib/case-store';
import { getSectionById } from '@/lib/legal-store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { caseId, customNotes = '' } = body;

    const caseRecord: CaseRecord | undefined = getCaseById(caseId);
    if (!caseRecord) {
      return NextResponse.json(
        { success: false, error: `Case ID ${caseId} not found.` },
        { status: 404 }
      );
    }

    const { incident, evidence, category, jurisdictionName } = caseRecord;

    // Pick applicable verified statute
    let section = getSectionById('SEC-MVA-184');
    if (category === 'Hospital / Healthcare') section = getSectionById('SEC-MCI-132');
    else if (category === 'Education') section = getSectionById('SEC-UGC-REG5');
    else if (category === 'Cyber Incident') section = getSectionById('SEC-ITA-66D');
    else if (category === 'Consumer') section = getSectionById('SEC-CPA-35');

    const complaint: ComplaintDraft = {
      id: `CMP-${Date.now().toString().slice(-6)}`,
      caseId: caseRecord.id,
      recipientAuthority:
        category === 'Traffic'
          ? 'The Assistant Commissioner of Police (Traffic) & Dispute Redressal Cell, Telangana Police'
          : category === 'Hospital / Healthcare'
          ? 'The Medical Superintendent & District Medical Health Officer (DMHO)'
          : category === 'Education'
          ? 'The Chairperson, Student Grievance Redressal Committee (SGRC) & University Ombudsperson'
          : category === 'Cyber Incident'
          ? 'The Station House Officer, Cyber Crime Police Station & Nodal Cyber Officer'
          : 'The Competent Grievance Redressal Officer',
      subject: `Formal Grievance Representation regarding ${category} Incident at ${incident.location} on ${incident.date}`,
      incidentDetails: {
        date: incident.date,
        time: incident.time,
        location: incident.location,
      },
      statementOfFacts: [
        `On ${incident.date} at ${incident.time}, the applicant was situated at ${incident.location}.`,
        incident.rawStatement,
        evidence.length > 0
          ? `The applicant is in possession of ${evidence.length} contemporaneous evidence item(s) verifying these facts.`
          : 'The applicant is ready to produce corroborating oral and documentary evidence upon notice.',
        customNotes ? `Additional Submission: ${customNotes}` : '',
      ].filter(Boolean),
      evidenceSubmitted: evidence.map(
        (e, idx) => `Annexure ${String.fromCharCode(65 + idx)}: ${e.type} - "${e.fileName}" (${e.status})`
      ),
      applicableProvisions: section
        ? [
            {
              act: section.actName,
              section: section.sectionNumber,
              principle: section.simpleExplanation.slice(0, 180) + '...',
            },
          ]
        : [],
      redressalRequested: [
        'Examine the contemporaneous evidence submitted by the applicant.',
        'Review the relevant official recordings / records in light of the statutory standards.',
        'Grant an administrative review and provide a written reasoned communication regarding the outcome.',
      ],
      annexures: evidence.map(e => e.fileName),
      disclaimer:
        'WARNING: Review this draft carefully before submitting to any official authority. NyayaTrace generates procedural representations based on user-supplied facts and retrieved statutory text. It does not replace professional legal counsel.',
      generatedAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    };

    saveComplaintForCase(caseId, complaint);

    return NextResponse.json({
      success: true,
      complaint,
      message: 'Formal complaint representation successfully drafted and attached to case file.',
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
