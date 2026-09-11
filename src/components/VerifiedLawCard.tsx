'use client';

import { useState } from 'react';
import { Scale, ExternalLink, ShieldCheck, ChevronDown, ChevronUp, BookOpen, Clock } from 'lucide-react';
import { LegalSection } from '@/lib/types';

interface VerifiedLawCardProps {
  section: LegalSection;
  showFullByDefault?: boolean;
}

// Brown + Beige Verified Law Card
export default function VerifiedLawCard({ section, showFullByDefault = false }: VerifiedLawCardProps) {
  const [expanded, setExpanded] = useState(showFullByDefault);

  return (
    <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(45,24,16,0.04)] hover:shadow-md transition-all">
      {/* Verified Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-[#f0e7d8]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#2d1810] text-[#c49a38] flex items-center justify-center font-bold text-xs">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-[#6b442b] block">
              {section.actName}
            </span>
            <h4 className="text-sm sm:text-base font-bold text-[#2d1810] flex items-center gap-1.5">
              <span>{section.sectionNumber}:</span>
              <span>{section.sectionTitle}</span>
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#faf6ee] text-[#5c4333] border border-[#e6dac6]">
            {section.jurisdictionName}
          </span>
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#edf7f0] text-[#245e3f] border border-[#b8e0c5] flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#245e3f]" /> Verified Official Source
          </span>
        </div>
      </div>

      {/* Simple Explanation */}
      <div className="mb-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c6248] block mb-1">
          What the Rule Says (Simple Explanation)
        </span>
        <p className="text-sm text-[#23160e] leading-relaxed bg-[#fbf8f1] p-3.5 rounded-xl border border-[#e6dac6]">
          {section.simpleExplanation}
        </p>
      </div>

      {/* Evidentiary Standard */}
      {section.evidentiaryStandard && (
        <div className="mb-4 text-xs">
          <span className="font-semibold text-[#4a2a19] block mb-1">
            Required Proof / Evidentiary Standard:
          </span>
          <p className="text-[#5c4333] bg-[#fdf5e7] border border-[#edd3a4] p-2.5 rounded-xl leading-relaxed">
            {section.evidentiaryStandard}
          </p>
        </div>
      )}

      {/* Official Legal Text (Collapsible) */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between text-xs font-semibold text-[#5c4333] hover:text-[#2d1810] py-1 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#c49a38]" />
            Official Legal Text (Verbatim)
          </span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-[#8c6248]" />}
        </button>

        {expanded && (
          <div className="mt-2.5 p-3.5 rounded-xl bg-[#faf6ee] border border-[#e6dac6] font-mono text-[11px] text-[#2d1810] whitespace-pre-line leading-relaxed">
            {section.sectionText}
          </div>
        )}
      </div>

      {/* Source Citation Footer */}
      <div className="mt-4 pt-3 border-t border-[#f0e7d8] flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-[#8c6248] gap-2">
        <div className="flex items-center gap-3">
          <span>
            Source: <strong className="text-[#2d1810]">{section.officialSourceName}</strong>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#c49a38]" /> Verified: {section.lastVerified}
          </span>
        </div>

        <a
          href={section.officialSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#2d1810] hover:text-[#6b442b] flex items-center gap-1 text-[11px] underline underline-offset-2"
        >
          View on Official Repository <ExternalLink className="w-3 h-3 text-[#c49a38]" />
        </a>
      </div>
    </div>
  );
}
