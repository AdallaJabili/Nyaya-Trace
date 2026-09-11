'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FileText, Copy, Download, Edit3, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import WorkflowStepper from '@/components/WorkflowStepper';
import { getStoredCases } from '@/lib/case-store';
import { CaseRecord, ComplaintDraft } from '@/lib/types';
import confetti from 'canvas-confetti';

// COMPLAINT GENERATOR:
// "We created a draft using your information."
// Clean legal-document-style paper container.
// Brown + Beige theme
// Buttons: [ Edit ] [ Copy ] [ Download ]
export default function ComplaintsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fbf8f1] flex items-center justify-center text-[#5c4333]">
          <p className="text-xs">Loading Complaint Draft...</p>
        </div>
      }
    >
      <ComplaintsContent />
    </Suspense>
  );
}

function ComplaintsContent() {
  const searchParams = useSearchParams();
  const caseIdParam = searchParams.get('caseId');

  const [allCases, setAllCases] = useState<CaseRecord[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const cases = getStoredCases();
    setAllCases(cases);
    if (caseIdParam) {
      setSelectedCaseId(caseIdParam);
      const match = cases.find((c) => c.id === caseIdParam);
      if (!match) {
        fetch(`/api/incidents/${caseIdParam}`)
          .then((r) => r.json())
          .then((d) => {
            if (d.success && d.case) {
              setAllCases(getStoredCases());
            }
          })
          .catch((e) => console.error(e));
      }
    } else if (cases.length > 0) {
      setSelectedCaseId(cases[0].id);
    }
  }, [caseIdParam]);

  const activeCase =
    allCases.find((c) => c.id === selectedCaseId) ||
    allCases.find((c) => c.id === caseIdParam) ||
    allCases[0];

  // Editable fields
  const [editSubject, setEditSubject] = useState('');
  const [editRecipient, setEditRecipient] = useState('');

  const defaultRecipient = activeCase?.authority || 'The Concerned Grievance Redressal Officer';
  const defaultSubject = `Formal Grievance Petition regarding ${activeCase?.category || 'General'} Incident at ${activeCase?.location || 'Reported Site'}`;

  const recipient = editRecipient || defaultRecipient;
  const subject = editSubject || defaultSubject;

  const facts = [
    `The applicant submits this formal representation regarding an incident occurring on ${activeCase?.incidentDate || 'the specified date'} at ${activeCase?.location || 'the reported location'}.`,
    activeCase?.incident?.rawStatement || 'Citizen reported an unaddressed dispute.',
    activeCase?.evidence && activeCase.evidence.length > 0
      ? `The applicant has preserved ${activeCase.evidence.length} contemporaneous evidence file(s) verifying these facts.`
      : 'The applicant is prepared to produce supporting proof upon request.',
  ];

  const evidenceAnnexures = activeCase?.evidence?.map(
    (e, idx) => `Annexure ${idx + 1}: ${e.type} - "${e.fileName}"`
  ) || ['Annexure 1: Citizen statement of facts'];

  const ruleCode = activeCase?.claimVsRule?.rule?.actName || 'Relevant Statutory Code';
  const ruleSection = activeCase?.claimVsRule?.rule?.sectionNumber || 'Applicable Section';
  const ruleExplanation =
    activeCase?.claimVsRule?.rule?.simpleExplanation ||
    'Rules mandate administrative fairness, written notice, and an opportunity of hearing before imposing adverse penalties or fees.';

  const redressal = [
    'Kindly examine the verified facts and evidence submitted with this representation.',
    'Provide a written reasoned explanation or revoke the disputed fee/notice.',
    'Issue appropriate corrective directions in accordance with established rules.',
  ];

  const formattedPetition = `
FORMAL ADMINISTRATIVE GRIEVANCE PETITION
============================================================
CASE ID: ${activeCase?.id || 'NYT-CASE'}
DATE: ${activeCase?.incidentDate || 'N/A'}
LOCATION: ${activeCase?.location || 'N/A'}

TO:
${recipient}

SUBJECT:
${subject}

1. STATEMENT OF FACTS:
${facts.map((f, i) => `   1.${i + 1} ${f}`).join('\n')}

2. EVIDENCE SUBMITTED:
${evidenceAnnexures.map((a) => `   • ${a}`).join('\n')}

3. RELEVANT STATUTORY PROVISIONS & OFFICIAL RULES:
   • Act / Rule: ${ruleCode}
   • Section / Regulation: ${ruleSection}
   • Legal Principle: ${ruleExplanation}

4. PRAYER / REDRESSAL REQUESTED:
${redressal.map((r, i) => `   4.${i + 1} ${r}`).join('\n')}

5. DECLARATION:
   I hereby state that the factual details furnished herein are true and based upon contemporaneous records preserved in my custody.

Respectfully submitted,
Citizen Applicant
(Preserved via NyayaTrace Legal Assistance Platform)
`.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedPetition);
    setCopied(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([formattedPetition], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Grievance_Petition_${activeCase?.id || 'NYT'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <WorkflowStepper currentStep={6} />

        {/* Header */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(45,24,16,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#785210] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862] inline-block mb-1">
              Petition Ready
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
              We created a draft using your information
            </h1>
            <p className="text-xs sm:text-sm text-[#5c4333] mt-1">
              Automatically compiled from your report, uploaded evidence, and relevant official laws.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-3.5 py-2 rounded-xl border border-[#d9caa8] bg-[#f5efe0] text-xs font-bold text-[#2d1810] hover:bg-[#ebdcb9] flex items-center gap-1.5 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Done Editing' : 'Edit'}</span>
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#deb862]" /> : <Copy className="w-3.5 h-3.5 text-[#c49a38]" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl border border-[#deb862] bg-[#f7edd4] hover:bg-[#ebdcb9] text-[#785210] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Edit fields if opened */}
        {isEditing && (
          <div className="bg-[#ffffff] border border-[#deb862] rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#785210]">
              Edit Recipient & Subject
            </h3>
            <div className="space-y-2">
              <div>
                <label className="text-[11px] font-bold text-[#4a2a19] block mb-1">To (Authority / Officer):</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setEditRecipient(e.target.value)}
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#4a2a19] block mb-1">Subject Line:</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setEditSubject(e.target.value)}
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Legal Paper Container */}
        <div className="bg-[#fffdfa] border-2 border-[#e0d2bd] rounded-3xl p-6 sm:p-10 shadow-[0_4px_16px_rgba(45,24,16,0.06)] space-y-6 font-serif text-[#23160e]">
          {/* Paper Letterhead */}
          <div className="text-center pb-6 border-b border-[#e0d2bd] space-y-1">
            <span className="text-[11px] uppercase tracking-widest text-[#8c6248] font-sans font-bold">
              Formal Administrative Representation
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#2d1810]">
              BEFORE THE GRIEVANCE REDRESSAL OFFICER / AUTHORITY
            </h2>
            <p className="text-xs text-[#5c4333] font-sans">
              Case Ref: {activeCase?.id || 'NYT-2026-REF'} • Jurisdiction: {activeCase?.jurisdictionName || 'Telangana'}
            </p>
          </div>

          {/* Addressed To */}
          <div className="space-y-1 text-sm font-sans">
            <p className="text-xs font-bold uppercase text-[#8c6248]">To,</p>
            <p className="font-bold text-[#2d1810]">{recipient}</p>
            <p className="text-xs text-[#5c4333]">{activeCase?.location || 'Prescribed Administrative Jurisdiction'}</p>
          </div>

          {/* Subject */}
          <div className="bg-[#faf6ee] border-l-4 border-[#c49a38] p-4 text-sm font-sans font-bold text-[#2d1810]">
            SUB: {subject}
          </div>

          {/* Section 1: Facts */}
          <div className="space-y-2 text-sm leading-relaxed">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#8c6248] font-sans">
              1. Statement of Material Facts
            </h4>
            {facts.map((fact, idx) => (
              <p key={idx} className="pl-4 border-l border-[#e0d2bd] text-justify">
                <strong>1.{idx + 1} </strong> {fact}
              </p>
            ))}
          </div>

          {/* Section 2: Evidence */}
          <div className="space-y-2 text-sm leading-relaxed">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#8c6248] font-sans">
              2. Preserved Evidence & Annexures
            </h4>
            <ul className="space-y-1 pl-4 font-sans text-xs">
              {evidenceAnnexures.map((annex, idx) => (
                <li key={idx} className="flex items-center gap-2 text-[#2d1810]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c49a38]" />
                  <span>{annex}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Official Rule */}
          <div className="space-y-2 text-sm leading-relaxed bg-[#fbf8f1] p-4 rounded-xl border border-[#e0d2bd]">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#8c6248] font-sans">
              3. Applicable Statutory Provisions & Rules
            </h4>
            <p className="text-xs font-bold text-[#2d1810] font-sans">
              {ruleCode} — {ruleSection}
            </p>
            <p className="text-xs text-[#5c4333] font-sans leading-relaxed">
              {ruleExplanation}
            </p>
          </div>

          {/* Section 4: Prayer */}
          <div className="space-y-2 text-sm leading-relaxed">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#8c6248] font-sans">
              4. Prayer / Redressal Sought
            </h4>
            {redressal.map((pray, idx) => (
              <p key={idx} className="pl-4 border-l border-[#e0d2bd] text-justify text-xs sm:text-sm">
                <strong>4.{idx + 1} </strong> {pray}
              </p>
            ))}
          </div>

          {/* Signoff */}
          <div className="pt-6 border-t border-[#e0d2bd] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-sans text-[#5c4333] gap-2">
            <div>
              <p>Dated: {new Date().toLocaleDateString()}</p>
              <p>Place: {activeCase?.location || 'India'}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-[#2d1810]">Citizen Applicant</p>
              <p className="text-[11px] text-[#8c6248]">Verified via NyayaTrace Legal Vault</p>
            </div>
          </div>
        </div>

        {/* Step 7 Link: Track Your Case */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#245e3f] bg-[#edf7f0] px-2.5 py-0.5 rounded border border-[#b8e0c5] inline-block mb-1">
              Final Stage
            </span>
            <h3 className="text-base font-bold text-[#2d1810]">
              Track your case file status
            </h3>
            <p className="text-xs text-[#5c4333]">
              Review your full case timeline, response deadlines, and dispute milestones.
            </p>
          </div>

          <Link
            href="/cases"
            className="px-6 py-3 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <span>Track Your Case</span>
            <ArrowRight className="w-4 h-4 text-[#c49a38]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
