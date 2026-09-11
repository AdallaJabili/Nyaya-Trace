'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Scale, ArrowRight, ShieldCheck, FileCheck, CheckCircle2 } from 'lucide-react';
import ClaimVsRuleMatrix from '@/components/ClaimVsRuleMatrix';
import WorkflowStepper from '@/components/WorkflowStepper';
import { DEMO_SCENARIOS } from '@/lib/mock-data';
import { getStoredCases } from '@/lib/case-store';
import { searchLegalProvisions } from '@/lib/legal-store';
import { CaseRecord, ClaimVsRuleVsEvidenceData, AssessmentStatus } from '@/lib/types';

// CLAIM VS RULE VS EVIDENCE:
// Brown + Beige theme
export default function ClaimRuleEvidencePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fbf8f1] flex items-center justify-center text-[#5c4333]">
          <p className="text-xs">Loading comparison...</p>
        </div>
      }
    >
      <ClaimRuleContent />
    </Suspense>
  );
}

function ClaimRuleContent() {
  const searchParams = useSearchParams();
  const caseIdParam = searchParams.get('caseId');

  const [allCases, setAllCases] = useState<CaseRecord[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');

  useEffect(() => {
    const cases = getStoredCases();
    setAllCases(cases);
    if (caseIdParam) {
      setSelectedCaseId(caseIdParam);
      // Fetch latest case from server to ensure any freshly uploaded evidence is synced
      fetch(`/api/incidents/${caseIdParam}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.case) {
            setAllCases((prev) => {
              const exists = prev.some((c) => c.id === data.case.id);
              if (exists) {
                return prev.map((c) => (c.id === data.case.id ? data.case : c));
              }
              return [data.case, ...prev];
            });
          }
        })
        .catch((e) => console.error(e));
    } else if (cases.length > 0) {
      setSelectedCaseId(cases[0].id);
    }
  }, [caseIdParam]);

  const activeCase =
    allCases.find((c) => c.id === selectedCaseId) ||
    allCases.find((c) => c.id === caseIdParam) ||
    allCases[0];

  // Helper: derive what the file shows and what it does not establish based on file type & title
  function getEvidenceAnalysis(item: { fileName: string; type: string; notes?: string }) {
    const fn = item.fileName.toLowerCase();
    const type = item.type.toLowerCase();

    if (type.includes('screenshot') || fn.endsWith('.png') || fn.endsWith('.jpg') || fn.endsWith('.jpeg')) {
      return {
        whatItShows: item.notes || `Shows a screen display or message record captured in "${item.fileName}".`,
        whatItDoesNotEstablish: 'The screenshot supports that the message or requested amount was displayed, but does not establish whether the underlying action or fee was officially permitted or authorized under applicable rules.',
      };
    }
    if (type.includes('audio') || fn.endsWith('.mp3') || fn.endsWith('.wav') || fn.endsWith('.m4a')) {
      return {
        whatItShows: item.notes || `Contains a voice recording related to the reported interaction in "${item.fileName}".`,
        whatItDoesNotEstablish: 'Contains spoken statements regarding the dispute, but does not independently establish institutional legal authority or final guilt.',
      };
    }
    if (type.includes('video') || fn.endsWith('.mp4') || fn.endsWith('.mov')) {
      return {
        whatItShows: item.notes || `Visual recording capturing actions or location events in "${item.fileName}".`,
        whatItDoesNotEstablish: 'Visual recording provides visual context, but does not establish official sensor calibration, traffic controller cycle logs, or officer observations.',
      };
    }
    // PDF / Documents / Receipts
    return {
      whatItShows: item.notes || `Contains written notice, transaction details, or written communication in "${item.fileName}".`,
      whatItDoesNotEstablish: 'Presents a written statement or transaction receipt, but does not establish whether statutory procedural guidelines were fully complied with by all parties.',
    };
  }

  // Find verified official legal provision
  const relevantProvisions = searchLegalProvisions(
    `${activeCase?.category || ''} ${activeCase?.incident?.mainIssue || ''} ${activeCase?.incident?.rawStatement || ''}`
  );
  const matchedRule = relevantProvisions.length > 0 ? relevantProvisions[0] : null;

  // Real user evidence list from activeCase.evidence
  const activeUserEvidence = (activeCase?.evidence || []).map((e) => {
    const analysis = getEvidenceAnalysis(e);
    return {
      id: e.id,
      title: e.fileName,
      type: e.type,
      details: e.notes || 'Uploaded citizen document.',
      strength: 'Direct' as const,
      whatItShows: analysis.whatItShows,
      whatItDoesNotEstablish: analysis.whatItDoesNotEstablish,
    };
  });

  // Check other party statement
  const rawOtherParty = activeCase?.claimVsRule?.claim?.statement;
  const isOtherPartyProvided = Boolean(
    rawOtherParty &&
      rawOtherParty.trim() !== '' &&
      !rawOtherParty.toLowerCase().includes('not provided yet') &&
      !rawOtherParty.toLowerCase().includes('alleges that the fee/notice is required')
  );

  // Compute neutral assessment status
  let calculatedStatus: AssessmentStatus = 'NEEDS VERIFICATION';
  if (!activeUserEvidence || activeUserEvidence.length === 0) {
    calculatedStatus = 'NOT ENOUGH INFORMATION';
  } else if (!isOtherPartyProvided) {
    calculatedStatus = 'PARTIALLY SUPPORTED';
  } else {
    calculatedStatus = 'NEEDS VERIFICATION';
  }

  // Neutral assessment text
  let calculatedExplanation = '';
  if (activeUserEvidence.length === 0) {
    calculatedExplanation =
      'The available information is not sufficient to determine this. No evidence documents have been uploaded yet, and the official rule and other party response should be verified before reaching any conclusion.';
  } else if (!isOtherPartyProvided) {
    calculatedExplanation = `Based on the available information, the uploaded evidence appears to support that the reported interaction or payment request occurred. However, the other party's response has not been provided yet, and there is not enough information to determine whether the action itself was permitted under the applicable rules.`;
  } else {
    calculatedExplanation =
      'Based on the available information, the evidence appears to support parts of the claim. However, this point still needs verification against official rules and official agency logs before reaching a conclusion.';
  }

  // Build matrixData
  const matrixData: ClaimVsRuleVsEvidenceData = {
    caseId: activeCase?.id || 'NYT-2026-DEFAULT',
    claim: {
      statement: isOtherPartyProvided
        ? rawOtherParty!
        : 'Not provided yet.',
      source: isOtherPartyProvided
        ? activeCase?.claimVsRule?.claim?.source || 'Official Communication'
        : 'Awaiting other party response',
      allegingParty: activeCase?.authority || 'Other Party',
    },
    otherPartyEvidence: activeCase?.claimVsRule?.otherPartyEvidence || {
      hasEvidence: false,
      statement: 'No evidence from the other party has been provided yet.',
      evidenceList: [],
    },
    rule: matchedRule
      ? {
          sectionId: matchedRule.id,
          actName: matchedRule.actName,
          sectionNumber: matchedRule.sectionNumber,
          sectionTitle: matchedRule.sectionTitle,
          simpleExplanation: matchedRule.simpleExplanation,
          officialSourceUrl: matchedRule.officialSourceUrl,
          officialSourceName: matchedRule.officialSourceName,
          jurisdictionName: matchedRule.jurisdictionName,
          status: matchedRule.status,
          lastVerified: matchedRule.lastVerified,
        }
      : null,
    evidenceList: activeUserEvidence,
    userStatement: activeCase?.incident?.rawStatement || 'Citizen reported an incident.',
    missingInformation:
      activeCase?.incident?.missingInformation && activeCase.incident.missingInformation.length > 0
        ? activeCase.incident.missingInformation
        : [
            'Official written notice, circular, or statutory provision governing the action',
            'Itemized receipt or formal communication from the opposite party',
            'Written explanation or response from the other party involved',
          ],
    neutralAssessment: calculatedExplanation,
    assessmentStatus: calculatedStatus,
    recommendedActions: activeCase?.claimVsRule?.recommendedActions || [
      {
        step: 1,
        title: 'Request a formal written explanation',
        action: 'Ask the concerned authority or party for the governing rule, circular, or itemized receipt in writing.',
      },
      {
        step: 2,
        title: 'Preserve all original evidence securely',
        action: 'Safeguard the original timestamps, bank statements, receipts, and photos in your Evidence Vault without editing.',
      },
      {
        step: 3,
        title: 'Generate a neutral representation or grievance',
        action: 'Prepare a formal, polite written grievance summarizing the factual sequence and request administrative review.',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <WorkflowStepper currentStep={3} />

        {/* Case Selector Switcher */}
        {allCases.length > 1 && (
          <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-4 shadow-[0_1px_3px_rgba(45,24,16,0.04)] flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-[#8c6248] font-bold">Select Active Case:</span>
            <div className="flex flex-wrap gap-2">
              {allCases.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                    (selectedCaseId || activeCase?.id) === c.id
                      ? 'bg-[#2d1810] text-[#fbf8f1] border-[#2d1810]'
                      : 'bg-[#faf6ee] text-[#5c4333] border-[#e6dac6] hover:bg-[#f5efe0]'
                  }`}
                >
                  {c.id} • {c.category}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* The Core Matrix */}
        <ClaimVsRuleMatrix data={matrixData} />

        {/* Next Step Navigation */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#785210] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862]">
              Next Stage
            </span>
            <h3 className="text-base font-bold text-[#2d1810]">
              What should you do next?
            </h3>
            <p className="text-xs text-[#5c4333]">
              Review concrete steps to resolve this matter with the authority.
            </p>
          </div>

          <Link
            href={`/resolution?caseId=${activeCase?.id || ''}`}
            className="px-6 py-3 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <span>See What You Can Do</span>
            <ArrowRight className="w-4 h-4 text-[#c49a38]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
