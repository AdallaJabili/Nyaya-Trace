// ==============================================================================
// NYAYATRACE DOMAIN MODEL & TYPE DEFINITIONS
// ==============================================================================

export type IncidentCategory =
  | 'Traffic'
  | 'Police'
  | 'Hospital / Healthcare'
  | 'Education'
  | 'Consumer'
  | 'Workplace'
  | 'Public Services'
  | 'Cyber Incident'
  | 'Housing / Property'
  | 'Other';

export type CaseStatus =
  | 'Draft'
  | 'Evidence Collection'
  | 'Ready to Submit'
  | 'Submitted'
  | 'Awaiting Response'
  | 'Resolved'
  | 'Escalation Required';

export type LegalStatus =
  | 'CURRENT'
  | 'AMENDED'
  | 'REPEALED'
  | 'SUPERSEDED'
  | 'NOT_YET_EFFECTIVE'
  | 'NEEDS_VERIFICATION';

export type JurisdictionCode = 'JUR-CENTRAL' | 'JUR-TELANGANA';

export type TimelineSourceType =
  | 'USER STATEMENT'
  | 'EVIDENCE SUPPORTED'
  | 'UNVERIFIED';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'CITIZEN' | 'ADMIN' | 'LEGAL_VERIFIER';
  phone?: string;
  createdAt: string;
}

export interface ExtractedDocumentMetadata {
  challanNumber?: string;
  vehicleNumber?: string;
  authority?: string;
  claimedViolation?: string;
  fineAmount?: string;
  sectionOrRule?: string;
  incidentDate?: string;
  incidentTime?: string;
  location?: string;
  partiesNamed?: string[];
  referenceNumber?: string;
  extractionConfidence?: number;
}

export interface EvidenceItem {
  id: string; // e.g. EVD-001
  caseId: string;
  type: string;
  fileName: string;
  fileUrl: string;
  fileSizeBytes?: number;
  mimeType?: string;
  uploadDate: string;
  relatedEventId?: string;
  status: 'Uploaded' | 'Processing' | 'Processed' | 'Extraction Failed';
  extractedMetadata?: ExtractedDocumentMetadata;
  notes?: string;
  isDemo?: boolean;
}

export interface TimelineEvent {
  id: string;
  caseId: string;
  timestamp: string;
  timeFormatted: string;
  title: string;
  description: string;
  sourceType: TimelineSourceType;
  evidenceId?: string;
  evidenceFileName?: string;
}

export interface LegalAct {
  id: string;
  actName: string;
  actNumber: string;
  year: number;
  ministry: string;
  department: string;
  jurisdictionId: JurisdictionCode;
  jurisdictionName: string;
  enactmentDate: string;
  commencementDate: string;
  status: LegalStatus;
  officialSourceUrl: string;
  officialSourceName: string;
  lastVerified: string;
}

export interface LegalSection {
  id: string;
  actId: string;
  actName: string;
  sectionNumber: string;
  sectionTitle: string;
  sectionText: string;
  simpleExplanation: string;
  applicability: string;
  evidentiaryStandard: string;
  jurisdictionId: JurisdictionCode;
  jurisdictionName: string;
  status: LegalStatus;
  effectiveFrom: string;
  effectiveUntil?: string;
  officialSourceUrl: string;
  officialSourceName: string;
  lastVerified: string;
}

export type AssessmentStatus =
  | 'SUPPORTED'
  | 'PARTIALLY SUPPORTED'
  | 'NOT ENOUGH INFORMATION'
  | 'NEEDS VERIFICATION'
  | 'CONFLICTING INFORMATION';

export interface ClaimVsRuleVsEvidenceData {
  caseId: string;
  claim: {
    statement: string;
    source: string;
    allegingParty: string;
  };
  otherPartyEvidence?: {
    hasEvidence: boolean;
    statement?: string;
    evidenceList?: {
      id: string;
      title: string;
      type: string;
      details: string;
    }[];
  };
  rule?: {
    sectionId: string;
    actName: string;
    sectionNumber: string;
    sectionTitle: string;
    simpleExplanation: string;
    officialSourceUrl: string;
    officialSourceName: string;
    jurisdictionName: string;
    status: LegalStatus;
    lastVerified: string;
  } | null;
  evidenceList: {
    id: string;
    title: string;
    type: string;
    details: string;
    strength: 'Corroborating' | 'Direct' | 'Inconclusive';
    whatItShows?: string;
    whatItDoesNotEstablish?: string;
  }[];
  userStatement: string;
  missingInformation: string[];
  neutralAssessment: string;
  assessmentStatus?: AssessmentStatus;
  recommendedActions: {
    step: number;
    title: string;
    action: string;
    portalName?: string;
    portalUrl?: string;
  }[];
}

export interface IncidentDetails {
  id: string;
  caseId: string;
  category: IncidentCategory;
  rawStatement: string;
  audioRecordingUrl?: string;
  date: string;
  time: string;
  location: string;
  jurisdiction: 'India / Central' | 'Central / India' | 'Telangana' | 'Other';
  aiSummary: string;
  mainIssue: string;
  partiesInvolved: string[];
  evidenceMentioned: string[];
  missingInformation: string[];
  possibleLegalCategory: string;
  authorityInvolved: string;
  createdAt: string;
}

export interface ResolutionStage {
  step: number;
  title: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING' | 'ESCALATION';
  description: string;
  requiredDocuments: string[];
  responsibleAuthority: string;
  portalName?: string;
  portalUrl?: string;
  timeframe: string;
}

export interface OfficialGrievancePortal {
  id: string;
  name: string;
  acronym: string;
  jurisdiction: string;
  description: string;
  url: string;
  categories: IncidentCategory[];
  recommendedWhen: string;
  filingFee: string;
}

export interface ComplaintDraft {
  id: string;
  caseId: string;
  recipientAuthority: string;
  subject: string;
  incidentDetails: {
    date: string;
    time: string;
    location: string;
  };
  statementOfFacts: string[];
  evidenceSubmitted: string[];
  applicableProvisions: {
    act: string;
    section: string;
    principle: string;
  }[];
  redressalRequested: string[];
  annexures: string[];
  disclaimer: string;
  generatedAt: string;
}

export interface CaseRecord {
  id: string; // e.g. NYT-2026-000124
  userId: string;
  title: string;
  category: IncidentCategory;
  status: CaseStatus;
  authority: string;
  incidentDate: string;
  incidentTime: string;
  location: string;
  jurisdictionName: string;
  createdAt: string;
  updatedAt: string;
  incident: IncidentDetails;
  evidence: EvidenceItem[];
  timeline: TimelineEvent[];
  claimVsRule?: ClaimVsRuleVsEvidenceData;
  complaint?: ComplaintDraft;
  resolutionStages: ResolutionStage[];
  updates: {
    id: string;
    date: string;
    title: string;
    description: string;
    statusChangeTo?: CaseStatus;
    referenceNumber?: string;
  }[];
}

export interface DemoScenario {
  id: string;
  title: string;
  subtitle: string;
  category: IncidentCategory;
  badge: string;
  estimatedTime: string;
  summary: string;
  data: CaseRecord;
}
