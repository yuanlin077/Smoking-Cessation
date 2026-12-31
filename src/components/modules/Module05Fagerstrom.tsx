import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { FTCD_QUESTIONS, interpretFTCD } from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { Callout, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module05Fagerstrom() {
  const { assessment, setAssessment, ftcdAnsweredCount, ftcdTotalScore, navigateToModule } =
    useConsultation();

  const interpretation = interpretFTCD(ftcdTotalScore);
  const scoreBands = [
    { range: '0–3', level: 'Low', active: ftcdAnsweredCount === 6 && ftcdTotalScore <= 3 },
    {
      range: '4–5',
      level: 'Moderate',
      active: ftcdAnsweredCount === 6 && ftcdTotalScore >= 4 && ftcdTotalScore <= 5,
    },
    {
      range: '6–7',
      level: 'High',
      active: ftcdAnsweredCount === 6 && ftcdTotalScore >= 6 && ftcdTotalScore <= 7,
    },
    { range: '8–10', level: 'Very High', active: ftcdAnsweredCount === 6 && ftcdTotalScore >= 8 },
  ];

  const resetFTCD = () => {
    setAssessment((p) => ({
      ...p,
      ftcd: {
        q1_timeToFirst: null,
        q2_difficultNoSmoke: null,
        q3_hateToGiveUp: null,
        q4_cigarettesPerDay: null,
        q5_smokeMoreMorning: null,
        q6_smokeWhenIll: null,
      },
    }));
  };

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="05"
        title="Fagerström Nicotine Dependence Test"
        subtitle="Section 5.2 of the FBM 2019 Patient Record Form (PDF p.24 / printed p.23), translated into English."
        authority="FBM 2019 (PDF p.24)"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m4')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 04
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m6')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: MI &amp; 5Rs
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      {assessment.productType !== 'cigarettes' && (
        <Callout tone="warn" title="Cigarette-Specific Tool Notice">
          The Fagerström Test is validated for <strong>combustible cigarettes</strong> only. Do not
          apply its numeric score directly to e-cigarette/vape or heated tobacco users without
          guideline support. Record non-cigarette details in{' '}
          <strong>Module 04 (Smoking History)</strong> under{' '}
          <em>For Vape / E-cigarette &amp; Heated Tobacco Users only (Optional)</em>.
        </Callout>
      )}

      {/* Interactive 6-Question FTND Card */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A]">
              5.2 Fagerström Test for Nicotine Dependence (Addiction Level)
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Answered: <span className="font-mono tabular-nums">{ftcdAnsweredCount} / 6</span>
            </p>
          </div>
          <button
            type="button"
            onClick={resetFTCD}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC] self-start cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Clear Score
          </button>
        </div>

        <div className="space-y-5">
          {FTCD_QUESTIONS.map((q) => {
            const current = assessment.ftcd[q.id];
            return (
              <div
                key={q.id}
                className="space-y-2.5 pb-4 border-b border-[#F1F5F9] last:border-b-0 last:pb-0"
              >
                <p className="text-sm font-medium text-[#0F172A]">{q.prompt}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {q.options.map((opt) => {
                    const selected = current === opt.score;
                    return (
                      <button
                        key={opt.score}
                        type="button"
                        onClick={() =>
                          setAssessment((p) => ({
                            ...p,
                            ftcd: { ...p.ftcd, [q.id]: opt.score },
                          }))
                        }
                        className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E] font-semibold'
                            : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="font-mono tabular-nums font-bold shrink-0">
                          {opt.score}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Score & Printed Addiction Level Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Addiction Level Reference (PDF p.24)
            </h3>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="text-xs font-semibold text-[#475569] border-b border-[#E2E8F0]">
              <tr>
                <th className="px-5 py-2.5">Fagerström Score</th>
                <th className="px-5 py-2.5">Addiction Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {scoreBands.map((band) => (
                <tr
                  key={band.range}
                  className={
                    band.active ? 'bg-[#EFF6FC] font-semibold text-[#0B5E9E]' : 'text-[#334155]'
                  }
                >
                  <td className="px-5 py-2.5 font-mono tabular-nums">{band.range}</td>
                  <td className="px-5 py-2.5">
                    {band.level} {band.active && '← Current Patient'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#64748B]">Calculated Score</p>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="text-4xl font-bold font-mono tabular-nums text-[#0F172A]">
                {ftcdTotalScore}
              </span>
              <span className="text-sm text-[#64748B]">/ 10</span>
              {ftcdAnsweredCount === 6 && (
                <span className="text-sm font-semibold text-[#0B5E9E]">
                  — {interpretation.level} Dependence
                </span>
              )}
            </div>
          </div>

          <Callout
            tone={ftcdAnsweredCount === 6 ? interpretation.severityTone : 'info'}
            title={
              ftcdAnsweredCount === 6
                ? `Clinical Guidance (${interpretation.level})`
                : `Complete all 6 items (${6 - ftcdAnsweredCount} remaining)`
            }
          >
            {ftcdAnsweredCount === 6
              ? interpretation.guidance
              : 'Select one option per question above to generate the printed FBM 2019 addiction level and tailored NRT recommendation.'}
          </Callout>
        </section>
      </div>
    </div>
  );
}
