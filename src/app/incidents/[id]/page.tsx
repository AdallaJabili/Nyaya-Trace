'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Scale, CheckCircle2, ShieldCheck, FileText } from 'lucide-react';
import { getCaseById } from '@/lib/case-store';
import { CaseRecord } from '@/lib/types';
import WorkflowStepper from '@/components/WorkflowStepper';

// INCIDENT ANALYSIS PAGE:
// Brown + Beige theme
// "Understanding your information..."
// Friendly, simple, trustworthy language.
export default function IncidentAnalysisPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [caseRecord, setCaseRecord] = useState<CaseRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getCaseById(id);
    if (found) {
      setCaseRecord(found);
      setLoading(false);
    } else {
      fetch(`/api/incidents/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.case) {
            setCaseRecord(data.case);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fbf8f1] flex items-center justify-center text-[#5c4333]">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 border-2 border-[#c49a38] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-medium">Understanding your information...</p>
        </div>
      </div>
    );
  }

  if (!caseRecord) {
    return (
      <div className="min-h-screen bg-[#fbf8f1] py-16 px-4 text-center">
        <div className="max-w-md mx-auto bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-[#2d1810]">Case File Not Found</h2>
          <p className="text-xs text-[#5c4333]">We could not find a case record for reference &ldquo;{id}&rdquo;.</p>
          <Link
            href="/report"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#2d1810] text-[#fbf8f1] text-xs font-bold"
          >
            Report a Problem
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <WorkflowStepper currentStep={3} />

        {/* Hero header */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#2d1810] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862]">
              CASE ID: {caseRecord.id}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#faf6ee] text-[#5c4333] border border-[#e6dac6]">
              {caseRecord.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
            Here&apos;s what we understood
          </h1>

          <p className="text-xs sm:text-sm text-[#5c4333]">
            We summarized the key points and identified relevant official rules to help you decide what to do.
          </p>
        </div>

        {/* Summary Card */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c6248] block">
              YOUR SITUATION
            </span>
            <p className="text-sm text-[#23160e] italic bg-[#faf6ee] p-4 rounded-xl border border-[#f0e7d8] leading-relaxed font-serif">
              &ldquo;{caseRecord.incident.rawStatement}&rdquo;
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#785210] block">
              UNDERSTOOD CORE ISSUE
            </span>
            <p className="text-sm text-[#2d1810] font-medium bg-[#fdf5e7] p-3.5 rounded-xl border border-[#edd3a4]">
              {caseRecord.incident.aiSummary}
            </p>
          </div>

          {/* Vaulted Evidence */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#245e3f] block">
              VAULTED EVIDENCE ({caseRecord.evidence?.length || 0})
            </span>
            {caseRecord.evidence && caseRecord.evidence.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {caseRecord.evidence.map((e) => (
                  <div
                    key={e.id}
                    className="p-3 bg-[#faf6ee] border border-[#f0e7d8] rounded-xl flex items-center gap-2 text-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#245e3f] shrink-0" />
                    <span className="truncate font-semibold text-[#2d1810]">{e.fileName}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#5c4333] bg-[#faf6ee] p-3 rounded-xl border border-[#f0e7d8]">
                No documents uploaded yet. You can attach them in your Vault anytime.
              </p>
            )}
          </div>
        </div>

        {/* Action Link to Claim vs Rule vs Evidence */}
        <div className="bg-[#faf6ee] border border-[#deb862] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#2d1810]">
              Ready to compare Claim vs Rule vs Evidence?
            </h3>
            <p className="text-xs text-[#5c4333]">
              View our non-judgmental side-by-side comparison against official statutory provisions.
            </p>
          </div>

          <Link
            href={`/claim-rule-evidence?caseId=${caseRecord.id}`}
            className="px-6 py-3 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs sm:text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <span>Compare Claim vs Rule</span>
            <ArrowRight className="w-4 h-4 text-[#c49a38]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
