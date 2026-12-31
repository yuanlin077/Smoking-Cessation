import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NRT_SIDE_EFFECTS_GUIDE, WITHDRAWAL_SYMPTOMS_GUIDE } from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { Callout, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module09Withdrawal() {
  const { assessment, setAssessment, navigateToModule } = useConsultation();

  const toggleSymptom = (symptom: string) => {
    setAssessment((prev) => {
      const active = prev.activeWithdrawalSymptoms.includes(symptom);
      return {
        ...prev,
        activeWithdrawalSymptoms: active
          ? prev.activeWithdrawalSymptoms.filter((s) => s !== symptom)
          : [...prev.activeWithdrawalSymptoms, symptom],
      };
    });
  };

  const toggleSideEffect = (label: string) => {
    setAssessment((prev) => {
      const active = prev.activeNrtSideEffects.includes(label);
      return {
        ...prev,
        activeNrtSideEffects: active
          ? prev.activeNrtSideEffects.filter((s) => s !== label)
          : [...prev.activeNrtSideEffects, label],
      };
    });
  };

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="09"
        title="Withdrawal Symptoms & Side Effects"
        subtitle="Tick active nicotine withdrawal symptoms and NRT side effects reported during consultation — selected items and management guidance automatically reflect in the Module 12 Quit Plan."
        authority="FBM 2019 (PDF p.26, p.34–35, p.38)"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m8')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 08
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m10')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Challenges &amp; Relapses
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      <Callout tone="info" title="Reassuring Patients Early &amp; Auto-Sync">
        Nicotine withdrawal symptoms are temporary signs that the body is adjusting to life without
        cigarette smoke, while most mild NRT side effects improve once dosing or technique is
        corrected. Any item ticked below automatically reflects in the{' '}
        <strong>Module 12 Quit Plan</strong>.
      </Callout>

      {/* Part A: Withdrawal Symptoms */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4 bg-[#F8FAFC]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            A) Nicotine Withdrawal Symptoms &amp; Coping Strategies
          </h2>
          <span className="text-xs text-[#64748B] font-mono tabular-nums whitespace-nowrap">
            {assessment.activeWithdrawalSymptoms.length} selected
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-4 py-3 w-12 text-center">Active</th>
                <th className="px-5 py-3 w-56">Withdrawal Symptom</th>
                <th className="px-5 py-3">Coping Strategies</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {WITHDRAWAL_SYMPTOMS_GUIDE.map((row) => {
                const isActive = assessment.activeWithdrawalSymptoms.includes(row.symptom);
                return (
                  <tr
                    key={row.symptom}
                    className={`align-top transition-colors ${
                      isActive ? 'bg-[#EFF6FC]/60' : 'hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <td className="px-4 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isActive}
                        onChange={() => toggleSymptom(row.symptom)}
                        aria-label={`Mark ${row.symptom} as active`}
                        className="w-4 h-4 accent-[#0B5E9E] cursor-pointer mt-0.5"
                      />
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#0F172A]">{row.symptom}</td>
                    <td className="px-5 py-4 text-[#334155]">
                      <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
                        {row.strategies.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Part B: NRT Side Effects & Management */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4 bg-[#FEF8EC]">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              B) NRT Side Effects &amp; Management
            </h2>
            <p className="text-xs text-[#6E3406] mt-0.5">
              Common side effects for Nicotine Patch (16h), Gum, Lozenge &amp; Mouth Spray (FBM
              2019 PDF pp.26, 34–35).
            </p>
          </div>
          <span className="text-xs text-[#6E3406] font-mono tabular-nums whitespace-nowrap">
            {assessment.activeNrtSideEffects.length} selected
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-4 py-3 w-12 text-center">Active</th>
                <th className="px-4 py-3 w-44">Formulation</th>
                <th className="px-4 py-3 w-60">Side Effect</th>
                <th className="px-5 py-3">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {NRT_SIDE_EFFECTS_GUIDE.map((row) => {
                const label = `${row.formulation}: ${row.effect}`;
                const isActive = assessment.activeNrtSideEffects.includes(label);
                return (
                  <tr
                    key={row.id}
                    className={`align-top transition-colors ${
                      isActive
                        ? row.isRedFlag
                          ? 'bg-[#FEF3F2]'
                          : 'bg-[#FEF8EC]/70'
                        : 'hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <td className="px-4 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isActive}
                        onChange={() => toggleSideEffect(label)}
                        aria-label={`Mark ${label} as active`}
                        className={`w-4 h-4 cursor-pointer mt-0.5 ${
                          row.isRedFlag ? 'accent-[#B42318]' : 'accent-[#B45309]'
                        }`}
                      />
                    </td>
                    <td className="px-4 py-4 text-xs font-semibold text-[#475569]">
                      {row.formulation}
                    </td>
                    <td
                      className={`px-4 py-4 font-semibold ${
                        row.isRedFlag ? 'text-[#B42318]' : 'text-[#0F172A]'
                      }`}
                    >
                      {row.effect}
                    </td>
                    <td className="px-5 py-4 text-[#334155]">
                      <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
                        {row.management.map((m, idx) => (
                          <li key={idx}>{m}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
