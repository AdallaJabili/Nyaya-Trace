'use client';

import Link from 'next/link';
import { ShieldCheck, Lock, AlertTriangle, Scale } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#fbf8f1] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#f7edd4] text-[#785210] border border-[#deb862] flex items-center justify-center mx-auto mb-2">
            <ShieldCheck className="w-5 h-5 text-[#c49a38]" />
          </div>
          <h1 className="text-3xl font-extrabold text-[#2d1810]">Privacy, Security & Legal Terms</h1>
          <p className="text-xs text-[#8c6248]">
            NyayaTrace Civic Legal Information Platform • Grounded in Official Statutory Repositories
          </p>
        </div>

        <div className="bg-[#ffffff] border border-[#e6dac6] rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-[#5c4333] leading-relaxed shadow-[0_1px_3px_rgba(45,24,16,0.04)]">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#2d1810] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#8a5712]" />
              1. Non-Legal Counsel Disclaimer
            </h2>
            <p>
              NyayaTrace is an automated citizen legal information and procedural organization system.
              It is not a law firm and does not provide legal representation or create an attorney-client relationship.
              All assessments, statutory citations, and procedural guidance are generated for informational transparency.
              Citizens must verify all information with official government sources or consult a licensed advocate before taking formal legal steps.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#2d1810] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#245e3f]" />
              2. Privacy & Evidence Vault Protection
            </h2>
            <p>
              Uploaded evidence (photographs, receipts, notices, medical records) is protected with local vault encryption.
              NyayaTrace does not sell user evidence or index personal identifiers in public search engines.
              Citizens are strictly advised never to upload banking passwords, UPI PINs, Aadhaar OTPs, or private biometric credentials.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#2d1810] flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#c49a38]" />
              3. Authoritative Source Grounding Standard
            </h2>
            <p>
              NyayaTrace strictly follows the architectural principle: <em>&ldquo;NO SOURCE = NO LEGAL CLAIM&rdquo;</em>.
              Our retrieval systems rely exclusively on verified statutory publications from India Code (indiacode.nic.in)
              and official gazettes. The system does NOT fabricate legal provisions, section numbers, or penalty schedules.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
