'use client';

import { useState } from 'react';
import { Search, Scale, ShieldCheck, Filter, ExternalLink } from 'lucide-react';
import VerifiedLawCard from '@/components/VerifiedLawCard';
import { VERIFIED_SECTIONS, searchLegalProvisions } from '@/lib/legal-store';
import { LegalSection } from '@/lib/types';

// LAW EXPLORER:
// Clean legal search with Brown + Beige theme and verified India Code provisions
export default function LawExplorerPage() {
  const [query, setQuery] = useState('');
  const [jurisdiction, setJurisdiction] = useState<'ALL' | 'JUR-CENTRAL' | 'JUR-TELANGANA'>('ALL');

  const results: LegalSection[] = searchLegalProvisions(query, {
    jurisdiction: jurisdiction === 'ALL' ? undefined : jurisdiction,
  });

  const quickPillQueries = [
    { label: 'College Fees & Natural Justice', q: 'college fine' },
    { label: 'Traffic Signal & Red Light', q: 'red light' },
    { label: 'Medical Records (72 Hours)', q: 'medical records' },
    { label: 'Online Payment Fraud (Section 66D)', q: 'cyber fraud' },
    { label: 'Consumer Refund & Replacement', q: 'consumer refund' },
  ];

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(45,24,16,0.04)] text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#edf7f0] border border-[#b8e0c5] text-[#245e3f] text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-[#245e3f]" />
            <span>Verified Official Government Rules</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#2d1810]">
            Explore Verified Laws
          </h1>

          <p className="text-xs sm:text-sm text-[#5c4333] max-w-xl mx-auto">
            Search official Central and State rules written in plain words so every citizen can understand their rights and required evidentiary standards.
          </p>
        </div>

        {/* Search Input & Quick Searches */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 shadow-[0_1px_3px_rgba(45,24,16,0.04)] space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-[#8c6248] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by topic, e.g. 'college fine', 'red light', 'medical records'..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl pl-12 pr-4 py-3 text-sm text-[#23160e] placeholder-[#8c6248] focus:bg-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#2d1810]"
            />
          </div>

          {/* Quick pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#8c6248] font-medium">Common topics:</span>
            {quickPillQueries.map((pill) => (
              <button
                key={pill.label}
                type="button"
                onClick={() => setQuery(pill.q)}
                className="px-2.5 py-1 rounded-lg bg-[#faf6ee] hover:bg-[#f7edd4] hover:text-[#2d1810] text-[#5c4333] border border-[#e6dac6] text-xs transition-colors"
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Filter */}
          <div className="pt-2 border-t border-[#f0e7d8] flex items-center justify-between text-xs text-[#5c4333]">
            <div className="flex items-center gap-2">
              <span>Jurisdiction:</span>
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value as any)}
                className="bg-[#faf6ee] border border-[#e6dac6] rounded-lg px-2.5 py-1 text-xs text-[#2d1810] focus:outline-none"
              >
                <option value="ALL">All Jurisdictions</option>
                <option value="JUR-CENTRAL">Central / All India</option>
                <option value="JUR-TELANGANA">Telangana State</option>
              </select>
            </div>

            <span className="font-medium">{results.length} verified rule(s) found</span>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {results.length > 0 ? (
            results.map((sec) => <VerifiedLawCard key={sec.id} section={sec} />)
          ) : (
            <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-10 text-center text-xs text-[#8c6248]">
              No matching verified laws found. Try a simpler keyword.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
