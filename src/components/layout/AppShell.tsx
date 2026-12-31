import React, { useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';
import { MODULE_LIST } from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { TopViewId } from '../../types/clinical';

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeView,
    setActiveView,
    activeModule,
    navigateToModule,
    hasUrgentFlag,
    hasDoctorReferralFlag,
  } = useConsultation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: TopViewId; label: string }[] = [
    { id: 'modules', label: 'Modules' },
    { id: 'pathways', label: 'Pathways' },
    { id: 'verification', label: 'Verification' },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0] px-4 lg:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
            aria-label="Toggle module navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => navigateToModule('m1')}
            className="text-[17px] font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Smoking Cessation
          </button>
        </div>

        {/* Zone 2: 3 concise single-line text nav links (Scripts tab removed) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveView(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                  isActive
                    ? 'text-[#0B5E9E] border-[#0B5E9E]'
                    : 'text-[#475569] border-transparent hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B5E9E] rounded-lg hover:bg-[#08497C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Print View
          </button>
        </div>
      </header>

      {/* Mobile View Switcher */}
      <div className="no-print md:hidden bg-white border-b border-[#E2E8F0] px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveView(item.id)}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
              activeView === item.id
                ? 'text-[#0B5E9E] border-[#0B5E9E]'
                : 'text-[#64748B] border-transparent'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Body Layout */}
      <div className="flex-1 flex min-w-0 relative">
        {/* Left Sidebar Navigation */}
        <aside
          className={`no-print fixed lg:sticky top-16 left-0 z-20 h-[calc(100vh-4rem)] w-[272px] shrink-0 bg-white border-r border-[#E2E8F0] flex flex-col transition-transform duration-200 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Live Patient Safety Notice if flags toggled in Module 03 */}
          {(hasUrgentFlag || hasDoctorReferralFlag) && (
            <button
              type="button"
              onClick={() => {
                navigateToModule('m2');
                setMobileMenuOpen(false);
              }}
              className={`mx-4 mt-4 px-3 py-2.5 rounded-lg border text-left text-xs leading-snug cursor-pointer ${
                hasUrgentFlag
                  ? 'bg-[#FEF3F2] border-[#F7C7C3] text-[#7A1912]'
                  : 'bg-[#FEF8EC] border-[#F5D597] text-[#6E3406]'
              }`}
            >
              <span className="font-semibold block">
                {hasUrgentFlag ? 'Urgent Referral Flag Active' : 'Doctor Review Flag Active'}
              </span>
              <span className="opacity-90">Open Module 02 Red Flags &amp; Referral →</span>
            </button>
          )}

          {/* 12 Modules Directory */}
          <div className="flex-1 overflow-y-auto px-3 py-4">
            <p className="px-2 text-xs font-medium text-[#64748B] mb-2">
              Clinical Modules
            </p>
            <ul className="space-y-0.5">
              {MODULE_LIST.map((mod) => {
                const isSelected = activeView === 'modules' && activeModule === mod.id;
                return (
                  <li key={mod.id}>
                    <button
                      type="button"
                      onClick={() => {
                        navigateToModule(mod.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#EFF6FC] text-[#0B5E9E] font-semibold'
                          : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                      }`}
                    >
                      <span
                        className={`font-mono tabular-nums text-xs w-5 shrink-0 ${
                          isSelected ? 'text-[#0B5E9E]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {mod.num}
                      </span>
                      <span className="truncate">{mod.shortTitle}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Primary Guideline Reference Footer inside Sidebar */}
          <div className="px-4 py-3.5 border-t border-[#E2E8F0] text-[11px] leading-relaxed text-[#64748B]">
            <p className="font-medium text-[#334155]">Primary References</p>
            <p>KKM FBM 2nd Ed. 2019 (PDF pp.22–44)</p>
          </div>
        </aside>

        {/* Backdrop for mobile sidebar */}
        {mobileMenuOpen && (
          <div
            className="no-print fixed inset-0 top-16 z-10 bg-black/25 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0">
          <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-10 py-8 panel-enter">
            {children}
          </div>

          <footer className="no-print max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-10 py-8 mt-6 border-t border-[#E2E8F0]">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 text-xs leading-relaxed text-[#64748B]">
              <p className="max-w-3xl">
                <strong className="text-[#334155] font-semibold">Clinical Disclaimer:</strong>{' '}
                This module is a standardised NRT reference and teleconsultation support tool for
                registered pharmacists in Malaysia, aligned with the KKM Pharmacotherapy Smoking
                Cessation Guideline (2nd Ed. 2019, PDF pp.22–44) and 16-hour Nicotine Patch
                product guidance. It does not replace independent clinical judgement,
                medical diagnosis, prescribing authority under the Poisons Act 1952, or local
                institutional protocols. Consultation drafts are stored locally in your browser
                only.
              </p>
              <button
                type="button"
                onClick={() => setActiveView('verification')}
                className="text-[#0B5E9E] hover:underline whitespace-nowrap shrink-0 font-medium cursor-pointer"
              >
                View Verification Audit
              </button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
