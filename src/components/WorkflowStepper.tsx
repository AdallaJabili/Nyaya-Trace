'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';

interface WorkflowStepperProps {
  currentStep?: number;
  interactive?: boolean;
}

// 7-step connected workflow:
// Problem -> Evidence -> Analysis -> Official Rule -> Next Step -> Complaint -> Track
export default function WorkflowStepper({ currentStep = 1, interactive = true }: WorkflowStepperProps) {
  const steps = [
    { num: 1, label: 'Problem', sub: 'Tell What Happened', href: '/report' },
    { num: 2, label: 'Evidence', sub: 'Add Documents', href: '/vault' },
    { num: 3, label: 'Analysis', sub: 'We Analyze It', href: '/claim-rule-evidence' },
    { num: 4, label: 'Official Rule', sub: 'Understand the Law', href: '/claim-rule-evidence' },
    { num: 5, label: 'Next Step', sub: 'See What You Can Do', href: '/resolution' },
    { num: 6, label: 'Complaint', sub: 'Draft Petition', href: '/complaints' },
    { num: 7, label: 'Track', sub: 'Track Your Case', href: '/cases' },
  ];

  return (
    <div className="w-full bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-4 sm:p-5 shadow-[0_1px_3px_rgba(45,24,16,0.04)]">
      <div className="flex items-center justify-between mb-3 text-xs font-medium">
        <span className="text-[#8c6248] uppercase tracking-wider font-bold text-[11px]">
          Step {currentStep} of 7
        </span>
        <span className="font-bold text-[#2d1810]">
          {steps[Math.min(currentStep - 1, steps.length - 1)]?.sub}
        </span>
      </div>

      {/* Connected progression cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {steps.map((step) => {
          const isActive = currentStep === step.num;
          const isPassed = currentStep > step.num;

          const content = (
            <div
              className={`rounded-xl p-2.5 sm:p-3 border transition-all text-left flex flex-col justify-between ${
                isActive
                  ? 'bg-[#f7edd4] border-[#c49a38] shadow-sm ring-1 ring-[#c49a38]'
                  : isPassed
                  ? 'bg-[#edf7f0] border-[#b8e0c5] text-[#2d1810]'
                  : 'bg-[#faf6ee] border-[#f0e7d8] text-[#8c6248]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                    isActive
                      ? 'bg-[#2d1810] text-[#c49a38]'
                      : isPassed
                      ? 'bg-[#245e3f] text-white'
                      : 'bg-[#e6dac6] text-[#6b442b]'
                  }`}
                >
                  {isPassed ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.num}
                </span>
                {step.num === 3 && (
                  <span className="text-[9px] uppercase font-bold text-[#785210] bg-[#f7edd4] px-1 rounded border border-[#deb862]">
                    Core
                  </span>
                )}
              </div>

              <div>
                <p className={`text-xs font-bold leading-tight ${isActive ? 'text-[#2d1810]' : 'text-[#4a2a19]'}`}>
                  {step.label}
                </p>
                <p className="text-[10px] text-[#8c6248] line-clamp-1 mt-0.5">
                  {step.sub}
                </p>
              </div>
            </div>
          );

          if (interactive) {
            return (
              <Link key={step.num} href={step.href} className="block h-full">
                {content}
              </Link>
            );
          }
          return <div key={step.num}>{content}</div>;
        })}
      </div>
    </div>
  );
}
