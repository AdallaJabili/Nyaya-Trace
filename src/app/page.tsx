'use client';

import Link from 'next/link';
import { ArrowRight, Scale, Shield, FileText, CheckCircle2, ChevronRight, HelpCircle, BookOpen, AlertCircle } from 'lucide-react';
import WorkflowStepper from '@/components/WorkflowStepper';

// HOMEPAGE:
// High performance zero-blocking initial load.
// Color theme: Rich Brown + Warm Beige + Muted Gold.
// Main heading: "Something happened? Let's help you understand what to do next."
// Supporting: "NyayaTrace helps you organize your evidence, understand relevant official rules, and prepare your next step."
// Main CTA: [ Report a Problem ]
// Visual: Problem -> Evidence -> Official Rule -> Next Step
export default function LandingPage() {
  const commonProblems = [
    { title: 'College / Education', desc: 'Arbitrary fees, withheld deposits, attendance, or unfair fines', href: '/report?category=Education' },
    { title: 'Traffic Notice', desc: 'Contested e-challans, wrong vehicle plates, or signal issues', href: '/report?category=Traffic' },
    { title: 'Hospital Records', desc: 'Denial of medical files within 72 hours, or billing opacity', href: '/report?category=Hospital' },
    { title: 'Consumer Issue', desc: 'Faulty items, unhonored guarantees, or refund refusals', href: '/report?category=Consumer' },
    { title: 'Cyber Incident', desc: 'Unauthorized UPI transfers, phishing links, immediate 1930 steps', href: '/report?category=Cyber' },
    { title: 'Workplace & Other', desc: 'Withheld salary, tenancy deposit disputes, municipal services', href: '/report?category=Workplace' },
  ];

  return (
    <div className="min-h-screen bg-[#fbf8f1] text-[#23160e] flex flex-col">
      {/* HERO SECTION */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[#e6dac6] bg-gradient-to-b from-[#ffffff] to-[#fbf8f1]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          {/* Subtle legal emblem badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f7edd4] border border-[#deb862] text-[#785210] text-xs font-semibold shadow-sm">
            <Scale className="w-3.5 h-3.5 text-[#c49a38]" />
            <span>Digital Citizen Legal Assistance • India Code Grounded</span>
          </div>

          {/* Core Citizen Headline */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#2d1810] leading-tight">
            Something happened?<br />
            <span className="text-[#6b442b]">
              Let&apos;s help you understand what to do next.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-xl text-[#5c4333] max-w-2xl mx-auto leading-relaxed">
            NyayaTrace helps you organize your evidence, understand relevant official rules, and prepare your next step.
          </p>

          {/* Action Buttons: [ Report a Problem ] [ Track Your Case ] [ Claim vs Rule ] */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              id="hero-report-btn"
              href="/report"
              aria-label="Report a Problem"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-base font-bold bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] shadow-[0_4px_14px_rgba(45,24,16,0.2)] hover:shadow-[0_6px_20px_rgba(45,24,16,0.3)] transition-all flex items-center justify-center gap-2.5 relative z-10 cursor-pointer select-none"
            >
              <span className="pointer-events-none">Report a Problem</span>
              <ArrowRight className="w-5 h-5 text-[#c49a38] pointer-events-none" />
            </Link>

            <Link
              id="hero-track-case-btn"
              href="/cases"
              aria-label="Track Your Case"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-bold bg-[#ffffff] hover:bg-[#faf6ee] text-[#2d1810] border border-[#d9caa8] hover:border-[#c49a38] shadow-sm transition-all flex items-center justify-center gap-2 relative z-10 cursor-pointer select-none"
            >
              <FileText className="w-4 h-4 text-[#c49a38] pointer-events-none" />
              <span className="pointer-events-none">Track Your Case</span>
            </Link>

            <Link
              href="/claim-rule-evidence"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-semibold bg-[#f5efe0] hover:bg-[#ebdcb9] text-[#2d1810] border border-[#d9caa8] transition-all flex items-center justify-center gap-2 relative z-10 cursor-pointer select-none"
            >
              <span className="pointer-events-none">Claim vs Rule vs Evidence</span>
            </Link>
          </div>

          <p className="text-xs text-[#8c6248] font-medium">
            Upload your documents and we&apos;ll organize the information for you.
          </p>

          {/* Subtle Legal-Themed Illustration: Problem -> Evidence -> Official Rule -> Next Step */}
          <div className="pt-8 max-w-3xl mx-auto">
            <div className="bg-[#ffffff] rounded-2xl border border-[#e6dac6] p-5 sm:p-7 shadow-[0_2px_8px_rgba(45,24,16,0.04)]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c6248] block mb-4 text-center">
                Problem → Evidence → Official Rule → Next Step
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                {/* 1. Problem - Interactive Link to /report */}
                <Link
                  href="/report"
                  className="bg-[#faf6ee] hover:bg-[#f5efe0] p-3.5 rounded-xl border border-[#f0e7d8] hover:border-[#c49a38] space-y-1.5 transition-all hover:-translate-y-0.5 block cursor-pointer group shadow-sm"
                >
                  <div className="w-8 h-8 rounded-full bg-[#2d1810] text-[#c49a38] group-hover:scale-105 font-bold text-xs mx-auto flex items-center justify-center shadow-sm pointer-events-none transition-transform">
                    1
                  </div>
                  <h4 className="text-xs font-bold text-[#2d1810] group-hover:text-[#4a2a19] pointer-events-none">Problem</h4>
                  <p className="text-[11px] text-[#5c4333] pointer-events-none">Report in plain words</p>
                </Link>

                {/* 2. Evidence */}
                <div className="bg-[#faf6ee] p-3.5 rounded-xl border border-[#f0e7d8] space-y-1.5 transition-transform hover:-translate-y-0.5">
                  <div className="w-8 h-8 rounded-full bg-[#4a2a19] text-[#deb862] font-bold text-xs mx-auto flex items-center justify-center shadow-sm">
                    2
                  </div>
                  <h4 className="text-xs font-bold text-[#2d1810]">Evidence</h4>
                  <p className="text-[11px] text-[#5c4333]">Vaulted once securely</p>
                </div>

                {/* 3. Official Rule */}
                <div className="bg-[#faf6ee] p-3.5 rounded-xl border border-[#f0e7d8] space-y-1.5 transition-transform hover:-translate-y-0.5">
                  <div className="w-8 h-8 rounded-full bg-[#6b442b] text-[#f7edd4] font-bold text-xs mx-auto flex items-center justify-center shadow-sm">
                    3
                  </div>
                  <h4 className="text-xs font-bold text-[#2d1810]">Official Rule</h4>
                  <p className="text-[11px] text-[#5c4333]">Verified India Code</p>
                </div>

                {/* 4. Next Step */}
                <div className="bg-[#faf6ee] p-3.5 rounded-xl border border-[#f0e7d8] space-y-1.5 transition-transform hover:-translate-y-0.5">
                  <div className="w-8 h-8 rounded-full bg-[#245e3f] text-[#fbf8f1] font-bold text-xs mx-auto flex items-center justify-center shadow-sm">
                    4
                  </div>
                  <h4 className="text-xs font-bold text-[#2d1810]">Next Step</h4>
                  <p className="text-[11px] text-[#5c4333]">Petition & resolution</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full Workflow Stepper */}
          <div className="mt-8 text-left">
            <WorkflowStepper currentStep={1} interactive={true} />
          </div>
        </div>
      </section>

      {/* CORE USP: CLAIM VS RULE VS EVIDENCE */}
      <section className="py-14 sm:py-18 border-b border-[#e6dac6] bg-[#f5efe0]/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#785210] bg-[#f7edd4] px-3 py-1 rounded-full border border-[#deb862]">
              Core Foundation
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
              Claim vs Rule vs Evidence
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4333]">
              We help you compare what happened, what the authority alleges, and what the law says without complicated legal jargon.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { q: '1. What happened?', a: 'Your statement recorded in your own everyday language.' },
              { q: '2. What does the authority claim?', a: 'The specific allegation, fee notice, or penalty.' },
              { q: '3. What official rule applies?', a: 'Verified statutes from India Code and State gazettes.' },
              { q: '4. What does your evidence show?', a: 'Uploaded receipts, notices, screenshots, or dashcam.' },
              { q: '5. What information is missing?', a: 'Surfacing gaps so you know what is still needed.' },
              { q: '6. What should you do next?', a: 'Step-by-step guidance and an editable grievance draft.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-4 space-y-1.5 shadow-[0_1px_3px_rgba(45,24,16,0.03)] hover:border-[#cfbc9e] transition-colors">
                <h3 className="text-xs font-bold text-[#2d1810] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c49a38]" />
                  {item.q}
                </h3>
                <p className="text-xs text-[#5c4333] pl-3">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href="/claim-rule-evidence"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#2d1810] hover:text-[#6b442b] underline underline-offset-4"
            >
              <span>Explore live comparison matrix</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#c49a38]" />
            </Link>
          </div>
        </div>
      </section>

      {/* COMMON PROBLEMS SELECTOR */}
      <section className="py-14 sm:py-18 border-b border-[#e6dac6] bg-[#ffffff]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
              What type of issue occurred?
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4333]">
              Choose your category to immediately receive tailored questions, evidentiary checklists, and relevant rules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {commonProblems.map((prob) => (
              <Link
                key={prob.title}
                href={prob.href}
                className="group bg-[#fbf8f1] hover:bg-[#faf6ee] border border-[#e6dac6] hover:border-[#c49a38] rounded-2xl p-5 transition-all shadow-[0_1px_2px_rgba(45,24,16,0.03)] hover:shadow-md flex flex-col justify-between space-y-3"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#2d1810] group-hover:text-[#4a2a19] flex items-center justify-between">
                    <span>{prob.title}</span>
                    <ChevronRight className="w-4 h-4 text-[#8c6248] group-hover:text-[#2d1810] transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="text-xs text-[#5c4333] mt-1 leading-relaxed">
                    {prob.desc}
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-[#6b442b] group-hover:text-[#2d1810] flex items-center gap-1">
                  Start report <ArrowRight className="w-3 h-3 text-[#c49a38]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-14 sm:py-20 border-b border-[#e6dac6] bg-[#fbf8f1]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8c6248]">
              Citizen Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2d1810]">
              How NyayaTrace Works
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4333]">
              Simple, transparent steps designed so anyone without legal background can organize and assert their case.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 space-y-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#2d1810] text-[#c49a38] flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h3 className="text-base font-bold text-[#2d1810]">Tell Us What Happened</h3>
              <p className="text-xs text-[#5c4333] leading-relaxed">
                Describe the incident in everyday language or speak via voice. Upload receipts, notices, or photos once to your secure Evidence Vault.
              </p>
            </div>

            <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 space-y-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#4a2a19] text-[#deb862] flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h3 className="text-base font-bold text-[#2d1810]">Understand the Official Rule</h3>
              <p className="text-xs text-[#5c4333] leading-relaxed">
                We compare what you stated against the authority&apos;s allegations and official laws from India Code, clearly showing what is missing.
              </p>
            </div>

            <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 space-y-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#245e3f] text-[#fbf8f1] flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h3 className="text-base font-bold text-[#2d1810]">Take Action With Confidence</h3>
              <p className="text-xs text-[#5c4333] leading-relaxed">
                Get practical next steps, download a professionally formatted grievance petition, and track your case status till resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECONDARY OPTIONS / FAST NAVIGATION */}
      <section className="py-12 bg-[#ffffff]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#faf6ee] border border-[#e6dac6] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-bold text-[#2d1810]">
                Ready to organize your legal matter?
              </h3>
              <p className="text-xs sm:text-sm text-[#5c4333]">
                Free, private, and grounded in official government repositories.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/cases"
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#2d1810] hover:bg-[#ebdcb9] border border-[#d9caa8] bg-[#f5efe0] transition-colors flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#c49a38]" />
                <span>Track Your Case</span>
              </Link>
              <Link
                href="/law-explorer"
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#2d1810] hover:bg-[#ebdcb9] border border-[#d9caa8] bg-[#f5efe0] transition-colors"
              >
                Explore Laws
              </Link>
              <Link
                href="/report"
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] shadow-sm transition-all"
              >
                Report a Problem
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
