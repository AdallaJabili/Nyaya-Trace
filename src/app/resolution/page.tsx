'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ExternalLink, FileText, CheckCircle2, Shield } from 'lucide-react';
import WorkflowStepper from '@/components/WorkflowStepper';
import { getStoredCases } from '@/lib/case-store';
import { OFFICIAL_GRIEVANCE_PORTALS } from '@/lib/legal-store';
import { CaseRecord } from '@/lib/types';

// SHOW "WHAT SHOULD I DO NEXT?"
// Brown + Beige theme
// 1. Ask the college / authority for a written explanation.
// 2. Keep the payment proof.
// 3. Submit a grievance if the issue is not resolved.
// 4. Escalate if there is no response.
// ONE primary button: [ Generate Complaint ]
export default function ResolutionPathPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fbf8f1] flex items-center justify-center text-[#5c4333]">
          <p className="text-xs">Loading Next Steps...</p>
        </div>
      }
    >
      <ResolutionPathContent />
    </Suspense>
  );
}

function ResolutionPathContent() {
  const searchParams = useSearchParams();
  const caseIdParam = searchParams.get('caseId');

  const [allCases, setAllCases] = useState<CaseRecord[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');

  useEffect(() => {
    const cases = getStoredCases();
    setAllCases(cases);
    if (caseIdParam) {
      setSelectedCaseId(caseIdParam);
    } else if (cases.length > 0) {
      setSelectedCaseId(cases[0].id);
    }
  }, [caseIdParam]);

  const activeCase =
    allCases.find((c) => c.id === selectedCaseId) ||
    allCases.find((c) => c.id === caseIdParam) ||
    allCases[0];

  const steps = [
    {
      num: 1,
      title: 'Ask for a written explanation',
      desc: `Contact ${activeCase?.authority || 'the authority'} to request written justification and the governing rule or circular.`,
    },
    {
      num: 2,
      title: 'Keep all payment proof and notices',
      desc: 'Preserve receipts, payment screenshots, notices, and emails securely in your case file.',
    },
    {
      num: 3,
      title: 'Submit a grievance if the issue is not resolved',
      desc: 'Use our formal complaint draft to present your facts, evidence, and relevant official rules clearly.',
    },
    {
      num: 4,
      title: 'Escalate if there is no response',
      desc: 'If no reply is provided within the statutory timeframe, escalate to official government dispute bodies.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <WorkflowStepper currentStep={5} />

        {/* Header */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#f0e7d8]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#785210] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862] inline-block mb-1">
                Helpful Guidance
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
                What should I do next?
              </h1>
              <p className="text-xs sm:text-sm text-[#5c4333] mt-1">
                Practical, numbered steps to guide your next actions:
              </p>
            </div>

            {/* ONE Primary Button: [ Generate Complaint ] */}
            <Link
              href={`/complaints?caseId=${activeCase?.id || ''}`}
              className="px-6 py-3 rounded-2xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
            >
              <FileText className="w-4 h-4 text-[#c49a38]" />
              <span>Generate Complaint</span>
            </Link>
          </div>

          {/* Practical 4-Step Action Path */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {steps.map((s) => (
              <div
                key={s.num}
                className="bg-[#faf6ee] border border-[#f0e7d8] hover:border-[#deb862] rounded-2xl p-5 space-y-2 transition-all shadow-[0_1px_2px_rgba(45,24,16,0.03)]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#2d1810] text-[#c49a38] text-xs font-bold flex items-center justify-center shrink-0">
                    {s.num}
                  </div>
                  <h3 className="text-sm font-bold text-[#2d1810]">
                    {s.title}
                  </h3>
                </div>
                <p className="text-xs text-[#5c4333] pl-9 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Escalation Bodies (Government Portals) */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0e7d8]">
            <div>
              <h2 className="text-sm font-bold text-[#2d1810]">
                Official Dispute Portals
              </h2>
              <p className="text-xs text-[#5c4333]">
                Direct links to verified statutory bodies if the authority does not respond
              </p>
            </div>
            <span className="text-[10px] font-bold text-[#245e3f] bg-[#edf7f0] px-2.5 py-1 rounded-full border border-[#b8e0c5] flex items-center gap-1">
              <Shield className="w-3 h-3" /> Official Portals
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {OFFICIAL_GRIEVANCE_PORTALS.slice(0, 6).map((portal) => (
              <div
                key={portal.id}
                className="bg-[#faf6ee] border border-[#f0e7d8] rounded-xl p-3.5 space-y-2 flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-xs font-bold text-[#2d1810]">{portal.name} ({portal.acronym})</h4>
                  <p className="text-[11px] text-[#5c4333] mt-0.5 line-clamp-2">
                    {portal.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#f0e7d8] text-[10px] text-[#8c6248]">
                  <span>Fee: {portal.filingFee}</span>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#2d1810] hover:text-[#6b442b] flex items-center gap-0.5 underline underline-offset-2"
                  >
                    Open <ExternalLink className="w-2.5 h-2.5 text-[#c49a38]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#faf6ee] border border-[#deb862] rounded-2xl p-6 text-center space-y-3 shadow-sm">
          <h3 className="text-base font-bold text-[#2d1810]">
            Ready to generate your formal representation?
          </h3>
          <p className="text-xs text-[#5c4333] max-w-lg mx-auto">
            NyayaTrace compiles your statements, vaulted evidence, and statutory citations into a structured legal letter.
          </p>
          <Link
            href={`/complaints?caseId=${activeCase?.id || ''}`}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs sm:text-sm font-bold shadow-md transition-all"
          >
            <FileText className="w-4 h-4 text-[#c49a38]" />
            <span>Generate Complaint Draft</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
