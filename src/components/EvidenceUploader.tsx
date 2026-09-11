'use client';

import { useRef, useState } from 'react';
import { UploadCloud, Loader2, FileText, CheckCircle2, Shield, Lock, FileCheck } from 'lucide-react';
import { EvidenceItem } from '@/lib/types';

interface EvidenceUploaderProps {
  onEvidenceAdded: (item: EvidenceItem) => void;
  caseId?: string;
  className?: string;
  onContinueWithoutEvidence?: () => void;
}

// EVIDENCE UPLOAD:
// Brown + Beige Secure Legal Document Vault
// "Do you have any documents or photos?"
// "Don't have evidence right now? You can continue."
// "✓ Evidence added"
export default function EvidenceUploader({
  onEvidenceAdded,
  caseId = 'TEMP',
  className = '',
  onContinueWithoutEvidence,
}: EvidenceUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [selectedType, setSelectedType] = useState('Document / Letter');
  const [fileNote, setFileNote] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const evidenceTypes = [
    'Document / Letter',
    'Photograph / Screenshot',
    'Receipt / Bill',
    'Official Notice / Challan',
    'Video Recording',
    'Audio Recording',
    'Medical Record',
    'Witness Statement',
  ];

  const handleRealUpload = async (file: File) => {
    if (file.size > 25 * 1024 * 1024) {
      alert('File size must be less than 25MB.');
      return;
    }

    setUploading(true);
    setUploadSuccess(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('caseId', caseId);
      formData.append('type', selectedType);
      formData.append('notes', fileNote);

      const response = await fetch('/api/evidence/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Upload failed');
      }

      if (data.evidence) {
        onEvidenceAdded(data.evidence);
        setFileNote('');
        setUploadSuccess(`✓ Evidence added: "${file.name}"`);
        setTimeout(() => setUploadSuccess(null), 5000);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Could not upload file. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleSimulatedQuickEvidence = (name: string, type: string) => {
    const mockItem: EvidenceItem = {
      id: `EVD-${Date.now()}`,
      caseId: caseId,
      fileName: name,
      fileUrl: `/uploads/${name}`,
      fileSizeBytes: 524288,
      mimeType: 'application/pdf',
      uploadDate: new Date().toISOString(),
      type: type,
      status: 'Processed',
      notes: fileNote || 'Citizen uploaded supporting document.',
    };

    onEvidenceAdded(mockItem);
    setUploadSuccess(`✓ Evidence added: "${name}"`);
    setTimeout(() => setUploadSuccess(null), 5000);
  };

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Evidence Vault Header Badge */}
      <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-7 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#f0e7d8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#2d1810] text-[#c49a38] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#2d1810]">Secure Legal Vault</h3>
              <p className="text-[11px] text-[#8c6248]">
                Protected digital evidence repository
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#edf7f0] text-[#245e3f] border border-[#b8e0c5] flex items-center gap-1">
            <Shield className="w-3 h-3" /> Encrypted & Private
          </span>
        </div>

        {/* Success Alert: "✓ Evidence added" */}
        {uploadSuccess && (
          <div className="bg-[#edf7f0] border border-[#b8e0c5] rounded-xl p-3.5 flex items-center gap-2.5 text-xs font-bold text-[#245e3f] animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-[#245e3f] shrink-0" />
            <span>{uploadSuccess}</span>
          </div>
        )}

        {/* Evidence Category Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#4a2a19] block">
            What type of file is this?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {evidenceTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-3 py-2 rounded-xl text-xs text-left border transition-all ${
                  selectedType === type
                    ? 'bg-[#2d1810] text-[#fbf8f1] border-[#2d1810] font-bold shadow-sm'
                    : 'bg-[#faf6ee] text-[#5c4333] border-[#e6dac6] hover:bg-[#f5efe0]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Notes */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#4a2a19] block">
            Brief Description / Note (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g., 'Examination fee payment debit receipt from bank app'..."
            value={fileNote}
            onChange={(e) => setFileNote(e.target.value)}
            className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2.5 text-xs text-[#23160e] placeholder-[#8c6248] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
          />
        </div>

        {/* Drag & Drop Area */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#d9caa8] hover:border-[#2d1810] bg-[#faf6ee] hover:bg-[#f5efe0] rounded-2xl p-8 text-center cursor-pointer transition-all space-y-3"
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*,application/pdf,video/*,audio/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleRealUpload(e.target.files[0]);
              }
            }}
          />

          <div className="w-12 h-12 rounded-full bg-[#f7edd4] text-[#785210] mx-auto flex items-center justify-center border border-[#deb862]">
            {uploading ? (
              <Loader2 className="w-6 h-6 animate-spin text-[#2d1810]" />
            ) : (
              <UploadCloud className="w-6 h-6 text-[#2d1810]" />
            )}
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-bold text-[#2d1810]">
              {uploading ? 'Vaulting document...' : 'Click to select or drag and drop files'}
            </h4>
            <p className="text-xs text-[#5c4333]">
              PDF, Photos, Receipts, Notices, Screenshots, Audio or Video (Up to 25MB)
            </p>
          </div>
        </div>

        {/* Quick Demo Pre-fills for Instant Testing */}
        <div className="pt-2 border-t border-[#f0e7d8] space-y-2">
          <span className="text-[11px] font-bold text-[#8c6248] block">
            Quick Add Supporting Files:
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              { name: 'College_Examination_Notice.pdf', type: 'Official Notice / Challan' },
              { name: 'Bank_Debit_Screenshot.png', type: 'Receipt / Bill' },
              { name: 'Red_Light_Signal_Dashcam.mp4', type: 'Video Recording' },
              { name: 'Medical_Discharge_Summary.pdf', type: 'Medical Record' },
            ].map((demo) => (
              <button
                key={demo.name}
                type="button"
                onClick={() => handleSimulatedQuickEvidence(demo.name, demo.type)}
                className="px-2.5 py-1 rounded-lg text-xs bg-[#f5efe0] hover:bg-[#ebdcb9] text-[#2d1810] border border-[#d9caa8] transition-colors flex items-center gap-1.5"
              >
                <FileCheck className="w-3 h-3 text-[#245e3f]" />
                <span>+ {demo.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skip / Continue Without Evidence */}
        {onContinueWithoutEvidence && (
          <div className="pt-3 text-center">
            <button
              type="button"
              onClick={onContinueWithoutEvidence}
              className="text-xs text-[#6b442b] hover:text-[#2d1810] underline underline-offset-4 font-semibold transition-colors"
            >
              Don&apos;t have evidence right now? You can continue.
            </button>
          </div>
        )}
      </div>
    </div>
  );
}