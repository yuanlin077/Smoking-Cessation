import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROBLEMS_ENCOUNTERED_GUIDE } from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { Callout, FieldLabel, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module10Challenges() {
  const { assessment, setAssessment, setQuitPlan, navigateToModule } = useConsultation();

  const toggleChallenge = (problem: string) => {
    setAssessment((prev) => {
      const exists = prev.activeChallenges.includes(problem);
      return {
        ...prev,
        activeChallenges: exists
          ? prev.activeChallenges.filter((p) => p !== problem)
          : [...prev.activeChallenges, problem],
      };
    });
  };

  const handleRemarksChange = (value: string) => {
    setAssessment((prev) => ({ ...prev, challengesRemarks: value }));
    // Keep Quit Plan anticipatedChallenges automatically synced with live remarks
    setQuitPlan((prev) => ({
      ...prev,
      anticipatedChallenges: [assessment.strategyRemarks, value].filter(Boolean).join('\n'),
    }));
  };

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="10"
        title="Challenges & Relapses"
        subtitle="Practical clinical responses to common problems encountered by smokers (FBM 2019 Section D — PDF pp.39–40 / printed pp.38–39; Fiore et al. 2008). Tick active challenges and add remarks — both auto-sync directly to the Module 12 Quit Plan."
        authority="FBM 2019 (PDF pp.39–40)"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m9')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 09
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m11')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Drug Interactions
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      <Callout tone="info" title="Auto-Sync Enabled with Quit Plan">
        Tick any challenge or relapse discussed below and enter remarks. Your ticked items and notes
        are automatically synced into <strong>A — Anticipate Challenges</strong> inside the{' '}
        <strong>Module 12 Quit Plan</strong>.
      </Callout>

      {/* Tickable Problems Table (matching Withdrawal Symptoms design) */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4 bg-[#F8FAFC]">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              D) Problems Encountered by Smokers &amp; Pharmacist Responses
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Source: Fiore et al., 2008 (cited in FBM 2019 PDF pp.39–40)
            </p>
          </div>
          <span className="text-xs text-[#64748B] font-mono tabular-nums whitespace-nowrap">
            {assessment.activeChallenges.length} selected
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-4 py-3 w-12 text-center">Active</th>
                <th className="px-5 py-3 w-64">Problem</th>
                <th className="px-5 py-3">Recommended Pharmacist Responses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {PROBLEMS_ENCOUNTERED_GUIDE.map((item) => {
                const isActive = assessment.activeChallenges.includes(item.problem);
                return (
                  <tr
                    key={item.problem}
                    className={`align-top transition-colors ${
                      isActive ? 'bg-[#EFF6FC]/60' : 'hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <td className="px-4 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isActive}
                        onChange={() => toggleChallenge(item.problem)}
                        aria-label={`Mark ${item.problem} as active`}
                        className="w-4 h-4 accent-[#0B5E9E] cursor-pointer mt-0.5"
                      />
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#0F172A]">{item.problem}</p>
                      {item.footnote && (
                        <p className="text-[11px] text-[#B45309] mt-2 leading-relaxed">
                          {item.footnote}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-[#334155]">
                      <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
                        {item.responses.map((r, idx) => (
                          <li key={idx}>{r}</li>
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

      {/* Auto-Synced Remarks */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <FieldLabel
          htmlFor="challengesRemarks"
          label="Remarks / Comments (Auto-Syncs to Quit Plan)"
          hint="Record anticipated obstacles, relapses discussed, or referral notes — automatically updates Module 12 Quit Plan."
        />
        <textarea
          id="challengesRemarks"
          rows={4}
          value={assessment.challengesRemarks}
          onChange={(e) => handleRemarksChange(e.target.value)}
          placeholder="e.g. Patient experienced one slip at a weekend gathering; reassured and advised to keep applying 16h patch daily. Concerned about snacking — recommended fresh fruit & 4 mg gum PRN…"
          className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
        />
      </section>
    </div>
  );
}
