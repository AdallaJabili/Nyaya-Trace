'use client';

import { useState } from 'react';
import {
  Lock,
  Database,
  PlusCircle,
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  ExternalLink,
  BookOpen,
  Activity,
  Layers,
} from 'lucide-react';
import { VERIFIED_ACTS, VERIFIED_SECTIONS, getCustomIngestedSections } from '@/lib/legal-store';
import { LegalSection, LegalStatus } from '@/lib/types';

export default function AdminLegalManagementPage() {
  const customSections = getCustomIngestedSections();
  const allSections = [...customSections, ...VERIFIED_SECTIONS];

  // Ingestion form state
  const [actName, setActName] = useState('The Bharatiya Nyaya Sanhita, 2023');
  const [sectionNumber, setSectionNumber] = useState('Section 281');
  const [sectionTitle, setSectionTitle] = useState('Rash driving or riding on a public way');
  const [sectionText, setSectionText] = useState(
    'Whoever drives any vehicle, or rides, on any public way in a manner so rash or negligent as to endanger human life, or to be likely to cause hurt or injury to any other person, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine which may extend to one thousand rupees, or with both.'
  );
  const [simpleExplanation, setSimpleExplanation] = useState(
    'Replaces Section 279 IPC under the new penal code. Prohibits rash or negligent driving that endangers life on public roads.'
  );
  const [jurisdiction, setJurisdiction] = useState<'JUR-CENTRAL' | 'JUR-TELANGANA'>('JUR-CENTRAL');
  const [officialSourceUrl, setOfficialSourceUrl] = useState('https://www.indiacode.nic.in/handle/123456789/22026');
  const [status, setStatus] = useState<LegalStatus>('CURRENT');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleIngest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage('');

    try {
      const res = await fetch('/api/admin/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          actName,
          sectionNumber,
          sectionTitle,
          sectionText,
          simpleExplanation,
          jurisdiction,
          officialSourceUrl,
          status,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccessMessage(`✓ Successfully added: ${actName} - ${sectionNumber}`);
        setTimeout(() => setSuccessMessage(''), 5000);
      }
    } catch (err) {
      console.error(err);
      alert('Ingestion failed. Please check inputs.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(45,24,16,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#785210] bg-[#f7edd4] px-2.5 py-0.5 rounded border border-[#deb862]">
                Official Legal Repository Admin
              </span>
              <span className="text-xs text-[#8c6248]">•</span>
              <span className="text-xs text-[#245e3f] font-semibold">Strict Provenance Standard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
              Statutory Ingestion & Management
            </h1>
            <p className="text-xs sm:text-sm text-[#5c4333] mt-0.5">
              Ingest verified statutes from India Code (indiacode.nic.in) and state gazettes.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#2d1810] bg-[#faf6ee] border border-[#e6dac6] px-3 py-1.5 rounded-xl">
            <Database className="w-4 h-4 text-[#c49a38]" />
            <span>{allSections.length} Statutes Indexed</span>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-5">
          <h2 className="text-base font-bold text-[#2d1810] flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-[#c49a38]" />
            Add New Verified Statute
          </h2>

          {successMessage && (
            <div className="p-3 bg-[#edf7f0] border border-[#b8e0c5] rounded-xl text-xs font-bold text-[#245e3f]">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleIngest} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#4a2a19] block mb-1">Act / Code Name</label>
                <input
                  type="text"
                  value={actName}
                  onChange={(e) => setActName(e.target.value)}
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#4a2a19] block mb-1">Section / Regulation Number</label>
                <input
                  type="text"
                  value={sectionNumber}
                  onChange={(e) => setSectionNumber(e.target.value)}
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#4a2a19] block mb-1">Section Title</label>
              <input
                type="text"
                value={sectionTitle}
                onChange={(e) => setSectionTitle(e.target.value)}
                className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#4a2a19] block mb-1">Simple Explanation for Citizens</label>
              <textarea
                rows={2}
                value={simpleExplanation}
                onChange={(e) => setSimpleExplanation(e.target.value)}
                className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#4a2a19] block mb-1">Official Legal Text (Verbatim)</label>
              <textarea
                rows={3}
                value={sectionText}
                onChange={(e) => setSectionText(e.target.value)}
                className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] font-mono focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#4a2a19] block mb-1">Official Repository URL</label>
                <input
                  type="url"
                  value={officialSourceUrl}
                  onChange={(e) => setOfficialSourceUrl(e.target.value)}
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#4a2a19] block mb-1">Jurisdiction</label>
                <select
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value as any)}
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-3.5 py-2 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                >
                  <option value="JUR-CENTRAL">Central / All India</option>
                  <option value="JUR-TELANGANA">Telangana State</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] text-xs font-bold shadow-sm transition-all"
            >
              {isSubmitting ? 'Ingesting...' : 'Ingest Statute into Repository'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
