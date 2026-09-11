'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Clock, PlusCircle, Filter, FileCheck, ArrowLeft, Calendar } from 'lucide-react';
import IncidentTimeline from '@/components/IncidentTimeline';
import { getStoredCases } from '@/lib/case-store';
import { TimelineEvent, TimelineSourceType, CaseRecord } from '@/lib/types';

export default function TimelinePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
          <p className="text-xs">Loading Timeline...</p>
        </div>
      }
    >
      <TimelineContent />
    </Suspense>
  );
}

function TimelineContent() {
  const searchParams = useSearchParams();
  const caseIdParam = searchParams.get('caseId');

  const [allCases, setAllCases] = useState<CaseRecord[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [sourceFilter, setSourceFilter] = useState<'ALL' | TimelineSourceType>('ALL');

  useEffect(() => {
    const cases = getStoredCases();
    setAllCases(cases);
    const target = (caseIdParam && cases.find((c) => c.id === caseIdParam)) || cases[0];
    if (target) {
      setSelectedCaseId(target.id);
      setEvents(target.timeline || []);
    }
  }, [caseIdParam]);

  const activeCase = allCases.find((c) => c.id === selectedCaseId) || allCases[0];

  // Add event modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('11:00 AM');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [newEventSource, setNewEventSource] = useState<TimelineSourceType>('USER STATEMENT');

  const filteredEvents = events.filter((e) => {
    if (sourceFilter !== 'ALL' && e.sourceType !== sourceFilter) return false;
    return true;
  });

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle) return;

    const newEvt: TimelineEvent = {
      id: `TLE-${Date.now()}`,
      caseId: activeCase.id,
      timestamp: new Date().toISOString(),
      timeFormatted: newEventTime,
      title: newEventTitle,
      description: newEventDesc,
      sourceType: newEventSource,
    };

    setEvents((prev) => [...prev, newEvt]);
    setShowAddModal(false);
    setNewEventTitle('');
    setNewEventDesc('');
  };

  return (
    <div className="min-h-screen bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Temporal Reconstruction
              </span>
              <span className="text-xs text-slate-500">•</span>
              <span className="text-xs text-slate-400">Source-Attributed Chronology</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
              <Clock className="w-7 h-7 text-indigo-400" />
              AI Incident Timeline
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Every occurrence mapped to verified timestamps with explicit evidence citations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md self-start sm:self-auto transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Event Milestone</span>
          </button>
        </div>

        {/* Case Switcher & Source Filter */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <span className="text-xs font-bold text-slate-400 shrink-0">Active Case:</span>
            {allCases.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setSelectedCaseId(c.id);
                  setEvents(c.timeline);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCaseId === c.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {c.id} ({c.category})
              </button>
            ))}
          </div>

          {/* Source filters */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            {(['ALL', 'EVIDENCE SUPPORTED', 'USER STATEMENT', 'UNVERIFIED'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSourceFilter(s)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  sourceFilter === s
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Component */}
        <IncidentTimeline events={filteredEvents} />

        {/* ADD EVENT MODAL */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
              <h3 className="text-base font-bold text-white">Add Timeline Milestone</h3>

              <form onSubmit={handleAddEvent} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Event Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Police officer issued verbal challan"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Time Formatted</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10:27 AM"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Source Attribution</label>
                  <select
                    value={newEventSource}
                    onChange={(e) => setNewEventSource(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="USER STATEMENT">USER STATEMENT (Citizen Statement)</option>
                    <option value="EVIDENCE SUPPORTED">EVIDENCE SUPPORTED (Backed by Uploaded File)</option>
                    <option value="UNVERIFIED">UNVERIFIED (Pending Corroboration)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Detailed explanation of this event..."
                    value={newEventDesc}
                    onChange={(e) => setNewEventDesc(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="pt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500"
                  >
                    Save Milestone
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
