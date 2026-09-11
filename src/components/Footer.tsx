import Link from 'next/link';
import { Scale, ShieldCheck, ExternalLink, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2d1810] text-[#d9caa8] text-sm border-t border-[#4a2a19]">
      {/* Notice Banner */}
      <div className="bg-[#1f100a] py-3.5 px-4 sm:px-6 lg:px-8 border-b border-[#3b1f13]">
        <div className="max-w-7xl mx-auto flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-[#deb862] shrink-0 mt-0.5" />
          <div className="text-xs text-[#e6dac6] leading-relaxed">
            <strong className="text-[#deb862] font-semibold">Important Legal Notice: </strong>
            NyayaTrace provides digital legal information and grievance organization to help citizens understand procedures.
            It does not declare anyone definitely right or wrong, and is not a substitute for formal legal counsel. Always verify details with official government repositories.
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#4a2a19] flex items-center justify-center text-[#c49a38] shadow-sm border border-[#6b442b]">
                <Scale className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-[#fbf8f1] tracking-tight">NyayaTrace</span>
            </div>
            <p className="text-xs text-[#b8a691] max-w-sm leading-relaxed">
              Making law simple, accessible, and actionable for every citizen.
              Organize evidence, understand official rules, and resolve disputes step by step.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#deb862] font-medium pt-1">
              <ShieldCheck className="w-4 h-4 text-[#9ad4ab]" />
              <span className="text-[#e6dac6]">Grounded in Verified India Code Repositories</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#deb862]">
              Quick Navigation
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/" className="hover:text-[#fbf8f1] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/report" className="hover:text-[#fbf8f1] transition-colors">
                  Report a Problem
                </Link>
              </li>
              <li>
                <Link href="/claim-rule-evidence" className="hover:text-[#fbf8f1] transition-colors">
                  Claim vs Rule vs Evidence
                </Link>
              </li>
              <li>
                <Link href="/cases" className="hover:text-[#fbf8f1] transition-colors">
                  My Cases
                </Link>
              </li>
              <li>
                <Link href="/vault" className="hover:text-[#fbf8f1] transition-colors">
                  Evidence Vault
                </Link>
              </li>
              <li>
                <Link href="/law-explorer" className="hover:text-[#fbf8f1] transition-colors">
                  Explore Laws
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Portals */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#deb862]">
              Official Government Portals
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href="https://www.indiacode.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fbf8f1] transition-colors flex items-center gap-1"
                >
                  India Code <ExternalLink className="w-3 h-3 text-[#8c6248]" />
                </a>
              </li>
              <li>
                <a
                  href="https://pgportal.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fbf8f1] transition-colors flex items-center gap-1"
                >
                  CPGRAMS Grievance Portal <ExternalLink className="w-3 h-3 text-[#8c6248]" />
                </a>
              </li>
              <li>
                <a
                  href="https://echallan.parivahan.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fbf8f1] transition-colors flex items-center gap-1"
                >
                  Parivahan eChallan <ExternalLink className="w-3 h-3 text-[#8c6248]" />
                </a>
              </li>
              <li>
                <a
                  href="https://e-jagriti.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fbf8f1] transition-colors flex items-center gap-1"
                >
                  Consumer e-Jagriti <ExternalLink className="w-3 h-3 text-[#8c6248]" />
                </a>
              </li>
              <li>
                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fbf8f1] transition-colors flex items-center gap-1"
                >
                  National Cyber Portal (1930) <ExternalLink className="w-3 h-3 text-[#8c6248]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#3b1f13] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8c6248]">
          <p>© {new Date().getFullYear()} NyayaTrace. Designed for Citizen Empowerment.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[#e6dac6] transition-colors">
              Privacy & Legal Terms
            </Link>
            <span>•</span>
            <Link href="/admin" className="hover:text-[#e6dac6] transition-colors">
              Legal Repository Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
