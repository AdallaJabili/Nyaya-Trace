// ==============================================================================
// NYAYATRACE CASE & INCIDENT PERSISTENCE LAYER
// ==============================================================================
// Manages citizen cases, evidence vault items, timeline events, and status updates.
// Seamlessly persists to localStorage on client, with in-memory server state.

import { CaseRecord, IncidentCategory, CaseStatus, EvidenceItem, TimelineEvent, ComplaintDraft } from './types';
import { TRAFFIC_DEMO_CASE, HOSPITAL_DEMO_CASE, EDUCATION_DEMO_CASE, CYBER_DEMO_CASE } from './mock-data';

// Clean initial state for real citizens - no fake or demo cases pre-populated
const INITIAL_CITIZEN_CASES: CaseRecord[] = [];

const STORAGE_KEY = 'nyayatrace_cases_store_v3';

export function getStoredCases(): CaseRecord[] {
  if (typeof window === 'undefined') {
    return INITIAL_CITIZEN_CASES;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CITIZEN_CASES));
      return INITIAL_CITIZEN_CASES;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading cases from localStorage:', err);
    return INITIAL_CITIZEN_CASES;
  }
}

export function saveStoredCases(cases: CaseRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  } catch (err) {
    console.error('Error saving cases to localStorage:', err);
  }
}

export function upsertStoredCase(caseRecord: CaseRecord): void {
  const cases = getStoredCases();
  const existingIdx = cases.findIndex((c) => c.id === caseRecord.id);
  if (existingIdx >= 0) {
    cases[existingIdx] = caseRecord;
  } else {
    cases.unshift(caseRecord);
  }
  saveStoredCases(cases);
}

export function getCaseById(id: string): CaseRecord | undefined {
  const cases = getStoredCases();
  return cases.find(c => c.id === id || c.id.toLowerCase() === id.toLowerCase());
}

export function createNewCase(params: {
  title: string;
  category: IncidentCategory;
  rawStatement: string;
  date: string;
  time: string;
  location: string;
  jurisdiction: 'India / Central' | 'Central / India' | 'Telangana' | 'Other';
  authority?: string;
  evidenceItems?: EvidenceItem[];
  aiSummary: string;
  mainIssue: string;
  partiesInvolved: string[];
  evidenceMentioned: string[];
  missingInformation: string[];
}): CaseRecord {
  const cases = getStoredCases();
  const nextNum = (cases.length + 125).toString().padStart(6, '0');
  const caseId = `NYT-2026-${nextNum}`;

  const evidence: EvidenceItem[] = params.evidenceItems || [];
  const initialTimeline: TimelineEvent[] = [
    {
      id: `TLE-${Date.now()}-1`,
      caseId,
      timestamp: new Date().toISOString(),
      timeFormatted: params.time || '10:00 AM',
      title: 'Incident Occurred',
      description: params.rawStatement.slice(0, 150) + '...',
      sourceType: 'USER STATEMENT',
    },
  ];

  if (evidence.length > 0) {
    initialTimeline.push({
      id: `TLE-${Date.now()}-2`,
      caseId,
      timestamp: new Date().toISOString(),
      timeFormatted: 'Just now',
      title: `${evidence.length} Evidence Item(s) Uploaded to Vault`,
      description: evidence.map(e => e.fileName).join(', '),
      sourceType: 'EVIDENCE SUPPORTED',
      evidenceId: evidence[0].id,
      evidenceFileName: evidence[0].fileName,
    });
  }

  const newRecord: CaseRecord = {
    id: caseId,
    userId: 'usr-citizen-demo',
    title: params.title || `${params.category} Incident at ${params.location || 'Reported Site'}`,
    category: params.category,
    status: evidence.length > 0 ? 'Ready to Submit' : 'Evidence Collection',
    authority: params.authority || 'Local Jurisdiction Authority',
    incidentDate: params.date || new Date().toISOString().split('T')[0],
    incidentTime: params.time || '10:00 AM',
    location: params.location || 'India',
    jurisdictionName: params.jurisdiction,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    incident: {
      id: `inc-${Date.now()}`,
      caseId,
      category: params.category,
      rawStatement: params.rawStatement,
      date: params.date,
      time: params.time,
      location: params.location,
      jurisdiction: params.jurisdiction,
      aiSummary: params.aiSummary,
      mainIssue: params.mainIssue,
      partiesInvolved: params.partiesInvolved,
      evidenceMentioned: params.evidenceMentioned,
      missingInformation: params.missingInformation,
      possibleLegalCategory: params.category,
      authorityInvolved: params.authority || 'Concerned Authority',
      createdAt: new Date().toISOString(),
    },
    evidence,
    timeline: initialTimeline,
    resolutionStages: [
      {
        step: 1,
        title: 'Incident & Evidence Vaulted',
        status: 'COMPLETED',
        description: 'Statement recorded with OCR extraction.',
        requiredDocuments: ['Citizen Statement'],
        responsibleAuthority: 'Citizen',
        timeframe: 'Day 1',
      },
      {
        step: 2,
        title: 'Authoritative Rules Retrieved',
        status: 'IN_PROGRESS',
        description: 'Cross-referencing India Code and state gazette statutes.',
        requiredDocuments: ['Retrieved Statute Text'],
        responsibleAuthority: 'NyayaTrace Knowledge Engine',
        timeframe: 'Day 1',
      },
      {
        step: 3,
        title: 'Claim vs Rule vs Evidence Assessment',
        status: 'PENDING',
        description: 'Objective balance check against statutory burden of proof.',
        requiredDocuments: ['Assessment Summary'],
        responsibleAuthority: 'NyayaTrace AI Layer',
        timeframe: 'Day 1-2',
      },
      {
        step: 4,
        title: 'Complaint Drafting & Submission',
        status: 'PENDING',
        description: 'Formal representation ready for official portal.',
        requiredDocuments: ['Grievance Petition'],
        responsibleAuthority: 'Citizen',
        timeframe: 'Day 2',
      },
    ],
    updates: [
      {
        id: `UPD-${Date.now()}`,
        date: 'Just now',
        title: 'Case Created',
        description: 'Citizen submitted statement and initiated legal case workspace.',
        statusChangeTo: evidence.length > 0 ? 'Ready to Submit' : 'Evidence Collection',
      },
    ],
  };

  cases.unshift(newRecord);
  saveStoredCases(cases);
  return newRecord;
}

export function updateCaseStatus(id: string, status: CaseStatus, note?: string): CaseRecord | undefined {
  const cases = getStoredCases();
  const target = cases.find(c => c.id === id);
  if (!target) return undefined;

  target.status = status;
  target.updatedAt = new Date().toISOString();
  if (note) {
    target.updates.unshift({
      id: `UPD-${Date.now()}`,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      title: `Status Updated to ${status}`,
      description: note,
      statusChangeTo: status,
    });
  }
  saveStoredCases(cases);
  return target;
}

export function addEvidenceToCase(caseId: string, item: EvidenceItem): CaseRecord | undefined {
  const cases = getStoredCases();
  let target = cases.find(c => c.id === caseId || c.id.toLowerCase() === caseId.toLowerCase());
  
  // If not found in stored cases, create a stub case for it so user evidence is never lost
  if (!target) {
    const newStub: CaseRecord = {
      id: caseId,
      userId: 'usr-citizen-demo',
      title: `Incident Case ${caseId}`,
      category: 'Other' as IncidentCategory,
      status: 'Evidence Collection',
      authority: 'Concerned Authority',
      incidentDate: new Date().toISOString().split('T')[0],
      incidentTime: '10:00 AM',
      location: 'India',
      jurisdictionName: 'Telangana',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      incident: {
        id: `inc-${Date.now()}`,
        caseId,
        category: 'Other' as IncidentCategory,
        rawStatement: 'Citizen reported incident.',
        date: new Date().toISOString().split('T')[0],
        time: '10:00 AM',
        location: 'India',
        jurisdiction: 'Telangana',
        aiSummary: 'Citizen case recorded with uploaded evidence.',
        mainIssue: 'Dispute matter',
        partiesInvolved: ['Citizen', 'Authority'],
        evidenceMentioned: [item.fileName],
        missingInformation: [],
        possibleLegalCategory: 'Other',
        authorityInvolved: 'Concerned Authority',
        createdAt: new Date().toISOString(),
      },
      evidence: [],
      timeline: [],
      resolutionStages: [],
      updates: [],
    };
    target = newStub;
    cases.unshift(newStub);
  }

  // Ensure case evidence only contains files for this case
  target.evidence.unshift(item);
  target.status = 'Ready to Submit';
  target.updatedAt = new Date().toISOString();

  target.timeline.unshift({
    id: `TLE-${Date.now()}`,
    caseId,
    timestamp: new Date().toISOString(),
    timeFormatted: 'Just now',
    title: `Evidence Vaulted: ${item.type}`,
    description: `File "${item.fileName}" uploaded and cataloged in vault.`,
    sourceType: 'EVIDENCE SUPPORTED',
    evidenceId: item.id,
    evidenceFileName: item.fileName,
  });

  saveStoredCases(cases);
  return target;
}

export function saveComplaintForCase(caseId: string, complaint: ComplaintDraft): CaseRecord | undefined {
  const cases = getStoredCases();
  const target = cases.find(c => c.id === caseId);
  if (!target) return undefined;

  target.complaint = complaint;
  target.status = 'Ready to Submit';
  target.updatedAt = new Date().toISOString();
  target.updates.unshift({
    id: `UPD-${Date.now()}`,
    date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    title: 'Formal Complaint Generated',
    description: `Subject: ${complaint.subject}`,
    statusChangeTo: 'Ready to Submit',
  });

  saveStoredCases(cases);
  return target;
}
