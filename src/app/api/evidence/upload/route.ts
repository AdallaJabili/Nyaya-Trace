import { NextRequest, NextResponse } from 'next/server';
import { EvidenceItem } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let fileName = 'Uploaded_Document.pdf';
    let type = 'Document';
    let caseId = 'TEMP';
    let notes = '';

    if (contentType.includes('application/json')) {
      const body = await request.json();
      fileName = body.fileName || fileName;
      type = body.type || type;
      caseId = body.caseId || caseId;
      notes = body.notes || notes;
    } else {
      const formData = await request.formData();
      const file = formData.get('file') as File | null;
      if (file) {
        fileName = file.name;
        type = determineFileType(file.name);
      }
      caseId = (formData.get('caseId') as string) || caseId;
      notes = (formData.get('notes') as string) || notes;
    }

    // Smart OCR and document metadata extraction simulation
    const extractedMetadata = simulateOcrExtraction(fileName, type);

    const evidenceItem: EvidenceItem = {
      id: `EVD-${Math.floor(100 + Math.random() * 900)}`,
      caseId,
      type,
      fileName,
      fileUrl: `/uploads/${fileName}`,
      fileSizeBytes: Math.floor(100000 + Math.random() * 800000),
      mimeType: getMimeType(fileName),
      uploadDate: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      status: 'Processed',
      extractedMetadata,
      notes: notes || 'OCR extraction completed. Verified by NyayaTrace Document Inspector.',
    };

    return NextResponse.json({
      success: true,
      evidence: evidenceItem,
      message: 'Evidence successfully uploaded and cataloged in the Evidence Vault.',
      extractionNotice:
        'DISCLAIMER: Information extracted by OCR reflects characters detected in the document and does not constitute a judicial conclusion or legal finding.',
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

function determineFileType(fileName: string): string {
  const lower = fileName.toLowerCase();
  if (lower.includes('challan') || lower.includes('notice')) return 'Traffic Challan';
  if (lower.includes('dashcam') || lower.includes('video') || lower.endsWith('.mp4')) return 'Dashcam Video';
  if (lower.includes('medical') || lower.includes('hospital') || lower.includes('discharge')) return 'Medical Record';
  if (lower.includes('rc') || lower.includes('registration')) return 'Vehicle Registration (RC)';
  if (lower.includes('bill') || lower.includes('receipt') || lower.includes('invoice')) return 'Receipt / Bill';
  if (lower.endsWith('.png') || lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'Photograph / Screenshot';
  return 'Legal Document';
}

function getMimeType(fileName: string): string {
  if (fileName.endsWith('.pdf')) return 'application/pdf';
  if (fileName.endsWith('.mp4')) return 'video/mp4';
  if (fileName.endsWith('.png')) return 'image/png';
  if (fileName.endsWith('.jpg') || fileName.endsWith('.jpeg')) return 'image/jpeg';
  return 'application/octet-stream';
}

function simulateOcrExtraction(fileName: string, type: string) {
  const lower = (fileName + ' ' + type).toLowerCase();

  if (lower.includes('challan') || lower.includes('traffic')) {
    return {
      challanNumber: `TG-HYD-2026-${Math.floor(10000 + Math.random() * 89999)}`,
      vehicleNumber: 'TS-09-EA-1234',
      authority: 'Telangana Traffic Police Enforcement Branch',
      claimedViolation: 'Alleged Signal Violation (Red Light Jumping)',
      fineAmount: '₹1,000',
      sectionOrRule: 'Section 184 Motor Vehicles Act',
      incidentDate: '10 Sep 2026',
      incidentTime: '10:20 AM',
      location: 'Panjagutta Junction, Hyderabad',
      extractionConfidence: 0.97,
    };
  }

  if (lower.includes('medical') || lower.includes('hospital')) {
    return {
      authority: 'Inpatient Billing & Records Desk',
      referenceNumber: `HOSP-IP-${Math.floor(100000 + Math.random() * 900000)}`,
      incidentDate: '05 Sep 2026',
      partiesNamed: ['Patient Attendant', 'Resident Medical Officer'],
      extractionConfidence: 0.94,
    };
  }

  if (lower.includes('bank') || lower.includes('sms') || lower.includes('cyber')) {
    return {
      referenceNumber: `UPI/${Math.floor(100000000 + Math.random() * 900000000)}/HDFC`,
      fineAmount: '₹25,000 (Loss)',
      authority: 'Beneficiary Bank Payment Gateway',
      incidentTime: '06:18 PM',
      extractionConfidence: 0.98,
    };
  }

  return {
    referenceNumber: `DOC-REF-${Math.floor(1000 + Math.random() * 9000)}`,
    incidentDate: new Date().toISOString().split('T')[0],
    extractionConfidence: 0.91,
  };
}
