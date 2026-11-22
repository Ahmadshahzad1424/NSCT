'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Terminal,
  Clock, 
  BookOpen, 
  FileText, 
  AlertTriangle, 
  Network, 
  BarChart3, 
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { useProgressStore } from '@/lib/store/useProgressStore';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const mistakes = useProgressStore((state) => state.mistakes);
  const mistakeCount = Object.keys(mistakes).length;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/mock-test', label: 'CBT Exam Simulator', icon: Clock, badge: '100 Qs' },
    { href: '/practice', label: 'Practice & Traps', icon: BookOpen },
    { href: '/knowledge-map', label: 'Knowledge Graph', icon: Network, badge: '149 Topics' },
    { href: '/ai-generator', label: 'AI Question Lab', icon: Sparkles, highlight: true },
    { href: '/notes', label: 'Cheat Sheets', icon: FileText },
    { href: '/analytics', label: 'Readiness Index', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-50 w-full max-w-full backdrop-blur-xl bg-[#090d16]/85 border-b border-slate-800/80 transition-colors">
      {/* SaaS Hairline Ambient Glow Line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 via-50% to-transparent pointer-events-none overflow-hidden" />

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center justify-between h-16 gap-3 lg:gap-6">
          
          {/* Logo & Brand */}
          <div className="flex items-center flex-shrink-0 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
              <div className="relative flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-b from-emerald-500/20 via-slate-900 to-slate-950 border border-emerald-500/30 shadow-[0_0_15px_-3px_rgba(16,185,129,0.25)] group-hover:border-emerald-400/50 group-hover:scale-105 transition-all duration-200">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400/80 shadow-[0_0_6px_rgba(52,211,153,0.8)]"></span>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-extrabold text-[16px] sm:text-[17px] tracking-tight text-white">
                    NSCT<span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">2027</span>
                  </span>
                  <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 font-bold tracking-wider">
                    CBT PRO
                  </span>
                </div>
                <span className="hidden sm:block text-[10px] text-slate-400 tracking-wider uppercase font-semibold mt-1 truncate">
                  HEC / VU Test Prep Terminal
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links (Visible on xl+ screens: 1280px+) */}
          <nav className="hidden xl:flex items-center gap-1 2xl:gap-1.5 flex-shrink-0">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-2.5 py-1.5 2xl:px-3 2xl:py-2 rounded-lg text-[13px] font-medium tracking-tight transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500/[0.08] text-emerald-300 border border-emerald-500/25 shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="hidden 2xl:inline-flex text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/60 font-medium">
                      {link.badge}
                    </span>
                  )}
                  {link.highlight && (
                    <span className="relative flex h-2 w-2 ml-0.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Action Widgets (Visible on xl+ screens) */}
          <div className="hidden xl:flex items-center gap-2 2xl:gap-2.5 flex-shrink-0">
            {/* Mistakes Bank Button */}
            <Link
              href="/mistakes"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 border whitespace-nowrap ${
                mounted && mistakeCount > 0
                  ? 'bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-500/20 shadow-[0_0_12px_-3px_rgba(244,63,94,0.3)]'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800/80 hover:bg-slate-800/80 hover:text-slate-200 hover:border-slate-700/60'
              }`}
              title="Mistake Bank: Review & Clear Inaccurate Answers"
            >
              <AlertTriangle className={`w-3.5 h-3.5 ${mounted && mistakeCount > 0 ? 'text-rose-400 animate-pulse' : 'text-slate-500'}`} />
              <span>Mistakes</span>
              {mounted && mistakeCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-rose-500 text-white">
                  {mistakeCount}
                </span>
              )}
            </Link>

            {/* Subtle Divider */}
            <div className="h-4 w-px bg-slate-800/90 mx-0.5" />

            {/* Live CBT Simulation CTA */}
            <Link
              href="/mock-test/live"
              className="relative group overflow-hidden px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-[0_0_20px_-3px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_-2px_rgba(16,185,129,0.5)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 whitespace-nowrap"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950/60 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-950"></span>
              </span>
              <span>Live CBT Exam</span>
            </Link>
          </div>

          {/* Tablet & Mobile Right Controls (Visible on screens < 1280px) */}
          <div className="flex xl:hidden items-center gap-2 flex-shrink-0">
            {/* Quick Live Exam CTA */}
            <Link
              href="/mock-test/live"
              className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-slate-950"></span>
              </span>
              <span>Live CBT Exam</span>
            </Link>

            {/* Mobile / Tablet Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 border border-slate-800/80 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (Full-width, zero horizontal overflow) */}
      {mobileMenuOpen && (
        <div className="xl:hidden w-full max-w-full border-b border-slate-800/90 bg-[#090d16]/95 backdrop-blur-2xl px-4 sm:px-6 pt-3 pb-6 space-y-1.5 animate-in slide-in-from-top-2 shadow-2xl">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[13px] font-semibold transition-all ${
                  isActive 
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25' 
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
          
          <div className="pt-3 mt-2 border-t border-slate-800/80 flex items-center justify-between px-1">
            <Link
              href="/mistakes"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-rose-400 flex items-center gap-1.5 hover:text-rose-300 transition-colors"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Mistakes ({mounted ? mistakeCount : 0})</span>
            </Link>
            <Link
              href="/resources"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              External Resources →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
