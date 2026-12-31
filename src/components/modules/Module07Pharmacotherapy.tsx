import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import {
  NICOTINE_PATCH_TAPERING_GUIDE,
  PHARMACOTHERAPY_COMPARISON,
  PHARMACOTHERAPY_MONOGRAPHS,
} from '../../data/pharmacotherapyData';
import { NRT_TREATMENT_CHOICES, TREATMENT_WEEK_OPTIONS } from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { PharmacotherapyMonograph } from '../../types/clinical';
import {
  Callout,
  FieldLabel,
  GuidelineCitationLine,
  ModuleHeader,
} from '../ui/ClinicalPrimitives';

const QUICK_DOSING_BADGES: Record<string, { label: string; value: string; note: string }[]> = {
  'nrt-gum': [
    { label: 'Monotherapy', value: '1 pc / 1–2 hrs', note: 'For at least 1–3 months' },
    { label: 'Combination PRN', value: '1 pc as needed', note: 'For sudden urges to smoke' },
    { label: 'Daily Maximum', value: 'Max 24 pcs/day', note: 'Do not exceed daily limit' },
  ],
  'nrt-lozenge': [
    { label: 'Lower Dependence', value: '1 mg or 2 mg', note: 'First cigarette >30 min after waking' },
    { label: 'Higher Dependence', value: '4 mg', note: 'First cigarette ≤30 min after waking' },
    { label: 'Typical Course', value: '8–12 weeks', note: 'Gradually taper as cravings ease' },
  ],
  'nrt-spray': [
    { label: 'Per Craving', value: '1–2 sprays', note: 'Start with 1; 2nd after a few min if needed' },
    { label: 'Max Limits (MY)', value: '2/ep · 3/hr · 48/24h', note: 'Check local NPRA insert (some note 64/d)' },
    { label: 'Dispenser & Taper', value: '≥150 sprays · 12 wk', note: '1 mg/spray · stop at 2–4 sprays/day' },
  ],
  'nrt-combo': [
    { label: 'Baseline Cover', value: '16h Patch daily', note: '25→15→10 mg (≥15 cig/d) or 15→10 mg (<15)' },
    { label: 'Breakthrough PRN', value: 'Short-Acting NRT', note: 'Gum 2/4 mg, lozenge, or mouth spray' },
    { label: 'Typical Course', value: '12 weeks', note: 'Taper PRN rescue as urges decline' },
  ],
};

function MonographCard({
  monograph,
  defaultOpen,
}: {
  monograph: PharmacotherapyMonograph;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const isPatch = monograph.id === 'nrt-patch';
  const badges = QUICK_DOSING_BADGES[monograph.id];

  const headerAccent =
    monograph.category === 'combination'
      ? {
          border: 'border-[#B6E1CE]',
          headerBg: 'bg-[#ECF7F2]',
          eyebrow: 'text-[#0F7652]',
          stepText: 'text-[#0F7652]',
        }
      : {
          border: 'border-[#C5DEF2]',
          headerBg: 'bg-[#EFF6FC]',
          eyebrow: 'text-[#0B5E9E]',
          stepText: 'text-[#0B5E9E]',
        };

  return (
    <article className={`bg-white border-2 ${headerAccent.border} rounded-xl overflow-hidden`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`w-full ${headerAccent.headerBg} px-6 py-4 text-left flex items-center justify-between gap-4 hover:brightness-[0.98] transition cursor-pointer ${
          open ? `border-b ${headerAccent.border}` : ''
        }`}
      >
        <div className="min-w-0">
          <p className={`text-xs font-semibold ${headerAccent.eyebrow} mb-0.5`}>
            {monograph.genericClass} · {monograph.scopeBadge}
          </p>
          <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">{monograph.name}</h3>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-[#475569] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="p-6 space-y-6 text-sm text-[#334155]">
          {/* Overview Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[#E2E8F0] rounded-xl p-4 bg-[#FAFBFD] space-y-1.5">
              <p className="text-xs font-semibold text-[#0F172A]">
                Malaysia Availability &amp; Scope
              </p>
              <p className="text-xs leading-relaxed text-[#475569]">
                {monograph.malaysiaAvailability}
              </p>
            </div>
            <div className="border border-[#E2E8F0] rounded-xl p-4 bg-[#FAFBFD] space-y-1.5">
              <p className="text-xs font-semibold text-[#0F172A]">Mechanism &amp; Indications</p>
              <p className="text-xs leading-relaxed text-[#475569]">
                {monograph.mechanismOfAction} <strong className="text-[#0F172A]">Use:</strong>{' '}
                {monograph.indications}
              </p>
            </div>
          </div>

          {/* Dosing & Course — Nicotine Patch embeds 12-week step-down tapering guide */}
          {isPatch ? (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  12-Week Step-Down Tapering Schedule
                </h4>
                <span className="text-xs text-[#64748B]">{monograph.treatmentDuration}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Heavy Smokers */}
                <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#FAFBFD] space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="text-sm font-bold text-[#0F172A]">
                      {NICOTINE_PATCH_TAPERING_GUIDE.heavy.label}
                    </h5>
                    <span className="text-xs font-mono tabular-nums font-semibold text-[#0B5E9E]">
                      {NICOTINE_PATCH_TAPERING_GUIDE.heavy.totalDuration}
                    </span>
                  </div>
                  <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                    <div className="bg-[#0B5E9E] w-8/12" title="Weeks 1–8: 25 mg/16h" />
                    <div className="bg-[#2B82C9] w-2/12" title="Weeks 9–10: 15 mg/16h" />
                    <div className="bg-[#7CB8E8] w-2/12" title="Weeks 11–12: 10 mg/16h" />
                  </div>
                  <div className="divide-y divide-[#E2E8F0]">
                    {NICOTINE_PATCH_TAPERING_GUIDE.heavy.steps.map((s) => (
                      <div key={s.step} className="py-2.5 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#0F172A]">
                            {s.step} · <span className="font-mono tabular-nums">{s.weeks}</span>
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5">{s.note}</p>
                        </div>
                        <span className="text-xs font-mono tabular-nums font-bold text-[#0B5E9E] shrink-0">
                          {s.strength}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Light Smokers */}
                <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#FAFBFD] space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="text-sm font-bold text-[#0F172A]">
                      {NICOTINE_PATCH_TAPERING_GUIDE.light.label}
                    </h5>
                    <span className="text-xs font-mono tabular-nums font-semibold text-[#0F7652]">
                      {NICOTINE_PATCH_TAPERING_GUIDE.light.totalDuration}
                    </span>
                  </div>
                  <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                    <div className="bg-[#0F7652] w-8/12" title="Weeks 1–8: 15 mg/16h" />
                    <div className="bg-[#56B896] w-4/12" title="Weeks 9–12: 10 mg/16h" />
                  </div>
                  <div className="divide-y divide-[#E2E8F0]">
                    {NICOTINE_PATCH_TAPERING_GUIDE.light.steps.map((s) => (
                      <div key={s.step} className="py-2.5 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#0F172A]">
                            {s.step} · <span className="font-mono tabular-nums">{s.weeks}</span>
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5">{s.note}</p>
                        </div>
                        <span className="text-xs font-mono tabular-nums font-bold text-[#0F7652] shrink-0">
                          {s.strength}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Dosing &amp; Administration
                </h4>
                <span className="text-xs text-[#64748B]">{monograph.treatmentDuration}</span>
              </div>

              {badges && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {badges.map((b) => (
                    <div
                      key={b.label}
                      className="border border-[#E2E8F0] rounded-xl p-4 bg-[#FAFBFD] space-y-1"
                    >
                      <p className="text-[11px] font-semibold text-[#64748B]">{b.label}</p>
                      <p className={`text-sm font-mono tabular-nums font-bold ${headerAccent.stepText}`}>
                        {b.value}
                      </p>
                      <p className="text-xs text-[#475569]">{b.note}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="border border-[#E2E8F0] rounded-xl p-4 bg-white">
                <ul className="space-y-1.5 list-disc list-inside text-xs leading-relaxed text-[#334155]">
                  {monograph.doseAndAdministration.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Step-by-Step Technique Grid */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[#0F172A]">
              {isPatch
                ? '5-Step Application & Disposal Counselling'
                : 'Step-by-Step Technique & Counselling'}
            </h4>
            {isPatch ? (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {NICOTINE_PATCH_TAPERING_GUIDE.counsellingSteps.map((item) => (
                  <div
                    key={item.step}
                    className="border border-[#E2E8F0] rounded-lg p-3.5 bg-white space-y-1.5"
                  >
                    <p className="font-mono tabular-nums text-xs font-bold text-[#0B5E9E]">
                      Step {item.step}
                    </p>
                    <p className="text-xs font-semibold text-[#0F172A] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#475569] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 gap-3 ${
                  monograph.correctTechnique.length >= 5
                    ? 'md:grid-cols-5'
                    : monograph.correctTechnique.length === 4
                      ? 'md:grid-cols-4'
                      : 'md:grid-cols-3'
                }`}
              >
                {monograph.correctTechnique.map((stepText, idx) => (
                  <div
                    key={idx}
                    className="border border-[#E2E8F0] rounded-lg p-3.5 bg-white space-y-1.5"
                  >
                    <p className={`font-mono tabular-nums text-xs font-bold ${headerAccent.stepText}`}>
                      Step {idx + 1}
                    </p>
                    <p className="text-xs text-[#475569] leading-relaxed">{stepText}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Safety & Precautions Grid */}
          {isPatch ? (
            <Callout tone="warn" title="Important Nicotine Patch Safety &amp; Dual Support Notes">
              <ul className="space-y-1.5 list-disc list-inside text-xs leading-relaxed">
                {NICOTINE_PATCH_TAPERING_GUIDE.keySafetyNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </Callout>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[#F5D597] bg-[#FEF8EC] rounded-xl p-4 space-y-2">
              <h4 className="text-xs font-bold text-[#6E3406]">
                Common Mistakes &amp; Side Effects
              </h4>
              <ul className="space-y-1.5 list-disc list-inside text-xs leading-relaxed text-[#6E3406]">
                {monograph.commonMistakes.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
                {monograph.commonSideEffects.map((d, i) => (
                  <li key={`se-${i}`}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="border border-[#F7C7C3] bg-[#FEF3F2] rounded-xl p-4 space-y-2">
              <h4 className="text-xs font-bold text-[#7A1912]">
                Precautions, Contraindications &amp; Referral
              </h4>
              <ul className="space-y-1.5 list-disc list-inside text-xs leading-relaxed text-[#7A1912]">
                {monograph.precautionsContraindications.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
                {monograph.whenToRefer.map((d, i) => (
                  <li key={`ref-${i}`}>
                    <strong>Refer:</strong> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Extra Guidance Footer Box */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 text-xs space-y-2">
            <p>
              <strong className="text-[#0F172A]">If Cravings Persist:</strong>{' '}
              {monograph.persistentCravingAdvice}
            </p>
            <p>
              <strong className="text-[#0F172A]">Drug Interactions:</strong>{' '}
              {monograph.drugInteractions.join(' ')}
            </p>
            {monograph.specialPopulations.map((sp) => (
              <p key={sp.label}>
                <strong className="text-[#0F172A]">{sp.label}:</strong> {sp.guidance}
              </p>
            ))}
            <p>
              <strong className="text-[#0F172A]">Key Patient Reminders:</strong>{' '}
              {monograph.patientCounsellingPoints.join(' ')}
            </p>
          </div>

          <GuidelineCitationLine citation={monograph.citation} />
        </div>
      )}
    </article>
  );
}

export function Module07Pharmacotherapy() {
  const { assessment, setAssessment, setQuitPlan, navigateToModule } = useConsultation();
  const [filter, setFilter] = useState<'all' | 'nrt' | 'combination'>('all');

  const handleTreatmentChange = (value: string) => {
    setAssessment((prev) => ({ ...prev, selectedTreatmentChoice: value }));
    if (value) {
      setQuitPlan((prev) => ({
        ...prev,
        pharmacotherapyPlan: value,
        taperingTrack: value.includes('Heavy Taper')
          ? 'heavy'
          : value.includes('Light Taper')
            ? 'light'
            : value.includes('Monotherapy') ||
                value.includes('Lozenge') ||
                value.includes('Mouth Spray') ||
                value.includes('No NRT')
              ? 'custom'
              : prev.taperingTrack,
      }));
    }
  };

  const monographs = PHARMACOTHERAPY_MONOGRAPHS.filter((m) =>
    filter === 'all' ? true : m.category === filter
  );

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="07"
        title="Pharmacotherapy Counselling (NRT)"
        subtitle="Nicotine Replacement Therapy only — Nicotine Patch (with embedded 12-week step-down tapering guide), Nicotine Gum, Lozenge, Mouth Spray & Combination NRT."
        authority="FBM 2019 (PDF pp.34–35)"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m6')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 06
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m8')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: 5Ds, DEAD &amp; 12Ms
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      {/* Optional Treatment Choice Selector (reflects directly in Quit Plan) */}
      <section className="bg-white border border-[#C5DEF2] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Selected Treatment Choice (Optional)
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Choose an agreed NRT option below if discussed today — your selection automatically
              reflects in the Module 12 Quit Plan. Leave blank if undecided or pending review.
            </p>
          </div>
          {(assessment.selectedTreatmentChoice || assessment.currentTreatmentWeek) && (
            <button
              type="button"
              onClick={() => {
                setAssessment((prev) => ({
                  ...prev,
                  selectedTreatmentChoice: '',
                  selectedTreatmentNote: '',
                  currentTreatmentWeek: '',
                }));
                setQuitPlan((prev) => ({
                  ...prev,
                  pharmacotherapyPlan: '',
                  currentTreatmentWeek: '',
                }));
              }}
              className="text-xs font-medium text-[#64748B] hover:text-[#0F172A] underline self-start sm:self-center cursor-pointer"
            >
              Clear choice
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <FieldLabel htmlFor="treatmentChoice" label="Pharmacotherapy Option (Optional)" />
            <select
              id="treatmentChoice"
              value={assessment.selectedTreatmentChoice}
              onChange={(e) => handleTreatmentChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="">Not selected / Decide later</option>
              {NRT_TREATMENT_CHOICES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel
              htmlFor="treatmentWeek"
              label="Current Week of Treatment (Optional)"
              hint="Syncs with Module 12 Quit Plan"
            />
            <select
              id="treatmentWeek"
              value={assessment.currentTreatmentWeek}
              onChange={(e) => {
                const week = e.target.value;
                setAssessment((prev) => ({ ...prev, currentTreatmentWeek: week }));
                setQuitPlan((prev) => ({ ...prev, currentTreatmentWeek: week }));
              }}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="">Not specified</option>
              {TREATMENT_WEEK_OPTIONS.map((wk) => (
                <option key={wk} value={wk}>
                  {wk}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel
              htmlFor="treatmentNote"
              label="Strength / Quantity / Dosing Note (Optional)"
            />
            <input
              id="treatmentNote"
              type="text"
              value={assessment.selectedTreatmentNote}
              onChange={(e) =>
                setAssessment((prev) => ({ ...prev, selectedTreatmentNote: e.target.value }))
              }
              placeholder="e.g. 25 mg/16h patch × 14 + 4 mg gum PRN"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
        </div>
      </section>

      {/* NRT Comparison Table */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0]">
          <h2 className="text-base font-semibold text-[#0F172A]">NRT Options Comparison</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            *Always confirm current Poisons Act 1952 scheduling and facility formulary status.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-4 py-3">Agent</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Onset</th>
                <th className="px-4 py-3">Typical Course</th>
                <th className="px-4 py-3">Key Advantage</th>
                <th className="px-4 py-3">Key Limitation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {PHARMACOTHERAPY_COMPARISON.map((row) => (
                <tr key={row.agent} className="align-top hover:bg-[#FAFBFD]">
                  <td className="px-4 py-3 font-semibold text-[#0F172A] min-w-[180px]">
                    {row.agent}
                    <p className="text-[11px] font-normal text-[#64748B] mt-0.5">
                      {row.malaysiaScope}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[#334155] whitespace-nowrap">{row.classType}</td>
                  <td className="px-4 py-3 text-[#334155]">{row.onset}</td>
                  <td className="px-4 py-3 text-[#334155]">{row.typicalCourse}</td>
                  <td className="px-4 py-3 text-[#0F7652]">{row.keyAdvantage}</td>
                  <td className="px-4 py-3 text-[#B45309]">{row.keyLimitation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed NRT Counselling Monographs — Unified visual card style */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Detailed NRT Counselling Monographs
          </h2>
          <div className="flex items-center gap-1 p-1 bg-[#EBF0F5] rounded-lg w-fit">
            {(
              [
                { id: 'all', label: 'All NRT' },
                { id: 'nrt', label: 'Single Formulations' },
                { id: 'combination', label: 'Combination NRT' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {monographs.map((m, idx) => (
            <MonographCard key={m.id} monograph={m} defaultOpen={idx < 2} />
          ))}
        </div>
      </section>
    </div>
  );
}
