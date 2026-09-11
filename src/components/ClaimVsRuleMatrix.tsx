'use client';

import { ExternalLink, ShieldCheck, Scale, AlertCircle, FileText, CheckCircle2, HelpCircle, ArrowRight, ShieldAlert } from 'lucide-react';
import { ClaimVsRuleVsEvidenceData, AssessmentStatus } from '@/lib/types';

interface ClaimVsRuleMatrixProps {
  data: ClaimVsRuleVsEvidenceData;
}

// Map assessment status to human-friendly colors & labels
function getAssessmentBadge(status?: AssessmentStatus) {
  switch (status) {
    case 'SUPPORTED':
      return {
        label: 'SUPPORTED',
        bg: 'bg-[#edf7f0]',
        text: 'text-[#245e3f]',
        border: 'border-[#b8e0c5]',
        desc: 'The available evidence appears to support this part of the claim.',
      };
    case 'PARTIALLY SUPPORTED':
      return {
        label: 'PARTIALLY SUPPORTED',
        bg: 'bg-[#fef9ee]',
        text: 'text-[#8a5712]',
        border: 'border-[#edd3a4]',
        desc: 'Certain points find support in the provided documents, while other aspects remain to be established.',
      };
    case 'CONFLICTING INFORMATION':
      return {
        label: 'CONFLICTING INFORMATION',
        bg: 'bg-[#fcf1f0]',
        text: 'text-[#9c2c27]',
        border: 'border-[#f2c7c5]',
        desc: 'The provided records or claims contain inconsistencies that require clarification.',
      };
    case 'NEEDS VERIFICATION':
      return {
        label: 'NEEDS VERIFICATION',
        bg: 'bg-[#fdf5e7]',
        text: 'text-[#785210]',
        border: 'border-[#deb862]',
        desc: 'This point still needs verification against official rules or counter-records.',
      };
    case 'NOT ENOUGH INFORMATION':
    default:
      return {
        label: 'NOT ENOUGH INFORMATION',
        bg: 'bg-[#f4efe6]',
        text: 'text-[#5c4333]',
        border: 'border-[#d8cbba]',
        desc: 'The available information is not sufficient to determine this.',
      };
  }
}

export default function ClaimVsRuleMatrix({ data }: ClaimVsRuleMatrixProps) {
  const {
    claim,
    rule,
    evidenceList,
    userStatement,
    missingInformation,
    neutralAssessment,
    assessmentStatus,
    otherPartyEvidence,
    recommendedActions,
  } = data;

  const badge = getAssessmentBadge(assessmentStatus);

  // Check if other party provided details
  const hasOtherPartyStatement = Boolean(
    claim?.statement &&
      claim.statement.trim() !== '' &&
      !claim.statement.toLowerCase().includes('not provided yet')
  );

  const hasOtherPartyEvidence = Boolean(
    otherPartyEvidence?.hasEvidence &&
      otherPartyEvidence.evidenceList &&
      otherPartyEvidence.evidenceList.length > 0
  );

  return (
    <div className="space-y-6">
      {/* Page Header / Sub-banner */}
      <div className="border-b border-[#e6dac6] pb-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#785210] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862]">
            Neutral Legal Analysis
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#2d1810]">
          Claim vs Rule vs Evidence
        </h2>
        <p className="text-xs sm:text-sm text-[#5c4333] mt-0.5">
          NyayaTrace organizes facts, uploaded documents, and verified official rules neutrally. We do not decide who is right or wrong.
        </p>
      </div>

      {/* 1 & 2: WHAT YOU SAID & WHAT THEY SAID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* WHAT YOU SAID */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#c49a38]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#2d1810]">
              WHAT YOU SAID
            </h3>
          </div>
          <div className="bg-[#faf6ee] p-4 rounded-xl border border-[#f0e7d8]">
            <p className="text-sm text-[#23160e] italic leading-relaxed font-serif">
              &ldquo;{userStatement || 'Incident reported by citizen.'}&rdquo;
            </p>
          </div>
          <p className="text-[11px] text-[#8c6248]">
            Your firsthand account as submitted to the case record.
          </p>
        </div>

        {/* WHAT THEY SAID */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${hasOtherPartyStatement ? 'bg-[#7d2621]' : 'bg-[#a39081]'}`} />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#2d1810]">
                WHAT THEY SAID
              </h3>
            </div>
            {hasOtherPartyStatement && (
              <span className="text-[11px] text-[#8c6248] font-medium">{claim.allegingParty}</span>
            )}
          </div>

          {hasOtherPartyStatement ? (
            <div className="bg-[#fcf1f0] p-4 rounded-xl border border-[#f2c7c5] space-y-1.5">
              <p className="text-sm font-semibold text-[#2d1810] leading-relaxed">
                {claim.statement}
              </p>
              {claim.source && (
                <p className="text-[11px] text-[#8c6248]">
                  Source: <span className="font-mono text-[#5c4333]">{claim.source}</span>
                </p>
              )}
            </div>
          ) : (
            <div className="bg-[#f8f5f0] p-4 rounded-xl border border-[#ebe2d3] space-y-2">
              <p className="text-sm font-medium text-[#6e5848] italic">
                Not provided yet.
              </p>
              <p className="text-xs text-[#8c6248] leading-relaxed">
                We currently have only one side of the information. A complete assessment may require the other party&apos;s response and relevant supporting documents.
              </p>
            </div>
          )}
          <p className="text-[11px] text-[#8c6248]">
            Official notice, response, or statement from the other party involved.
          </p>
        </div>
      </div>

      {/* 3: OFFICIAL RULE */}
      <div className="bg-[#ffffff] border border-[#deb862] rounded-2xl p-5 sm:p-6 shadow-[0_2px_8px_rgba(45,24,16,0.05)] space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-[#f0e7d8]">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#785210]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#785210]">
              OFFICIAL RULE
            </h3>
          </div>
          {rule ? (
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#245e3f] bg-[#edf7f0] px-3 py-1 rounded-full border border-[#b8e0c5]">
              <ShieldCheck className="w-4 h-4 text-[#245e3f]" />
              <span>Verified Official Source</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#785210] bg-[#fef9ee] px-3 py-1 rounded-full border border-[#edd3a4]">
              <AlertCircle className="w-4 h-4 text-[#785210]" />
              <span>Unverified / Pending</span>
            </div>
          )}
        </div>

        {rule ? (
          <div className="space-y-3">
            <div>
              <h4 className="text-base sm:text-lg font-bold text-[#2d1810]">
                {rule.actName} — {rule.sectionNumber}
              </h4>
              <p className="text-xs text-[#8c6248] mt-0.5 font-medium">
                {rule.sectionTitle}
              </p>
            </div>

            <div className="bg-[#fbf8f1] p-4 rounded-xl border border-[#e6dac6]">
              <p className="text-sm text-[#23160e] leading-relaxed">
                {rule.simpleExplanation}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5c4333]">
              <span>
                Source: <strong className="text-[#2d1810]">{rule.officialSourceName}</strong>
              </span>
              {rule.officialSourceUrl && (
                <a
                  href={rule.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#2d1810] hover:text-[#6b442b] flex items-center gap-1 text-xs underline underline-offset-2"
                >
                  View Official Government Source <ExternalLink className="w-3.5 h-3.5 text-[#c49a38]" />
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-[#fbf8f1] p-4 rounded-xl border border-[#e6dac6] space-y-2">
            <p className="text-sm font-semibold text-[#5c4333]">
              No verified official rule was found for this issue yet.
            </p>
            <p className="text-xs text-[#8c6248] leading-relaxed">
              NyayaTrace does not generate or invent legal sections. The official rule should be verified from verified government repositories (such as India Code or official gazette notifications) before reaching any conclusion.
            </p>
          </div>
        )}
      </div>

      {/* 4 & 5: WHAT YOUR EVIDENCE SHOWS & WHAT THEIR EVIDENCE SHOWS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 4: WHAT YOUR EVIDENCE SHOWS */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#245e3f]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#245e3f]">
              WHAT YOUR EVIDENCE SHOWS
            </h3>
          </div>

          {evidenceList && evidenceList.length > 0 ? (
            <div className="space-y-3">
              {evidenceList.map((e) => (
                <div
                  key={e.id}
                  className="bg-[#faf6ee] border border-[#f0e7d8] rounded-xl p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#785210] shrink-0" />
                      <h4 className="text-xs font-bold text-[#2d1810]">{e.title}</h4>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#edf7f0] text-[#245e3f] border border-[#b8e0c5] shrink-0">
                      {e.type}
                    </span>
                  </div>

                  {/* Clearly separate WHAT THE FILE SHOWS from WHAT IT DOES NOT ESTABLISH */}
                  <div className="space-y-2 text-xs">
                    <div className="bg-[#ffffff] p-2.5 rounded-lg border border-[#e8dfcf]">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-[#245e3f] block mb-0.5">
                        WHAT THE FILE SHOWS:
                      </span>
                      <p className="text-[#2d1810] leading-relaxed">
                        {e.whatItShows || e.details || 'Shows the content and record uploaded by the user.'}
                      </p>
                    </div>

                    <div className="bg-[#fffcf7] p-2.5 rounded-lg border border-[#edd3a4]/60">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-[#8a5712] block mb-0.5">
                        WHAT THE FILE DOES NOT ESTABLISH:
                      </span>
                      <p className="text-[#5c4333] leading-relaxed">
                        {e.whatItDoesNotEstablish ||
                          'Does not automatically prove a legal violation or establish whether the underlying action was permitted under applicable rules.'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#faf6ee] p-4 rounded-xl border border-[#f0e7d8] text-xs text-[#5c4333] leading-relaxed">
              No evidence documents uploaded yet for this case. You can upload receipts, screenshots, notices, or audio in the Evidence Vault.
            </div>
          )}
          <p className="text-[11px] text-[#8c6248]">
            Evidence supporting a claim does not automatically mean the claim is legally proven.
          </p>
        </div>

        {/* 5: WHAT THEIR EVIDENCE SHOWS */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-3">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${hasOtherPartyEvidence ? 'bg-[#7d2621]' : 'bg-[#a39081]'}`} />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#2d1810]">
              WHAT THEIR EVIDENCE SHOWS
            </h3>
          </div>

          {hasOtherPartyEvidence ? (
            <div className="space-y-3">
              {otherPartyEvidence!.evidenceList!.map((oe) => (
                <div
                  key={oe.id}
                  className="bg-[#fcf1f0] border border-[#f2c7c5] rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-bold text-[#2d1810]">{oe.title}</h4>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#ffffff] text-[#7d2621] border border-[#f2c7c5] shrink-0">
                      {oe.type}
                    </span>
                  </div>
                  <p className="text-xs text-[#2d1810] leading-relaxed">{oe.details}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#f8f5f0] p-4 rounded-xl border border-[#ebe2d3] space-y-2">
              <p className="text-xs font-semibold text-[#5c4333]">
                No evidence from the other party has been provided yet.
              </p>
              <p className="text-xs text-[#8c6248] leading-relaxed">
                We currently have only one side of the information. A complete assessment may require the other party&apos;s response and relevant supporting documents.
              </p>
            </div>
          )}
          <p className="text-[11px] text-[#8c6248]">
            If the other party has not submitted documents, NyayaTrace does not invent them.
          </p>
        </div>
      </div>

      {/* 6: WHAT WE STILL NEED */}
      <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#8a5712]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#8a5712]">
            WHAT WE STILL NEED
          </h3>
        </div>

        <p className="text-xs text-[#5c4333]">
          Additional information or official documents that would help clarify the situation:
        </p>

        <div className="space-y-2">
          {missingInformation && missingInformation.length > 0 ? (
            missingInformation.map((info, idx) => (
              <div
                key={idx}
                className="bg-[#fdf5e7] border border-[#edd3a4] rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#4a2a19]"
              >
                <span className="w-5 h-5 rounded-full bg-[#deb862] text-[#2d1810] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  ?
                </span>
                <span className="leading-relaxed">{info}</span>
              </div>
            ))
          ) : (
            <p className="text-xs text-[#5c4333]">
              No additional documentation has been flagged as missing at this stage.
            </p>
          )}
        </div>
      </div>

      {/* 7: WHAT THIS MEANS (NEUTRAL ASSESSMENT) */}
      <div className="bg-[#f7edd4] border border-[#deb862] rounded-2xl p-5 sm:p-6 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#deb862]/60">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#785210]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#785210]">
              WHAT THIS MEANS
            </h3>
          </div>

          {/* Neutral Status Badge */}
          <div
            className={`px-3 py-1 rounded-full text-xs font-extrabold border flex items-center gap-1.5 ${badge.bg} ${badge.text} ${badge.border}`}
          >
            <span>Assessment:</span>
            <span>{badge.label}</span>
          </div>
        </div>

        {/* Neutral Assessment Body */}
        <div className="bg-[#ffffff]/80 p-4 rounded-xl border border-[#deb862]/50 space-y-2">
          <p className="text-sm text-[#2d1810] leading-relaxed">
            {neutralAssessment ||
              'Based on the available information, the evidence appears to support parts of the claim. However, the available information is not sufficient to determine whether a legal violation occurred. The official rule and the other party’s response should be verified before reaching a conclusion.'}
          </p>
        </div>

        {/* Legal Safety Notice */}
        <div className="pt-2 text-[11px] text-[#785210] flex items-start gap-1.5">
          <span className="font-bold">Notice:</span>
          <span>
            NyayaTrace is a neutral legal-information and evidence-organization assistant. We do not act as a judge or decide who is right or wrong.
          </span>
        </div>
      </div>

      {/* 8: WHAT YOU CAN DO NEXT */}
      <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-3">
        <div className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-[#2d1810]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#2d1810]">
            WHAT YOU CAN DO NEXT
          </h3>
        </div>

        <p className="text-xs text-[#5c4333]">
          Practical steps you can take to clarify the issue, request documents, or seek official resolution:
        </p>

        <div className="space-y-2.5">
          {recommendedActions && recommendedActions.length > 0 ? (
            recommendedActions.map((action) => (
              <div
                key={action.step}
                className="bg-[#faf6ee] border border-[#f0e7d8] rounded-xl p-3.5 flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-lg bg-[#2d1810] text-[#fbf8f1] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {action.step}
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <h4 className="text-xs font-bold text-[#2d1810]">{action.title}</h4>
                  <p className="text-xs text-[#5c4333] leading-relaxed">{action.action}</p>
                  {action.portalName && (
                    <div className="pt-1">
                      {action.portalUrl ? (
                        <a
                          href={action.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#785210] hover:underline"
                        >
                          {action.portalName} <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[11px] font-semibold text-[#785210]">
                          {action.portalName}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-[#faf6ee] p-3.5 rounded-xl border border-[#f0e7d8] text-xs text-[#5c4333]">
              No specific next actions recorded yet. You can proceed to generate a formal representation or request information in writing.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}