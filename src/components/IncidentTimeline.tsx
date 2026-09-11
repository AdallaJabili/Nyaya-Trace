'use client';

import { Clock, FileCheck, User, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import { TimelineEvent } from '@/lib/types';

interface IncidentTimelineProps {
  events: TimelineEvent[];
}

export default function IncidentTimeline({ events }: IncidentTimelineProps) {
  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-400" /> Chronological Incident Timeline
          </h3>
          <p className="text-xs text-slate-400">
            Reconstructed sequence of occurrences with verifiable source attribution
          </p>
        </div>

        {/* Source legend */}
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold">
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> EVIDENCE SUPPORTED
          </span>
          <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> USER STATEMENT
          </span>
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> UNVERIFIED
          </span>
        </div>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
        {sortedEvents.map((evt, idx) => {
          const isEvidence = evt.sourceType === 'EVIDENCE SUPPORTED';
          const isUser = evt.sourceType === 'USER STATEMENT';

          return (
            <div key={evt.id || idx} className="relative group">
              {/* Dot marker */}
              <div
                className={`absolute -left-6 sm:-left-8 top-1 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-transform group-hover:scale-110 ${
                  isEvidence
                    ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                    : isUser
                    ? 'bg-blue-950 border-blue-500 text-blue-400'
                    : 'bg-amber-950 border-amber-500 text-amber-400'
                }`}
              >
                {isEvidence ? (
                  <FileCheck className="w-2.5 h-2.5" />
                ) : (
                  <User className="w-2.5 h-2.5" />
                )}
              </div>

              {/* Event card */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3.5 sm:p-4 hover:border-slate-700 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-400">
                      {evt.timeFormatted}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-white">{evt.title}</h4>
                  </div>

                  <span
                    className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border self-start sm:self-auto ${
                      isEvidence
                        ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                        : isUser
                        ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                        : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                    }`}
                  >
                    Source: {evt.sourceType}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{evt.description}</p>

                {evt.evidenceFileName && (
                  <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-emerald-400">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Linked Evidence: </span>
                    <span className="font-medium text-slate-200">{evt.evidenceFileName}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
