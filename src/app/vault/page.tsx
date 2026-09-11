'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Lock, FileCheck, ArrowRight, Eye, Check, X, FileText } from 'lucide-react';
import EvidenceUploader from '@/components/EvidenceUploader';
import WorkflowStepper from '@/components/WorkflowStepper';
import { getStoredCases, addEvidenceToCase, upsertStoredCase } from '@/lib/case-store';
import { EvidenceItem, CaseRecord } from '@/lib/types';

// EVIDENCE UPLOAD:
// User uploads evidence ONLY ONCE.
// "Do you have any documents or photos?"
// "Don't have evidence right now? You can continue."
// "✓ Evidence added"
export default function EvidenceVaultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fbf8f1] flex items-center justify-center text-[#5c4333]">
          <p className="text-xs">Loading Evidence Vault...</p>
        </div>
      }
    >
      <EvidenceVaultContent />
    </Suspense>
  );
}

function EvidenceVaultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const caseIdParam = searchParams.get('caseId');

  const [allCases, setAllCases] = useState<CaseRecord[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(caseIdParam || '');
  const [previewItem, setPreviewItem] = useState<EvidenceItem | null>(null);

  useEffect(() => {
    const cases = getStoredCases();
    setAllCases(cases);

    if (caseIdParam) {
      setSelectedCaseId(caseIdParam);
      const localMatch = cases.find((c) => c.id === caseIdParam);
      if (!localMatch) {
        // Fetch from API in case it was created on server
        fetch(`/api/incidents/${caseIdParam}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.success && data.case) {
              upsertStoredCase(data.case);
              setAllCases(getStoredCases());
            }
          })
          .catch((err) => console.error('Error fetching case:', err));
      }
    } else if (cases.length > 0) {
      setSelectedCaseId(cases[0].id);
    }
  }, [caseIdParam]);

  // Strictly bind to the selected case. If caseIdParam is provided but not found yet, create empty container scoped to that ID
  const activeCase =
    allCases.find((c) => c.id === selectedCaseId) ||
    (caseIdParam
      ? {
          id: caseIdParam,
          userId: 'usr-citizen',
          title: `Case ${caseIdParam}`,
          category: 'General' as const,
          status: 'Evidence Collection' as const,
          authority: 'Local Authority',
          incidentDate: new Date().toISOString().split('T')[0],
          incidentTime: '10:00 AM',
          location: 'Reported Location',
          jurisdictionName: 'Telangana' as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          incident: {
            id: `inc-${caseIdParam}`,
            caseId: caseIdParam,
            category: 'General' as const,
            rawStatement: 'Citizen reported incident.',
            date: new Date().toISOString().split('T')[0],
            time: '10:00 AM',
            location: 'Reported Location',
            jurisdiction: 'Telangana' as const,
            aiSummary: 'Citizen case recorded.',
            mainIssue: 'Dispute matter',
            partiesInvolved: ['Citizen', 'Authority'],
            evidenceMentioned: [],
            missingInformation: [],
            possibleLegalCategory: 'General' as const,
            authorityInvolved: 'Local Authority',
            createdAt: new Date().toISOString(),
          },
          evidence: [],
          timeline: [],
          resolutionStages: [],
          updates: [],
        }
      : allCases[0]);

  const caseEvidence = activeCase?.evidence || [];

  const handleEvidenceAdded = (item: EvidenceItem) => {
    const targetId = activeCase?.id || selectedCaseId || caseIdParam || 'NYT-TEMP';
    const updated = addEvidenceToCase(targetId, item);
    if (updated) {
      setAllCases((prev) => {
        const idx = prev.findIndex((c) => c.id === updated.id);
        if (idx >= 0) {
          const clone = [...prev];
          clone[idx] = { ...updated };
          return clone;
        }
        return [updated, ...prev];
      });
      setSelectedCaseId(updated.id);
    }
  };

  const handleContinueWithoutEvidence = () => {
    router.push(`/claim-rule-evidence?caseId=${activeCase?.id || selectedCaseId || ''}`);
  };

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <WorkflowStepper currentStep={2} />

        {/* Case File Header */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#2d1810] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862]">
                CASE ID: {activeCase?.id}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#faf6ee] text-[#5c4333] border border-[#e6dac6] font-medium">
                {activeCase?.category}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#2d1810]">
              Do you have any documents or photos?
            </h1>
            <p className="text-xs sm:text-sm text-[#5c4333]">
              Upload your files here once. They will automatically be attached to your case and analysis.
            </p>
          </div>

          <button
            type="button"
            onClick={handleContinueWithoutEvidence}
            className="px-6 py-2.5 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs sm:text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto"
          >
            <span>Proceed to Analysis</span>
            <ArrowRight className="w-4 h-4 text-[#c49a38]" />
          </button>
        </div>

        {/* Evidence Uploader Component */}
        <EvidenceUploader
          caseId={activeCase?.id}
          onEvidenceAdded={handleEvidenceAdded}
          onContinueWithoutEvidence={handleContinueWithoutEvidence}
        />

        {/* Currently Vaulted Evidence List */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0e7d8]">
            <div>
              <h2 className="text-sm font-bold text-[#2d1810]">
                Vaulted Evidence Files ({caseEvidence.length})
              </h2>
              <p className="text-xs text-[#5c4333]">
                Files attached to this case file
              </p>
            </div>
            <span className="text-[10px] font-bold text-[#785210] bg-[#f7edd4] px-2.5 py-1 rounded-full border border-[#deb862]">
              Stored Locally & Encrypted
            </span>
          </div>

          {caseEvidence.length === 0 ? (
            <div className="p-8 text-center bg-[#faf6ee] rounded-xl border border-[#f0e7d8] space-y-2">
              <FileCheck className="w-8 h-8 text-[#8c6248] mx-auto opacity-50" />
              <p className="text-xs text-[#5c4333]">No evidence uploaded yet.</p>
              <p className="text-[11px] text-[#8c6248]">
                You can upload documents now or proceed without files.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {caseEvidence.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#faf6ee] border border-[#f0e7d8] hover:border-[#deb862] rounded-xl p-3.5 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#edf7f0] text-[#245e3f] border border-[#b8e0c5] flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-[#2d1810] truncate">
                        ✓ {item.fileName}
                      </h4>
                      <p className="text-[11px] text-[#8c6248]">
                        {item.type} • {item.notes || 'Supporting file'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="px-2.5 py-1 rounded-lg bg-[#ffffff] border border-[#e6dac6] hover:bg-[#f5efe0] text-xs font-semibold text-[#2d1810] flex items-center gap-1 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#8c6248]" />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal for preview */}
        {previewItem && (
          <div className="fixed inset-0 z-50 bg-[#2d1810]/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#ffffff] border border-[#deb862] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#f0e7d8]">
                <h3 className="text-sm font-bold text-[#2d1810] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#c49a38]" />
                  {previewItem.fileName}
                </h3>
                <button
                  onClick={() => setPreviewItem(null)}
                  className="p-1 rounded-lg hover:bg-[#faf6ee] text-[#8c6248]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 text-xs text-[#5c4333]">
                <p>
                  <strong>Type: </strong> {previewItem.type}
                </p>
                <p>
                  <strong>Date Vaulted: </strong> {new Date(previewItem.uploadDate).toLocaleString()}
                </p>
                <p>
                  <strong>Verification Status: </strong> Verified Local Asset
                </p>
                <p>
                  <strong>Citizen Notes: </strong> {previewItem.notes || 'None provided.'}
                </p>
              </div>

              <div className="pt-3 border-t border-[#f0e7d8] flex justify-end">
                <button
                  onClick={() => setPreviewItem(null)}
                  className="px-4 py-2 rounded-xl bg-[#2d1810] text-[#fbf8f1] text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
