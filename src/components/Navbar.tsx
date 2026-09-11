'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Scale, Menu, X, PlusCircle } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Minimal clean navigation
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Track Case', href: '/cases' },
    { label: 'Explore Laws', href: '/law-explorer' },
    { label: 'How It Works', href: '/#how-it-works' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#fbf8f1]/95 backdrop-blur-md border-b border-[#e6dac6] shadow-[0_1px_3px_rgba(45,24,16,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo: NyayaTrace + Scales of Justice emblem in chocolate brown & warm gold */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#2d1810] flex items-center justify-center text-[#c49a38] shadow-sm border border-[#4a2a19] transition-transform group-hover:scale-105">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-[#2d1810]">
                  NyayaTrace
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#f7edd4] text-[#785210] border border-[#deb862]">
                  Citizen Legal Guide
                </span>
              </div>
              <p className="text-[11px] text-[#8c6248] hidden sm:block">
                Justice • Evidence • Guidance
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#2d1810] font-bold bg-[#f5efe0] border border-[#e6dac6]'
                      : 'text-[#5c4333] hover:text-[#2d1810] hover:bg-[#f5efe0]/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/claim-rule-evidence"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#5c4333] hover:text-[#2d1810] hover:bg-[#f5efe0] border border-[#e6dac6] transition-colors"
            >
              Compare Claim vs Rule
            </Link>
            <Link
              id="nav-report-btn"
              href="/report"
              aria-label="Report a Problem"
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#2d1810] hover:bg-[#422418] text-[#fbf8f1] shadow-sm hover:shadow transition-all flex items-center gap-1.5 cursor-pointer relative z-10 select-none"
            >
              <PlusCircle className="w-4 h-4 text-[#c49a38] pointer-events-none" />
              <span className="pointer-events-none">Report a Problem</span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href="/report"
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#2d1810] text-[#fbf8f1]"
            >
              Report
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-[#5c4333] hover:text-[#2d1810] hover:bg-[#f5efe0]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e6dac6] bg-[#fbf8f1] px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#5c4333] hover:bg-[#f5efe0] hover:text-[#2d1810]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/claim-rule-evidence"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-[#5c4333] hover:bg-[#f5efe0] hover:text-[#2d1810]"
          >
            Compare Claim vs Rule
          </Link>
          <div className="pt-2 border-t border-[#e6dac6]">
            <Link
              href="/report"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-2.5 rounded-xl bg-[#2d1810] text-[#fbf8f1] font-bold text-sm shadow-sm"
            >
              Report a Problem
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
