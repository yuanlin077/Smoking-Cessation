import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { PD_DRUG_INTERACTIONS, PK_DRUG_INTERACTIONS } from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { Callout, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module11Interactions() {
  const { navigateToModule, setActiveView } = useConsultation();
  const [query, setQuery] = useState('');

  const filteredPK = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PK_DRUG_INTERACTIONS;
    return PK_DRUG_INTERACTIONS.filter(
      (r) => r.drug.toLowerCase().includes(q) || r.impact.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredPD = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PD_DRUG_INTERACTIONS;
    return PD_DRUG_INTERACTIONS.filter(
      (r) => r.drug.toLowerCase().includes(q) || r.impact.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="11"
        title="Drug Interactions with Smoking (PAHs)"
        subtitle="Pharmacokinetic and pharmacodynamic interactions driven by polycyclic aromatic hydrocarbons (PAHs) in tobacco smoke (FBM 2019 Appendix 6 — PDF pp.43–44 / printed pp.42–43; adapted from Kroon 2007)."
        authority="FBM 2019 (PDF pp.43–44)"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m10')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 10
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m12')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Quit Plan
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      <Callout tone="warn" title="Crucial Clinical Mechanism — Smoke Causes Induction, Not Nicotine">
        Polycyclic aromatic hydrocarbons (PAHs) in tobacco smoke induce hepatic enzymes (especially{' '}
        <strong>CYP1A2</strong>). When a smoker stops smoking — even while using NRT — enzyme
        induction reverses, causing plasma levels of drugs like <strong>clozapine</strong>,{' '}
        <strong>olanzapine</strong>, <strong>theophylline</strong>, <strong>warfarin</strong>, and{' '}
        <strong>methadone</strong> to rise. Alert the prescribing doctor promptly for dose review
        or therapeutic drug / INR monitoring.{' '}
        <button
          type="button"
          onClick={() => setActiveView('pathways')}
          className="font-semibold underline cursor-pointer"
        >
          Open Referral Pathways →
        </button>
      </Callout>

      <div className="relative max-w-md">
        <Search
          className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search drug name or impact (e.g., clozapine, INR, warfarin)…"
          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg"
        />
      </div>

      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#EFF6FC]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Pharmacokinetic Drug Interactions with Tobacco Smoking ({filteredPK.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3 w-48">Drug</th>
                <th className="px-5 py-3">Clinical Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredPK.length === 0 ? (
                <tr>
                  <td colSpan={2} className="px-5 py-6 text-center text-[#64748B] text-xs">
                    No pharmacokinetic interactions match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredPK.map((row) => (
                  <tr key={row.drug} className="hover:bg-[#FAFBFD] align-top">
                    <td className="px-5 py-3.5 font-semibold text-[#0F172A]">{row.drug}</td>
                    <td className="px-5 py-3.5 text-[#334155] leading-relaxed">{row.impact}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#FEF8EC]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Pharmacodynamic Drug Interactions with Tobacco Smoking ({filteredPD.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3 w-48">Drug</th>
                <th className="px-5 py-3">Clinical Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredPD.length === 0 ? (
                <tr>
                  <td colSpan={2} className="px-5 py-6 text-center text-[#64748B] text-xs">
                    No pharmacodynamic interactions match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredPD.map((row) => (
                  <tr key={row.drug} className="hover:bg-[#FAFBFD] align-top">
                    <td className="px-5 py-3.5 font-semibold text-[#0F172A]">{row.drug}</td>
                    <td className="px-5 py-3.5 text-[#334155] leading-relaxed">{row.impact}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-xs text-[#64748B] italic">
        Adapted from Lisa A. Kroon, <em>Drug Interactions with Smoking</em>. Am J Health-Syst Pharm
        Vol 64, Sep 15, 2007 (reproduced in KKM FBM 2nd Ed. 2019, PDF p.44).
      </p>
    </div>
  );
}
