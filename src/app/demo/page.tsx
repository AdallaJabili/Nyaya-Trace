'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Car,
  Building2,
  GraduationCap,
  Laptop,
  CheckCircle2,
  FileCheck,
  Clock,
  Scale,
  Send,
  FileText,
  Activity,
  AlertCircle,
  ExternalLink,
  Copy,
  Download,
  Printer,
  ChevronRight,
  ShieldCheck,
  Eye,
  Info,
} from 'lucide-react';
import { DEMO_SCENARIOS, getDemoCaseById } from '@/lib/mock-data';
import ClaimVsRuleMatrix from '@/components/ClaimVsRuleMatrix';
import IncidentTimeline from '@/components/IncidentTimeline';
import VerifiedLawCard from '@/components/VerifiedLawCard';
import { getSectionById } from '@/lib/legal-store';
import confetti from 'canvas-confetti';

export default function DemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
          <div className="text-center space-y-2">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs">Loading Live Demo Hub...</p>
          </div>
        </div>
      }
    >
      <DemoContent />
    </Suspense>
  );
}

function DemoContent() {
  const searchParams = useSearchParams();
  const scenarioParam = searchParams.get('scenario') || 'traffic';

  const [selectedScenarioId, setSelectedScenarioId] = useState(scenarioParam);
  const [activeTab, setActiveTab] = useState<'overview' | 'evidence' | 'timeline' | 'claim-rule' | 'resolution' | 'complaint' | 'tracker'>('overview');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (scenarioParam && ['traffic', 'hospital', 'education', 'cyber'].includes(scenarioParam)) {
      setSelectedScenarioId(scenarioParam);
    }
  }, [scenarioParam]);

  const currentCase = getDemoCaseById(selectedScenarioId) || DEMO_SCENARIOS[0].data;
  const currentScenario = DEMO_SCENARIOS.find(s => s.id === selectedScenarioId) || DEMO_SCENARIOS[0];

  const triggerCelebration = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
    });
  };

  const handleCopyComplaint = () => {
    if (!currentCase.complaint) return;
    const text = `
TO: ${currentCase.complaint.recipientAuthority}
SUBJECT: ${currentCase.complaint.subject}

STATEMENT OF FACTS:
${currentCase.complaint.statementOfFacts.map((f, i) => `${i + 1}. ${f}`).join('\n')}

EVIDENCE ANNEXURES:
${currentCase.complaint.evidenceSubmitted.join('\n')}

APPLICABLE STATUTORY CITATIONS:
${currentCase.complaint.applicableProvisions.map(p => `${p.act} - ${p.section}: ${p.principle}`).join('\n')}

PRAYER / REDRESSAL REQUESTED:
${currentCase.complaint.redressalRequested.map((r, i) => `${i + 1}. ${r}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    triggerCelebration();
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Hackathon Demo Notice */}
        <div className="bg-gradient-to-r from-amber-500/15 via-indigo-500/15 to-emerald-500/15 border border-amber-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold text-sm shrink-0">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Hackathon Live Interactive Demo Hub
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold">
                  Zero Login Required
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-white">
                {currentScenario.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <Link
              href="/report"
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all text-center"
            >
              + Test Custom Incident
            </Link>
          </div>
        </div>

        {/* 4 SCENARIO SELECTOR BUTTONS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {DEMO_SCENARIOS.map((scenario) => {
            const isSelected = selectedScenarioId === scenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => {
                  setSelectedScenarioId(scenario.id);
                  setActiveTab('overview');
                }}
                className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 border-indigo-500 shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-500'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {scenario.category}
                    </span>
                    <span className="text-[10px] text-amber-400 font-semibold">
                      {scenario.badge}
                    </span>
                  </div>
                  <h4 className={`text-xs font-bold line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {scenario.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                    {scenario.summary}
                  </p>
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                  <span className="text-slate-500">{scenario.estimatedTime}</span>
                  <span className={isSelected ? 'text-indigo-400 font-bold' : 'text-slate-500'}>
                    {isSelected ? 'Active Scenario ✓' : 'Select'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* CASE WORKFLOW TABS */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-2 shadow-lg overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {[
              { id: 'overview', label: '1. Incident Overview', icon: Info },
              { id: 'evidence', label: `2. Evidence Vault (${currentCase.evidence.length})`, icon: FileCheck },
              { id: 'timeline', label: `3. Timeline (${currentCase.timeline.length})`, icon: Clock },
              { id: 'claim-rule', label: '4. Claim vs Rule vs Evidence', icon: Scale, highlight: true },
              { id: 'resolution', label: '5. Resolution Pathway', icon: Send },
              { id: 'complaint', label: '6. Generated Complaint', icon: FileText },
              { id: 'tracker', label: '7. Case Tracker', icon: Activity },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : tab.highlight
                      ? 'text-amber-300 hover:bg-slate-800/80 bg-amber-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: INCIDENT OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono text-indigo-400 font-bold block">
                    CASE IDENTIFIER: {currentCase.id}
                  </span>
                  <h2 className="text-xl font-bold text-white">{currentCase.title}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {currentCase.incidentDate} at {currentCase.incidentTime} • {currentCase.location}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
                    {currentCase.category}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-medium">
                    Status: {currentCase.status}
                  </span>
                </div>
              </div>

              {/* Citizen Original Statement */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Citizen&apos;s Primary Statement
                </span>
                <p className="text-sm text-slate-200 italic leading-relaxed">
                  &ldquo;{currentCase.incident.rawStatement}&rdquo;
                </p>
              </div>

              {/* AI Structured Synthesis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block">
                    Factual Breakdown
                  </span>
                  <div className="text-xs text-slate-300 space-y-1">
                    <p>
                      <strong className="text-slate-400">Main Issue:</strong> {currentCase.incident.mainIssue}
                    </p>
                    <p>
                      <strong className="text-slate-400">Authority Involved:</strong> {currentCase.authority}
                    </p>
                    <p>
                      <strong className="text-slate-400">Parties Involved:</strong>{' '}
                      {currentCase.incident.partiesInvolved.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
                    Missing Information (Not Provided)
                  </span>
                  <ul className="text-xs text-slate-300 space-y-1">
                    {currentCase.incident.missingInformation.map((m, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick Jump buttons */}
              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('claim-rule')}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Inspect Claim vs Rule vs Evidence</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('complaint')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Generated Complaint</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EVIDENCE VAULT */}
        {activeTab === 'evidence' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-emerald-400" /> Evidence Vault
                  </h3>
                  <p className="text-xs text-slate-400">
                    Cryptographically cataloged artifacts with automated OCR metadata extraction
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800 text-emerald-400 border border-emerald-500/30">
                  {currentCase.evidence.length} Items Vaulted
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentCase.evidence.map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold text-indigo-400">
                          {ev.id}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {ev.status}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-white mb-1">{ev.type}</h4>
                      <p className="text-[11px] font-mono text-slate-400 mb-2 truncate">
                        {ev.fileName}
                      </p>

                      {/* Extracted OCR attributes */}
                      {ev.extractedMetadata && (
                        <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800/80 text-[11px] text-slate-300 space-y-1 mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                            Extracted OCR Metadata:
                          </span>
                          {ev.extractedMetadata.challanNumber && (
                            <p><strong>Challan No:</strong> {ev.extractedMetadata.challanNumber}</p>
                          )}
                          {ev.extractedMetadata.fineAmount && (
                            <p><strong>Fine Amount:</strong> {ev.extractedMetadata.fineAmount}</p>
                          )}
                          {ev.extractedMetadata.sectionOrRule && (
                            <p><strong>Section:</strong> {ev.extractedMetadata.sectionOrRule}</p>
                          )}
                          {ev.extractedMetadata.vehicleNumber && (
                            <p><strong>Vehicle:</strong> {ev.extractedMetadata.vehicleNumber}</p>
                          )}
                          {ev.extractedMetadata.incidentTime && (
                            <p><strong>Time:</strong> {ev.extractedMetadata.incidentTime}</p>
                          )}
                        </div>
                      )}

                      <p className="text-xs text-slate-400 italic">{ev.notes}</p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-500 flex items-center justify-between">
                      <span>Uploaded {ev.uploadDate}</span>
                      <span className="text-emerald-400">Integrity Verified</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TIMELINE */}
        {activeTab === 'timeline' && (
          <IncidentTimeline events={currentCase.timeline} />
        )}

        {/* TAB 4: CLAIM VS RULE VS EVIDENCE (CORE USP) */}
        {activeTab === 'claim-rule' && currentCase.claimVsRule && (
          <ClaimVsRuleMatrix data={currentCase.claimVsRule} />
        )}

        {/* TAB 5: RESOLUTION PATH */}
        {activeTab === 'resolution' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="mb-6 pb-3 border-b border-slate-800">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Send className="w-4 h-4 text-indigo-400" /> Official Resolution Pathway
                </h3>
                <p className="text-xs text-slate-400">
                  Step-by-step procedural roadmap for official grievance portals and dispute benches
                </p>
              </div>

              <div className="space-y-4">
                {currentCase.resolutionStages.map((st) => (
                  <div
                    key={st.step}
                    className={`rounded-xl p-4 border transition-all ${
                      st.status === 'COMPLETED'
                        ? 'bg-slate-950/90 border-emerald-500/40'
                        : st.status === 'IN_PROGRESS'
                        ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500/30'
                        : 'bg-slate-950/50 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
                            st.status === 'COMPLETED'
                              ? 'bg-emerald-600 text-white'
                              : st.status === 'IN_PROGRESS'
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {st.status === 'COMPLETED' ? '✓' : st.step}
                        </span>
                        <h4 className="text-sm font-bold text-white">{st.title}</h4>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          SLA: {st.timeframe}
                        </span>
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                            st.status === 'COMPLETED'
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : st.status === 'IN_PROGRESS'
                              ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}
                        >
                          {st.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 mb-3 leading-relaxed">{st.description}</p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
                      <div className="flex items-center gap-2 text-slate-400">
                        <span>Responsible Authority:</span>
                        <strong className="text-slate-200">{st.responsibleAuthority}</strong>
                      </div>

                      {st.portalUrl && (
                        <a
                          href={st.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:text-emerald-300"
                        >
                          Open {st.portalName || 'Portal'} <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: GENERATED COMPLAINT */}
        {activeTab === 'complaint' && currentCase.complaint && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-indigo-400" /> Formal Dispute Representation
                  </h3>
                  <p className="text-xs text-slate-400">
                    Strictly grounded in user-provided facts and retrieved statutory text
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={handleCopyComplaint}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'Copied to Clipboard!' : 'Copy Petition'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>
              </div>

              {/* Formatted Legal Petition Preview */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 sm:p-8 font-serif text-slate-200 space-y-6 text-sm leading-relaxed shadow-inner">
                {/* Header */}
                <div className="border-b border-slate-800 pb-4">
                  <span className="text-xs font-sans uppercase font-bold text-slate-500 block mb-1">
                    To:
                  </span>
                  <p className="font-semibold text-white">{currentCase.complaint.recipientAuthority}</p>
                </div>

                {/* Subject */}
                <div>
                  <span className="text-xs font-sans uppercase font-bold text-slate-500 block mb-1">
                    Subject:
                  </span>
                  <p className="font-bold text-white text-base underline decoration-indigo-500 underline-offset-4">
                    {currentCase.complaint.subject}
                  </p>
                </div>

                {/* Facts */}
                <div>
                  <h4 className="text-xs font-sans uppercase font-bold tracking-wider text-indigo-400 mb-2">
                    Statement of Facts:
                  </h4>
                  <ol className="list-decimal pl-5 space-y-2">
                    {currentCase.complaint.statementOfFacts.map((fact, idx) => (
                      <li key={idx}>{fact}</li>
                    ))}
                  </ol>
                </div>

                {/* Evidence */}
                <div>
                  <h4 className="text-xs font-sans uppercase font-bold tracking-wider text-emerald-400 mb-2">
                    Corroborating Evidence Submitted:
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
                    {currentCase.complaint.evidenceSubmitted.map((ev, idx) => (
                      <li key={idx}>{ev}</li>
                    ))}
                  </ul>
                </div>

                {/* Statutory grounds */}
                <div>
                  <h4 className="text-xs font-sans uppercase font-bold tracking-wider text-amber-400 mb-2">
                    Applicable Statutory Provisions:
                  </h4>
                  <div className="space-y-2">
                    {currentCase.complaint.applicableProvisions.map((pr, idx) => (
                      <div key={idx} className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs">
                        <span className="font-bold text-white block">
                          {pr.act} — {pr.section}
                        </span>
                        <p className="text-slate-300 mt-0.5">{pr.principle}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prayer / Redressal */}
                <div>
                  <h4 className="text-xs font-sans uppercase font-bold tracking-wider text-indigo-400 mb-2">
                    Prayer / Redressal Sought:
                  </h4>
                  <ol className="list-decimal pl-5 space-y-1">
                    {currentCase.complaint.redressalRequested.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ol>
                </div>

                {/* Sign-off */}
                <div className="pt-6 border-t border-slate-800 text-xs font-sans flex flex-col sm:flex-row justify-between text-slate-400 gap-2">
                  <div>
                    <p>Respectfully submitted,</p>
                    <p className="font-bold text-white mt-1">Aggrieved Citizen / Vehicle Owner</p>
                    <p>{currentCase.complaint.generatedAt}</p>
                  </div>
                  <div className="text-right sm:self-end text-[10px] text-slate-500">
                    Organized via NyayaTrace AI Platform
                  </div>
                </div>
              </div>

              {/* Warning box */}
              <div className="mt-4 p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-xs text-amber-300/90 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{currentCase.complaint.disclaimer}</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: CASE TRACKER */}
        {activeTab === 'tracker' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-indigo-400" /> Case Status Progression & Audit Log
                  </h3>
                  <p className="text-xs text-slate-400">
                    Live timeline of case actions, responses received, and escalation stages
                  </p>
                </div>

                <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold">
                  Current Status: {currentCase.status}
                </span>
              </div>

              {/* Progression Stepper */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-8">
                {[
                  'Draft',
                  'Evidence Collection',
                  'Ready to Submit',
                  'Submitted',
                  'Awaiting Response',
                  'Resolved',
                  'Escalation Required',
                ].map((st, i) => {
                  const isCurrent = currentCase.status === st;
                  return (
                    <div
                      key={st}
                      className={`p-2.5 rounded-xl border text-center text-xs font-semibold ${
                        isCurrent
                          ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30'
                          : 'bg-slate-950 border-slate-800 text-slate-500'
                      }`}
                    >
                      <span className="text-[10px] block opacity-60">Stage {i + 1}</span>
                      <span className="truncate block mt-0.5">{st}</span>
                    </div>
                  );
                })}
              </div>

              {/* Updates History */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Case Activity History
                </h4>
                {currentCase.updates.map((up) => (
                  <div
                    key={up.id}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{up.title}</span>
                        {up.statusChangeTo && (
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            → {up.statusChangeTo}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{up.description}</p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 shrink-0">
                      {up.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
