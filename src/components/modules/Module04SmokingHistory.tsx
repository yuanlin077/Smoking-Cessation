import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  READINESS_SCREENING_QUESTIONS,
  REASON_FOR_SMOKING_OPTIONS,
  RELAPSE_REASON_OPTIONS,
  SMOKING_HISTORY_TRIGGERS,
} from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { ProductType, ReadinessStage } from '../../types/clinical';
import { Callout, ExpandableSection, FieldLabel, ModuleHeader } from '../ui/ClinicalPrimitives';

function deriveReadinessStage(q1: string, q2: string, q3: string): ReadinessStage | null {
  if (!q1 || !q2 || !q3) return null;
  if (q1 === 'yes' && q2 === 'yes') return 'preparation';
  if (q1 === 'yes' && q2 === 'no') return 'contemplation';
  if (q1 === 'no' && q2 === 'no') return 'pre-contemplation';
  return 'contemplation';
}

const STAGE_LABELS: Record<ReadinessStage, { label: string; desc: string }> = {
  'pre-contemplation': {
    label: 'Pre-contemplation',
    desc: 'No plan to quit in the next 6 months. Use Module 06 (Motivational Interviewing & 5Rs).',
  },
  contemplation: {
    label: 'Contemplation',
    desc: 'Thinking about quitting in the next 6 months. Use Module 06 (Motivational Interviewing & 5Rs).',
  },
  preparation: {
    label: 'Preparation',
    desc: 'Ready to quit in the next month. Set an optional Target Quit Date, select NRT, and build the Module 12 Quit Plan.',
  },
  action: {
    label: 'Action',
    desc: 'Actively in the process of quitting. Reinforce 5Ds/DEAD/12Ms coping, NRT adherence, and scheduled follow-ups.',
  },
};

const TTM_STAGES: { value: ReadinessStage; label: string; detail: string }[] = [
  { value: 'pre-contemplation', label: 'Pre-Contemplation', detail: 'Has no plan to quit in next 6 months' },
  { value: 'contemplation', label: 'Contemplation', detail: 'Intends to quit in next 6 months' },
  { value: 'preparation', label: 'Preparation', detail: 'Ready to quit in next 1 month' },
  { value: 'action', label: 'Action', detail: 'In the process of quitting' },
];

export function Module04SmokingHistory() {
  const { assessment, setAssessment, navigateToModule } = useConsultation();

  const toggleInArray = (
    field: 'reasonForSmoking' | 'smokingTriggers' | 'relapseReasons',
    value: string
  ) => {
    setAssessment((prev) => {
      const list = prev[field];
      const next = list.includes(value) ? list.filter((i) => i !== value) : [...list, value];
      return { ...prev, [field]: next };
    });
  };

  const dailyCost = parseFloat(assessment.avgCostPerDayRm);
  const hasValidCost = Number.isFinite(dailyCost) && dailyCost > 0;
  const monthlySavings = hasValidCost ? (dailyCost * 30).toFixed(0) : null;
  const yearlySavings = hasValidCost ? (dailyCost * 365).toFixed(0) : null;

  const rs = assessment.readinessScreening;
  const derivedStage = deriveReadinessStage(
    rs.q1_intent6Months,
    rs.q2_planNextMonth,
    rs.q3_triedPast12Months
  );

  const activeStage = assessment.readinessToQuit;

  const parsedPuffs = parseFloat(assessment.vape.puffsPerDay);
  const hasValidPuffs = Number.isFinite(parsedPuffs) && parsedPuffs > 0;
  const estimatedNicotineMg = hasValidPuffs
    ? (parsedPuffs / 20).toFixed(parsedPuffs % 20 === 0 ? 1 : 2)
    : null;
  const hasNonCigInput = Boolean(
    assessment.vape.nicotineStrengthMg.trim() ||
      assessment.vape.puffsPerDay.trim() ||
      assessment.vape.timeToFirstPuff.trim() ||
      assessment.vape.podsOrMlPerWeek.trim() ||
      assessment.htp.deviceBrandModel.trim() ||
      assessment.htp.sticksPerDay.trim() ||
      assessment.htp.timeToFirstStick.trim()
  );

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="04"
        title="Smoking History & Readiness Screening"
        subtitle="Sections 4 & 5.1 of the FBM 2019 Patient Record Form (PDF p.23) plus the Transtheoretical Model Stages of Change (PDF p.41)."
        authority="FBM 2019 (PDF p.23, p.41)"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m3')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 03
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m5')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Fagerström Test
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      {/* Section 4: Smoking History */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6">
        <div className="pb-3 border-b border-[#E2E8F0]">
          <h2 className="text-lg font-semibold text-[#0F172A]">4. Smoking History</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Capture baseline consumption, spending, trigger factors, and previous quit attempts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FieldLabel htmlFor="productType" label="Primary Nicotine / Tobacco Product" />
            <select
              id="productType"
              value={assessment.productType}
              onChange={(e) =>
                setAssessment((p) => ({ ...p, productType: e.target.value as ProductType }))
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="cigarettes">Conventional Cigarettes</option>
              <option value="vape">Electronic Cigarette / Vape</option>
              <option value="htp">Heated Tobacco Product (HTP)</option>
              <option value="dual">Dual Use (Cigarettes + Vape / HTP)</option>
              <option value="other">Other Tobacco Product</option>
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="durationOfUse" label="Duration of Smoking History" />
            <input
              id="durationOfUse"
              type="text"
              value={assessment.durationOfUse}
              onChange={(e) => setAssessment((p) => ({ ...p, durationOfUse: e.target.value }))}
              placeholder="e.g. 12 years"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>

          <div>
            <FieldLabel
              htmlFor="dailyConsumption"
              label="Average Cigarettes per Day"
              hint="Guides 16h patch start: ≥15 cig/day → 25 mg; <15 cig/day → 15 mg"
            />
            <input
              id="dailyConsumption"
              type="text"
              value={assessment.dailyConsumption}
              onChange={(e) => setAssessment((p) => ({ ...p, dailyConsumption: e.target.value }))}
              placeholder="e.g. 18 cigarettes/day"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel htmlFor="cigaretteBrand" label="Cigarette Brand" />
            <input
              id="cigaretteBrand"
              type="text"
              value={assessment.cigaretteBrand}
              onChange={(e) => setAssessment((p) => ({ ...p, cigaretteBrand: e.target.value }))}
              placeholder="Optional — brand name"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
        </div>

        {/* For Vape / E-cigarette & Heated Tobacco Users only (Optional) */}
        <ExpandableSection
          title="For Vape / E-cigarette & Heated Tobacco Users only (Optional)"
          meta="20 puffs = 1 mg nicotine · Auto-syncs to Quit Plan when filled"
          defaultOpen={
            assessment.productType === 'vape' ||
            assessment.productType === 'htp' ||
            assessment.productType === 'dual' ||
            hasNonCigInput
          }
        >
          <div className="space-y-4 pt-2">
            <Callout tone="info" title="Nicotine Conversion &amp; NRT Guidance">
              Conversion rule: <strong>20 puffs = 1 mg nicotine</strong>. Enter the patient&apos;s
              estimated puffs per day below to calculate approximate daily nicotine intake — this
              estimate should help <strong>guide NRT treatment selection</strong>. Any input entered
              in this section <strong>automatically syncs to the Module 12 Quit Plan</strong> (omitted
              from the Quit Plan when left blank).
            </Callout>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#0F172A]">Vape / E-Cigarette</h4>
                <div>
                  <FieldLabel
                    htmlFor="vapePuffsPerDay"
                    label="Number of Puffs / Day"
                    hint="20 puffs = 1 mg nicotine"
                  />
                  <input
                    id="vapePuffsPerDay"
                    type="number"
                    min={0}
                    step={1}
                    value={assessment.vape.puffsPerDay}
                    onChange={(e) =>
                      setAssessment((p) => ({
                        ...p,
                        vape: { ...p.vape, puffsPerDay: e.target.value },
                      }))
                    }
                    placeholder="e.g. 200"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white tabular-nums"
                  />
                </div>

                <div className="bg-[#EFF6FC] border border-[#C5DEF2] rounded-lg p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0C3E66]">
                      Estimated Nicotine Intake / Day
                    </p>
                    <p className="text-[11px] text-[#0B5E9E] mt-0.5">
                      Based on 20 puffs = 1 mg nicotine · guides NRT selection
                    </p>
                  </div>
                  <span className="text-lg font-bold font-mono tabular-nums text-[#0B5E9E] shrink-0">
                    {estimatedNicotineMg !== null ? `${estimatedNicotineMg} mg` : '—'}
                  </span>
                </div>

                <div>
                  <FieldLabel htmlFor="vapeStrength" label="Nicotine Strength (mg/mL or %)" />
                  <input
                    id="vapeStrength"
                    type="text"
                    value={assessment.vape.nicotineStrengthMg}
                    onChange={(e) =>
                      setAssessment((p) => ({
                        ...p,
                        vape: { ...p.vape, nicotineStrengthMg: e.target.value },
                      }))
                    }
                    placeholder="e.g. 20 mg salt or 6 mg freebase"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="vapeFirstPuff" label="Time to First Puff After Waking" />
                  <input
                    id="vapeFirstPuff"
                    type="text"
                    value={assessment.vape.timeToFirstPuff}
                    onChange={(e) =>
                      setAssessment((p) => ({
                        ...p,
                        vape: { ...p.vape, timeToFirstPuff: e.target.value },
                      }))
                    }
                    placeholder="e.g. Within 10 minutes"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="vapePods" label="Pods / mL Consumed per Week" />
                  <input
                    id="vapePods"
                    type="text"
                    value={assessment.vape.podsOrMlPerWeek}
                    onChange={(e) =>
                      setAssessment((p) => ({
                        ...p,
                        vape: { ...p.vape, podsOrMlPerWeek: e.target.value },
                      }))
                    }
                    placeholder="e.g. 2 pods / week"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#0F172A]">Heated Tobacco Product (HTP)</h4>
                <div>
                  <FieldLabel htmlFor="htpDevice" label="Device / Brand" />
                  <input
                    id="htpDevice"
                    type="text"
                    value={assessment.htp.deviceBrandModel}
                    onChange={(e) =>
                      setAssessment((p) => ({
                        ...p,
                        htp: { ...p.htp, deviceBrandModel: e.target.value },
                      }))
                    }
                    placeholder="Optional device info"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="htpSticks" label="Sticks per Day" />
                  <input
                    id="htpSticks"
                    type="text"
                    value={assessment.htp.sticksPerDay}
                    onChange={(e) =>
                      setAssessment((p) => ({
                        ...p,
                        htp: { ...p.htp, sticksPerDay: e.target.value },
                      }))
                    }
                    placeholder="e.g. 12 sticks/day"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="htpFirstStick" label="Time to First Stick After Waking" />
                  <input
                    id="htpFirstStick"
                    type="text"
                    value={assessment.htp.timeToFirstStick}
                    onChange={(e) =>
                      setAssessment((p) => ({
                        ...p,
                        htp: { ...p.htp, timeToFirstStick: e.target.value },
                      }))
                    }
                    placeholder="e.g. 30 minutes"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </ExpandableSection>

        {/* Cost Spent per Day & Auto Savings Calculator */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
          <div>
            <FieldLabel htmlFor="avgCostPerDayRm" label="Average Cost Spent per Day (RM)" />
            <input
              id="avgCostPerDayRm"
              type="number"
              min={0}
              step="0.5"
              value={assessment.avgCostPerDayRm}
              onChange={(e) => setAssessment((p) => ({ ...p, avgCostPerDayRm: e.target.value }))}
              placeholder="e.g. 15"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white tabular-nums"
            />
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Estimated Monthly Savings (30 days)</p>
            <p className="text-xl font-bold font-mono tabular-nums text-[#0F7652] mt-1">
              {monthlySavings ? `RM ${Number(monthlySavings).toLocaleString()}` : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Estimated Yearly Savings (365 days)</p>
            <p className="text-xl font-bold font-mono tabular-nums text-[#0F7652] mt-1">
              {yearlySavings ? `RM ${Number(yearlySavings).toLocaleString()}` : '—'}
            </p>
          </div>
        </div>

        {/* Reason for Smoking */}
        <div className="space-y-2.5">
          <FieldLabel label="Reason for Smoking" hint="Select all that apply" />
          <div className="flex flex-wrap gap-2.5">
            {REASON_FOR_SMOKING_OPTIONS.map((opt) => {
              const checked = assessment.reasonForSmoking.includes(opt);
              return (
                <label
                  key={opt}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer ${
                    checked
                      ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E] font-medium'
                      : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInArray('reasonForSmoking', opt)}
                    className="accent-[#0B5E9E]"
                  />
                  {opt}
                </label>
              );
            })}
          </div>
          {assessment.reasonForSmoking.includes('Others') && (
            <input
              type="text"
              value={assessment.reasonForSmokingOther}
              onChange={(e) =>
                setAssessment((p) => ({ ...p, reasonForSmokingOther: e.target.value }))
              }
              placeholder="Specify other reason for smoking…"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          )}
        </div>

        {/* Trigger Factors */}
        <div className="space-y-2.5">
          <FieldLabel
            label="Trigger Factors"
            hint="Synced automatically with Module 12 Quit Plan"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {SMOKING_HISTORY_TRIGGERS.map((trig) => {
              const checked = assessment.smokingTriggers.includes(trig);
              return (
                <label
                  key={trig}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-sm cursor-pointer ${
                    checked
                      ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E] font-medium'
                      : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInArray('smokingTriggers', trig)}
                    className="accent-[#0B5E9E]"
                  />
                  {trig}
                </label>
              );
            })}
          </div>
          <input
            type="text"
            value={assessment.smokingTriggerOther}
            onChange={(e) => setAssessment((p) => ({ ...p, smokingTriggerOther: e.target.value }))}
            placeholder="Other triggers (e.g., driving in traffic, morning coffee)…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>

        {/* Quit Attempts & Relapse */}
        <div className="pt-4 border-t border-[#F1F5F9] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <FieldLabel htmlFor="previousQuitAttempts" label="No. of Quit Attempt(s)" />
              <input
                id="previousQuitAttempts"
                type="text"
                value={assessment.previousQuitAttempts}
                onChange={(e) =>
                  setAssessment((p) => ({ ...p, previousQuitAttempts: e.target.value }))
                }
                placeholder="e.g. 2"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              />
            </div>
            <div>
              <FieldLabel htmlFor="lastAttemptDate" label="Date of Last Attempt" />
              <input
                id="lastAttemptDate"
                type="text"
                value={assessment.lastAttemptDate}
                onChange={(e) => setAssessment((p) => ({ ...p, lastAttemptDate: e.target.value }))}
                placeholder="e.g. Jan 2025"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              />
            </div>
            <div>
              <FieldLabel htmlFor="longestQuitDuration" label="Longest Quit Duration" />
              <input
                id="longestQuitDuration"
                type="text"
                value={assessment.longestQuitDuration}
                onChange={(e) =>
                  setAssessment((p) => ({ ...p, longestQuitDuration: e.target.value }))
                }
                placeholder="e.g. 3 weeks"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              />
            </div>
            <div>
              <FieldLabel htmlFor="previousTreatments" label="Method / Previous Treatment" />
              <input
                id="previousTreatments"
                type="text"
                value={assessment.previousTreatments}
                onChange={(e) =>
                  setAssessment((p) => ({ ...p, previousTreatments: e.target.value }))
                }
                placeholder="e.g. Cold turkey, NRT gum"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm font-medium text-[#1E293B]">Is this a relapse?</span>
              {(['yes', 'no'] as const).map((val) => (
                <label key={val} className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="isRelapse"
                    checked={assessment.isRelapse === val}
                    onChange={() => setAssessment((p) => ({ ...p, isRelapse: val }))}
                    className="accent-[#0B5E9E]"
                  />
                  {val === 'yes' ? 'Yes' : 'No'}
                </label>
              ))}
            </div>

            {assessment.isRelapse === 'yes' && (
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-3">
                <FieldLabel label="Reason(s) for Relapse" />
                <div className="flex flex-wrap gap-2.5">
                  {RELAPSE_REASON_OPTIONS.map((opt) => {
                    const checked = assessment.relapseReasons.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm cursor-pointer ${
                          checked
                            ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E] font-medium'
                            : 'bg-white border-[#CBD5E1] text-[#334155]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInArray('relapseReasons', opt)}
                          className="accent-[#0B5E9E]"
                        />
                        {opt}
                      </label>
                    );
                  })}
                </div>
                {assessment.relapseReasons.includes('Others') && (
                  <input
                    type="text"
                    value={assessment.relapseReasonOther}
                    onChange={(e) =>
                      setAssessment((p) => ({ ...p, relapseReasonOther: e.target.value }))
                    }
                    placeholder="Please specify other relapse reason…"
                    className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 5.1: Screening of Readiness to Quit */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            5.1 Screening of Readiness to Quit
          </h2>
          <p className="text-xs text-[#64748B] mt-1">
            Translated from Malay (“Saringan Tahap Kesediaan Berhenti Merokok”, PDF p.23).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#475569] text-xs font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="px-4 py-3 w-10">No.</th>
                <th className="px-4 py-3">Question</th>
                <th className="px-4 py-3 whitespace-nowrap">Response</th>
                <th className="px-3 py-3 text-center whitespace-nowrap">Pre-contemplation</th>
                <th className="px-3 py-3 text-center whitespace-nowrap">Contemplation</th>
                <th className="px-3 py-3 text-center whitespace-nowrap">Preparation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {READINESS_SCREENING_QUESTIONS.map((q) => {
                const value = assessment.readinessScreening[q.id];
                return (
                  <tr key={q.id} className="hover:bg-[#FAFBFD] align-top">
                    <td className="px-4 py-3.5 font-mono tabular-nums text-[#64748B]">{q.num}</td>
                    <td className="px-4 py-3.5 min-w-[260px]">
                      <p className="text-[#0F172A] font-medium leading-snug">{q.prompt}</p>
                      {q.note && (
                        <p className="text-xs text-[#B45309] mt-1 leading-relaxed">{q.note}</p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="inline-flex gap-1.5">
                        {(['yes', 'no'] as const).map((ans) => (
                          <button
                            key={ans}
                            type="button"
                            onClick={() =>
                              setAssessment((p) => ({
                                ...p,
                                readinessScreening: {
                                  ...p.readinessScreening,
                                  [q.id]: ans,
                                },
                              }))
                            }
                            className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                              value === ans
                                ? 'bg-[#0B5E9E] border-[#0B5E9E] text-white'
                                : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                            }`}
                          >
                            {ans === 'yes' ? 'Yes' : 'No'}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-center text-xs text-[#475569]">
                      {q.preContemplation}
                    </td>
                    <td className="px-3 py-3.5 text-center text-xs text-[#475569]">
                      {q.contemplation}
                    </td>
                    <td className="px-3 py-3.5 text-center text-xs text-[#475569]">
                      {q.preparation}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {derivedStage && (
          <div className="p-5 border-t border-[#E2E8F0] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#0B5E9E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  Suggested Stage: {STAGE_LABELS[derivedStage].label}
                </p>
                <p className="text-xs text-[#475569] mt-0.5">{STAGE_LABELS[derivedStage].desc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAssessment((p) => ({ ...p, readinessToQuit: derivedStage }))}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sync to Patient Profile
            </button>
          </div>
        )}
      </section>

      {/* Transtheoretical Model of Stages of Change (placed right after 5.1 Screening of Readiness to Quit) */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6">
        <div className="pb-3 border-b border-[#E2E8F0]">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Transtheoretical Model — Stages of Change
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Adapted from Prochaska &amp; DiClemente&apos;s Cycle of Change, 1983 (FBM 2019 PDF p.41).
            Select the patient&apos;s current stage below to guide MI/5Rs vs Quit Plan (STAR approach).
          </p>
        </div>

        <div className="overflow-x-auto py-1">
          <svg
            viewBox="0 0 880 270"
            className="w-full min-w-[680px] h-auto"
            role="img"
            aria-label="Transtheoretical Model Stages of Change cycle diagram"
          >
            <defs>
              <marker
                id="ttm-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
              </marker>
            </defs>

            <rect
              x="16"
              y="90"
              width="148"
              height="74"
              rx="10"
              fill={activeStage === 'pre-contemplation' ? '#EFF6FC' : '#FFFFFF'}
              stroke={activeStage === 'pre-contemplation' ? '#0B5E9E' : '#CBD5E1'}
              strokeWidth={activeStage === 'pre-contemplation' ? 2.5 : 1.5}
            />
            <text x="90" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              PRE-CONTEMPLATION
            </text>
            <text x="90" y="134" textAnchor="middle" fontSize="10" fill="#475569">
              No plan to quit in
            </text>
            <text x="90" y="148" textAnchor="middle" fontSize="10" fill="#475569">
              next 6 months
            </text>

            <line x1="164" y1="127" x2="208" y2="127" stroke="#64748B" strokeWidth="1.8" markerEnd="url(#ttm-arrow)" />

            <rect
              x="212"
              y="90"
              width="142"
              height="74"
              rx="10"
              fill={activeStage === 'contemplation' ? '#FEF8EC' : '#FFFFFF'}
              stroke={activeStage === 'contemplation' ? '#B45309' : '#CBD5E1'}
              strokeWidth={activeStage === 'contemplation' ? 2.5 : 1.5}
            />
            <text x="283" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              CONTEMPLATION
            </text>
            <text x="283" y="134" textAnchor="middle" fontSize="10" fill="#475569">
              Intend to quit in
            </text>
            <text x="283" y="148" textAnchor="middle" fontSize="10" fill="#475569">
              next 6 months
            </text>

            <path d="M 283 90 Q 283 42 368 42" fill="none" stroke="#64748B" strokeWidth="1.8" markerEnd="url(#ttm-arrow)" />

            <rect
              x="372"
              y="12"
              width="142"
              height="68"
              rx="10"
              fill={activeStage === 'preparation' ? '#EFF6FC' : '#FFFFFF'}
              stroke={activeStage === 'preparation' ? '#0B5E9E' : '#CBD5E1'}
              strokeWidth={activeStage === 'preparation' ? 2.5 : 1.5}
            />
            <text x="443" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              PREPARATION
            </text>
            <text x="443" y="53" textAnchor="middle" fontSize="10" fill="#475569">
              Ready to quit in
            </text>
            <text x="443" y="67" textAnchor="middle" fontSize="10" fill="#475569">
              next 1 month
            </text>

            <path d="M 514 42 Q 598 42 598 86" fill="none" stroke="#64748B" strokeWidth="1.8" markerEnd="url(#ttm-arrow)" />

            <rect
              x="528"
              y="90"
              width="142"
              height="74"
              rx="10"
              fill={activeStage === 'action' ? '#ECF7F2' : '#FFFFFF'}
              stroke={activeStage === 'action' ? '#0F7652' : '#CBD5E1'}
              strokeWidth={activeStage === 'action' ? 2.5 : 1.5}
            />
            <text x="599" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              ACTION
            </text>
            <text x="599" y="134" textAnchor="middle" fontSize="10" fill="#475569">
              In the process
            </text>
            <text x="599" y="148" textAnchor="middle" fontSize="10" fill="#475569">
              of quitting
            </text>

            <path d="M 599 164 Q 599 220 518 220" fill="none" stroke="#64748B" strokeWidth="1.8" markerEnd="url(#ttm-arrow)" />

            <rect
              x="372"
              y="184"
              width="142"
              height="72"
              rx="10"
              fill="#FFFFFF"
              stroke="#B6E1CE"
              strokeWidth="1.8"
            />
            <text x="443" y="208" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F7652">
              MAINTENANCE
            </text>
            <text x="443" y="225" textAnchor="middle" fontSize="10" fill="#475569">
              Staying abstinent
            </text>
            <text x="443" y="239" textAnchor="middle" fontSize="10" fill="#475569">
              &gt; 6 months
            </text>

            <path d="M 372 220 Q 283 220 283 168" fill="none" stroke="#B45309" strokeWidth="1.6" strokeDasharray="5 4" markerEnd="url(#ttm-arrow)" />
            <text x="320" y="242" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B45309">
              RELAPSE (re-enter cycle)
            </text>

            <line x1="670" y1="127" x2="704" y2="127" stroke="#0F7652" strokeWidth="1.8" markerEnd="url(#ttm-arrow)" />

            <rect
              x="710"
              y="84"
              width="154"
              height="86"
              rx="10"
              fill="#ECF7F2"
              stroke="#0F7652"
              strokeWidth="2"
            />
            <text x="787" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F7652">
              ESTABLISHED CHANGE
            </text>
            <text x="787" y="128" textAnchor="middle" fontSize="10" fill="#0B4A35">
              Successfully quit
            </text>
            <text x="787" y="142" textAnchor="middle" fontSize="10" fill="#0B4A35">
              smoking
            </text>
            <text x="787" y="157" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F7652">
              (≥ 6 months abstinent)
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TTM_STAGES.map((st) => {
            const selected = activeStage === st.value;
            return (
              <button
                key={st.value}
                type="button"
                onClick={() => setAssessment((p) => ({ ...p, readinessToQuit: st.value }))}
                className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E]'
                    : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                }`}
              >
                <p className="text-sm font-semibold">{st.label}</p>
                <p className="text-xs opacity-85 mt-0.5">{st.detail}</p>
              </button>
            );
          })}
        </div>

        <Callout tone="ok" title="Definition of Successfully Quit Smoking">
          A patient is only considered <strong>Successfully Quit Smoking</strong> once they achieve{' '}
          <strong>6 months of abstinence</strong>.
        </Callout>
      </section>
    </div>
  );
}
