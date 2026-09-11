'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, ArrowRight, ArrowLeft, Shield, Calendar, Clock, MapPin, User, Check, Mic } from 'lucide-react';
import WorkflowStepper from '@/components/WorkflowStepper';
import VoiceRecorder from '@/components/VoiceRecorder';
import { IncidentCategory } from '@/lib/types';
import { upsertStoredCase } from '@/lib/case-store';

// REPORT INCIDENT PAGE:
// Step-by-step form:
// Q1: "What happened?" (large text box + voice recording option)
// Q2: "Where did this happen?" (College / Education, Traffic, Hospital, Police, Consumer, Workplace, Cyber, Housing, Other)
// Q3: "When did this happen?" (Date & Time)
// Q4: "Who was involved?" (Optional)
// Navigation: [ Back ] [ Continue ]
export default function ReportIncidentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fbf8f1] flex items-center justify-center text-[#5c4333]">
          <p className="text-xs">Loading form...</p>
        </div>
      }
    >
      <ReportIncidentContent />
    </Suspense>
  );
}

function ReportIncidentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as IncidentCategory) || 'Education';

  const [step, setStep] = useState<number>(1);
  const [statement, setStatement] = useState(
    'My college charged an additional examination fee without providing any formal receipt or prior notice. They claimed the fee is mandatory for lab maintenance.'
  );
  const [category, setCategory] = useState<IncidentCategory>(initialCategory);
  const [location, setLocation] = useState('Hyderabad, Telangana');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('11:00 AM');
  const [authorityInvolved, setAuthorityInvolved] = useState('College Administration / Examination Cell');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { label: 'College / Education', value: 'Education' as IncidentCategory },
    { label: 'Traffic Notice / Challan', value: 'Traffic' as IncidentCategory },
    { label: 'Hospital / Healthcare', value: 'Hospital / Healthcare' as IncidentCategory },
    { label: 'Police / Station', value: 'Police' as IncidentCategory },
    { label: 'Consumer & Purchase', value: 'Consumer' as IncidentCategory },
    { label: 'Workplace & Salary', value: 'Workplace' as IncidentCategory },
    { label: 'Cyber / Online Payment', value: 'Cyber Incident' as IncidentCategory },
    { label: 'Housing & Rent', value: 'Housing / Property' as IncidentCategory },
    { label: 'Other Public Services', value: 'Other' as IncidentCategory },
  ];

  const handleNext = () => {
    if (step === 1 && !statement.trim()) {
      alert('Please describe what happened.');
      return;
    }
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          statement,
          category,
          date,
          time,
          location,
          authority: authorityInvolved,
          jurisdiction: 'Telangana',
        }),
      });

      const data = await res.json();
      if (data.success && data.caseId) {
        if (data.case) {
          upsertStoredCase(data.case);
        }
        // Direct transition straight to Evidence Vault for this specific Case ID
        router.push(`/vault?caseId=${data.caseId}`);
      } else {
        router.push('/vault');
      }
    } catch (error) {
      console.error('Submission error:', error);
      router.push('/vault');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf8f1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <WorkflowStepper currentStep={1} />

        {/* Card Form */}
        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-3xl p-6 sm:p-9 shadow-[0_2px_8px_rgba(45,24,16,0.05)] space-y-6">
          {/* Progress header inside card */}
          <div className="flex items-center justify-between pb-4 border-b border-[#f0e7d8]">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#2d1810] text-[#c49a38] text-xs font-bold flex items-center justify-center">
                {step}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c6248]">
                Question {step} of 4
              </span>
            </div>

            <span className="text-xs text-[#5c4333]">
              {step === 1 && 'What Happened'}
              {step === 2 && 'Where / Sector'}
              {step === 3 && 'When'}
              {step === 4 && 'Who Was Involved'}
            </span>
          </div>

          {/* STEP 1: WHAT HAPPENED */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
                  What happened?
                </h1>
                <p className="text-xs sm:text-sm text-[#5c4333]">
                  Describe in your own words. There is no need to know legal terms or section numbers.
                </p>
              </div>

              <div className="space-y-3">
                <textarea
                  rows={6}
                  value={statement}
                  onChange={(e) => setStatement(e.target.value)}
                  placeholder="Example: My college charged me an extra examination fee of ₹2,500 without providing a formal receipt or reason. When asked, the accounts staff refused to provide written documentation..."
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-2xl p-4 text-sm text-[#23160e] placeholder-[#8c6248] focus:bg-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#2d1810] leading-relaxed resize-y"
                />

                {/* Voice Option */}
                <div className="bg-[#fbf8f1] border border-[#e6dac6] rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#2d1810] text-[#c49a38] flex items-center justify-center">
                      <Mic className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#2d1810]">Prefer to speak?</h4>
                      <p className="text-[11px] text-[#5c4333]">
                        Click record to dictate in English, Hindi, or Telugu.
                      </p>
                    </div>
                  </div>
                  <VoiceRecorder
                    onTranscriptReady={(text: string) => {
                      setStatement((prev) => (prev ? `${prev} ${text}` : text));
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: WHERE DID THIS HAPPEN? */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
                  Where did this happen?
                </h1>
                <p className="text-xs sm:text-sm text-[#5c4333]">
                  Select the category that best matches your situation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {categories.map((c) => {
                  const isSelected = category === c.value;
                  return (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setCategory(c.value)}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-start justify-between ${
                        isSelected
                          ? 'bg-[#2d1810] text-[#fbf8f1] border-[#2d1810] font-bold shadow-md'
                          : 'bg-[#faf6ee] text-[#5c4333] border-[#e6dac6] hover:bg-[#f5efe0]'
                      }`}
                    >
                      <span className="text-xs">{c.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-[#c49a38] shrink-0 ml-1" />}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 space-y-1.5">
                <label className="text-xs font-bold text-[#4a2a19] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#c49a38]" />
                  <span>City / Location</span>
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Hyderabad, Telangana"
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-4 py-2.5 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                />
              </div>
            </div>
          )}

          {/* STEP 3: WHEN DID THIS HAPPEN? */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
                  When did this happen?
                </h1>
                <p className="text-xs sm:text-sm text-[#5c4333]">
                  Approximate dates are acceptable if exact timestamps are not available.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#4a2a19] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#c49a38]" />
                    <span>Incident Date</span>
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-4 py-2.5 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#4a2a19] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#c49a38]" />
                    <span>Approximate Time</span>
                  </label>
                  <input
                    type="text"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="e.g. 11:30 AM"
                    className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-4 py-2.5 text-xs text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: WHO WAS INVOLVED? */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
                  Who was involved?
                </h1>
                <p className="text-xs sm:text-sm text-[#5c4333]">
                  Name the institution, official, shop, or department involved (Optional).
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#4a2a19] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#c49a38]" />
                  <span>Authority, Organization, or Person</span>
                </label>
                <input
                  type="text"
                  value={authorityInvolved}
                  onChange={(e) => setAuthorityInvolved(e.target.value)}
                  placeholder="e.g. College Examination Cell / Traffic Police Unit / E-commerce Seller"
                  className="w-full bg-[#faf6ee] border border-[#e6dac6] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#23160e] focus:bg-[#ffffff] focus:outline-none focus:ring-1 focus:ring-[#2d1810]"
                />
              </div>

              <div className="bg-[#f7edd4] border border-[#deb862] rounded-2xl p-4 text-xs text-[#785210] space-y-1">
                <p className="font-bold">Next: Evidence Vault</p>
                <p>
                  You will be able to attach receipts, photos, notices, or screenshots once in the next step. If you don&apos;t have them now, you can skip.
                </p>
              </div>
            </div>
          )}

          {/* Action Navigation: [ Back ] [ Continue ] */}
          <div className="pt-4 border-t border-[#f0e7d8] flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="px-5 py-2.5 rounded-xl border border-[#d9caa8] bg-[#f5efe0] text-xs font-bold text-[#2d1810] hover:bg-[#ebdcb9] flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting}
              className="px-7 py-3 rounded-xl bg-[#2d1810] hover:bg-[#422418] text-xs sm:text-sm font-bold text-[#fbf8f1] shadow-md transition-all flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#c49a38]" />
                  <span>Understanding your information...</span>
                </>
              ) : step === 4 ? (
                <>
                  <span>Save & Add Evidence</span>
                  <ArrowRight className="w-4 h-4 text-[#c49a38]" />
                </>
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4 text-[#c49a38]" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
