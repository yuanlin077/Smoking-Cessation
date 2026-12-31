import { useState } from 'react';
import { VERIFICATION_AUDIT_ITEMS } from '../../data/referralAndAuditData';
import { Callout, ModuleHeader } from '../ui/ClinicalPrimitives';

export function VerificationAuditView() {
  const [filter, setFilter] = useState<'all' | 'verify-page' | 'verify-protocol' | 'aligned'>('all');

  const items = VERIFICATION_AUDIT_ITEMS.filter((item) =>
    filter === 'all' ? true : item.status === filter
  );

  const countVerifyPage = VERIFICATION_AUDIT_ITEMS.filter((i) => i.status === 'verify-page').length;
  const countVerifyProto = VERIFICATION_AUDIT_ITEMS.filter((i) => i.status === 'verify-protocol').length;
  const countAligned = VERIFICATION_AUDIT_ITEMS.filter((i) => i.status === 'aligned').length;

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="QA"
        title="Clinical Consistency & Guideline Verification Check"
        subtitle="Audit log confirming module sequence, English translations, excluded pages, and Nicotine Patch (16h) tapering alignment."
        authority="FBM 2019 PDF (pp.22–44)"
      />

      <Callout tone="info" title="Source Basis &amp; Requested Scope Exclusions">
        Modules 01–12 combine the restored{' '}
        <strong>Introduction, Red Flags &amp; Medical Screening</strong> sections with the uploaded{' '}
        <strong>KKM Garispanduan Farmakoterapi Berhenti Merokok (2nd Ed. 2019)</strong> PDF pages
        22–44 (translated into English), <strong>MI &amp; 5Rs</strong>, and KKM&apos;s{' '}
        <strong>12Ms strategy</strong>. Excluded items remain omitted: IC, Code, RN, Household
        Income, Education, Telephone lines, Important Dates &amp; Types of Treatment, Assessment of
        Motivation to Stop Smoking, Importance/Confidence Rulers, CO Level (PDF p.24 Sec. 5.3),
        tracking forms/DASS (PDF pp.25–33), non-NRT therapies (PDF p.36), and all Suggested
        Counselling Scripts. Module 07 incorporates optional treatment selection plus tapering and
        counselling points for the <strong>Nicotine Patch (16h)</strong>, Module 09 covers{' '}
        <strong>Withdrawal Symptoms &amp; NRT Side Effects</strong>, Module 10 covers{' '}
        <strong>Challenges &amp; Relapses</strong>, and Module 12 compiles the auto-synced{' '}
        <strong>Quit Plan</strong>.
      </Callout>

      {/* Summary Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#F5D597] rounded-xl p-5">
          <p className="text-xs text-[#64748B]">Verify Wording / Page Refs</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#B45309] mt-1">
            {countVerifyPage}
          </p>
        </div>
        <div className="bg-white border border-[#F7C7C3] rounded-xl p-5">
          <p className="text-xs text-[#64748B]">Verify Protocol / Regulatory Status</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#B42318] mt-1">
            {countVerifyProto}
          </p>
        </div>
        <div className="bg-white border border-[#B6E1CE] rounded-xl p-5">
          <p className="text-xs text-[#64748B]">Aligned with Attached PDF / Source</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#0F7652] mt-1">
            {countAligned}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EBF0F5] rounded-lg w-fit">
        {(
          [
            { id: 'all', label: 'All Items' },
            { id: 'verify-page', label: 'Wording / Refs' },
            { id: 'verify-protocol', label: 'Protocol / NPRA' },
            { id: 'aligned', label: 'Aligned' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Audit Table */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-3">Module &amp; Topic</th>
                <th className="px-5 py-3 whitespace-nowrap">Status</th>
                <th className="px-5 py-3">Current Module Statement</th>
                <th className="px-5 py-3">Owner Verification Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {items.map((item) => (
                <tr key={item.id} className="align-top hover:bg-[#FAFBFD]">
                  <td className="px-5 py-4 min-w-[190px]">
                    <p className="font-semibold text-[#0F172A]">{item.topic}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{item.module}</p>
                    <p className="text-[11px] text-[#0B5E9E] mt-1">{item.sourceReference}</p>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-xs font-semibold">
                    {item.status === 'aligned' && (
                      <span className="text-[#0F7652]">Aligned</span>
                    )}
                    {item.status === 'verify-page' && (
                      <span className="text-[#B45309]">Verify Wording</span>
                    )}
                    {item.status === 'verify-protocol' && (
                      <span className="text-[#B42318]">Verify Protocol</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-[#334155] leading-relaxed min-w-[230px]">
                    {item.currentModuleStatement}
                  </td>
                  <td className="px-5 py-4 text-[#334155] leading-relaxed min-w-[250px]">
                    {item.actionRequired}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Primary References Citation List */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3 text-sm">
        <h2 className="text-base font-semibold text-[#0F172A]">Primary Clinical Sources Cited</h2>
        <ol className="list-decimal list-inside space-y-2 text-[#334155] leading-relaxed">
          <li>
            Pharmaceutical Services Programme, Ministry of Health Malaysia (KKM).{' '}
            <em>Garispanduan Farmakoterapi Berhenti Merokok (2nd Edition)</em>, 2019 — uploaded PDF
            pages 22–44 (printed pages 21–43).
          </li>
          <li>
            <em>Nicotine Patch (16-hour)</em> 12-week step-down tapering and application guide
            aligned with FBM 2019 (PDF p.35) and manufacturer product guidance.
          </li>
          <li>
            Fiore MC et al. <em>Treating Tobacco Use and Dependence: 2008 Update</em> (cited on PDF
            pp.39–40 for problems encountered by smokers).
          </li>
          <li>
            Prochaska JO &amp; DiClemente CC (1983) Transtheoretical Model (reproduced on PDF p.41).
          </li>
          <li>
            Kroon LA. <em>Drug Interactions with Smoking.</em> Am J Health-Syst Pharm 2007; 64 (cited
            on PDF p.44).
          </li>
          <li>
            National Pharmaceutical Regulatory Agency (NPRA) &amp; Laws of Malaysia —{' '}
            <em>Poisons Act 1952 (First Schedule, Poisons List)</em> for local NRT scheduling checks.
          </li>
        </ol>
      </section>
    </div>
  );
}
