'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, ArrowRight, Check, FileText, Clock, Scale, Shield } from 'lucide-react';
import WorkflowStepper from '@/components/WorkflowStepper';
import { getStoredCases } from '@/lib/case-store';
import { CaseRecord, CaseStatus } from '@/lib/types';

// CASE DESIGN & CASE TRACKING:
// Cases visually feel like simple digital legal case files in Brown + Beige
// Displays the user's actual cases with Case ID, Problem/Incident, Date, Current Status, Next Step.
// When no cases exist:
// "No cases yet.
// Create a case to start tracking it."
// with button: "Report a Problem"
export default function CasesPage() {
  const [cases, setCases] = useState<CaseRecord[]>([]);

  useEffect(() => {
    setCases(getStoredCases());
  }, []);

  const simpleStatuses = [
    'Case Created',
    'Evidence Added',
    'AI Analysis',
    'Reviewing Official Rule',
    'Complaint Ready',
    'Submitted',
    'Resolved',
  ];

  const getStatusIndex = (c: CaseRecord): number => {
    if (c.status === 'Resolved') return 6;
    if (c.status === 'Submitted' || c.status === 'Awaiting Response') return 5;
    if (c.complaint || c.status === 'Ready to Submit') return 4;
    if (c.claimVsRule) return 3;
    if (c.incident?.aiSummary && (!c.evidence || c.evidence.length === 0)) return 2;
    if (c.evidence && c.evidence.length > 0) return 1;
    return 0; // Case Created
  };

  const getNextStepText = (c: CaseRecord, idx: number): string => {
    if (idx === 0) return 'Add your evidence documents or photos in Evidence Vault.';
    if (idx === 1) return 'Explore legal comparison in Claim vs Rule vs Evidence.';
    if (idx === 2) return 'Review statutory provisions from India Code.';
    if (idx === 3) return 'Generate and review your formal grievance complaint petition.';
    if (idx === 4) return 'Download and submit your prepared representation to the authority.';
    if (idx === 5) return 'Awaiting official response or reasoned order from authority.';
    return 'Case resolved and matter concluded.';
  };

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <WorkflowStepper currentStep={7} />

        {/* Header */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(45,24,16,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#785210] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862] inline-block mb-1">
              Case Tracking
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
              Track Your Case
            </h1>
            <p className="text-xs sm:text-sm text-[#5c4333] mt-1">
              Follow your case status, review evidence, and track next steps to resolution.
            </p>
          </div>

          <Link
            id="track-report-problem-btn"
            href="/report"
            className="px-5 py-2.5 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs sm:text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#c49a38]" />
            <span>Report a Problem</span>
          </Link>
        </div>

        {/* Empty State when user has no cases */}
        {cases.length === 0 ? (
          <div className="bg-[#ffffff] border border-[#e6dac6] rounded-3xl p-10 sm:p-14 text-center space-y-5 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-[#faf6ee] border border-[#e6dac6] text-[#8c6248] flex items-center justify-center mx-auto shadow-sm">
              <FileText className="w-7 h-7 text-[#c49a38]" />
            </div>

            <div className="space-y-1.5 max-w-sm mx-auto">
              <h2 className="text-lg font-bold text-[#2d1810]">No cases yet</h2>
              <p className="text-xs sm:text-sm text-[#5c4333]">
                Create a case to start tracking it.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/report"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-[#c49a38]" />
                <span>Report a Problem</span>
              </Link>
            </div>
          </div>
        ) : (
          /* Case Files List */
          <div className="space-y-5">
            {cases.map((c) => {
              const currentIdx = getStatusIndex(c);

              return (
                <div
                  key={c.id}
                  className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-7 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-5 hover:border-[#cfbc9e] transition-colors"
                >
                  {/* Case File Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f0e7d8]">
                    <Link
                      href={`/claim-rule-evidence?caseId=${c.id}`}
                      className="group/title block text-left"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c6248] block mb-1">
                        DIGITAL CASE DOSSIER
                      </span>
                      <h2 className="text-lg font-bold text-[#2d1810] group-hover/title:text-[#6b442b] group-hover/title:underline transition-colors">
                        {c.title}
                      </h2>
                      <p className="text-xs text-[#5c4333] mt-0.5">
                        {c.authority} • {c.location} • Incident Date: {c.incidentDate}
                      </p>
                    </Link>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <Link
                        href={`/claim-rule-evidence?caseId=${c.id}`}
                        className="font-mono text-xs font-bold text-[#2d1810] bg-[#f7edd4] hover:bg-[#ebdcb9] px-2.5 py-1 rounded border border-[#deb862] transition-colors"
                      >
                        {c.id}
                      </Link>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#faf6ee] text-[#4a2a19] border border-[#e6dac6]">
                        {c.category}
                      </span>
                    </div>
                  </div>

                  {/* Simple 7-State Timeline Tracker */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#8c6248] uppercase tracking-wider text-[10px]">
                        Current Status
                      </span>
                      <span className="font-bold text-[#245e3f] bg-[#edf7f0] px-2 py-0.5 rounded border border-[#b8e0c5] text-[11px]">
                        {simpleStatuses[currentIdx]}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
                      {simpleStatuses.map((s, idx) => {
                        const isDone = idx < currentIdx;
                        const isCurrent = idx === currentIdx;

                        return (
                          <div
                            key={s}
                            className={`p-2 rounded-xl border text-center transition-all ${
                              isCurrent
                                ? 'bg-[#f7edd4] border-[#c49a38] shadow-sm ring-1 ring-[#c49a38]'
                                : isDone
                                ? 'bg-[#edf7f0] border-[#b8e0c5] text-[#245e3f]'
                                : 'bg-[#faf6ee] border-[#f0e7d8] text-[#8c6248] opacity-60'
                            }`}
                          >
                            <div className="flex items-center justify-center mb-1">
                              {isDone ? (
                                <Check className="w-3.5 h-3.5 text-[#245e3f] stroke-[3]" />
                              ) : (
                                <span
                                  className={`w-2 h-2 rounded-full ${
                                    isCurrent ? 'bg-[#c49a38]' : 'bg-[#e6dac6]'
                                  }`}
                                />
                              )}
                            </div>
                            <p
                              className={`text-[10px] leading-tight ${
                                isCurrent ? 'font-bold text-[#2d1810]' : ''
                              }`}
                            >
                              {s}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Evidence & Next Step Box */}
                  <div className="bg-[#faf6ee] border border-[#f0e7d8] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#c49a38]" />
                        <strong className="text-[#2d1810]">Next Step: </strong>
                        <span className="text-[#5c4333]">{getNextStepText(c, currentIdx)}</span>
                      </div>
                      <p className="text-[11px] text-[#8c6248] pl-5">
                        Evidence preserved: {c.evidence?.length || 0} document(s) in Vault
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/vault?caseId=${c.id}`}
                        className="px-3 py-1.5 rounded-lg bg-[#ffffff] border border-[#e6dac6] hover:bg-[#f5efe0] text-xs font-semibold text-[#2d1810] transition-colors"
                      >
                        Vault
                      </Link>
                      <Link
                        href={`/claim-rule-evidence?caseId=${c.id}`}
                        className="px-3.5 py-1.5 rounded-lg bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs font-bold transition-colors flex items-center gap-1 shadow-sm"
                      >
                        <span>Open Dossier</span>
                        <ArrowRight className="w-3 h-3 text-[#c49a38]" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
