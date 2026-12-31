import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  FIVE_RS_FRAMEWORK,
  MI_OARS_SKILLS,
  MI_PRINCIPLES,
} from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { Callout, FieldLabel, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module06MI5Rs() {
  const { assessment, setAssessment, navigateToModule } = useConsultation();

  const isNotReady =
    assessment.readinessToQuit === 'pre-contemplation' ||
    assessment.readinessToQuit === 'contemplation';

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="06"
        title="Motivational Interviewing & 5Rs Approach"
        subtitle="Structured approach for patients who are NOT yet ready to quit (Pre-contemplation & Contemplation stages). Combines Motivational Interviewing (MI / OARS) with the 5Rs framework."
        authority="WHO 2024 · Clinical Best Practice"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m5')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 05
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m7')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Pharmacotherapy
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      <Callout
        tone={isNotReady ? 'warn' : 'info'}
        title={
          isNotReady
            ? `Current Patient Stage: ${assessment.readinessToQuit === 'pre-contemplation' ? 'Pre-Contemplation' : 'Contemplation'} — MI & 5Rs Recommended`
            : 'When to Use This Module'
        }
      >
        {isNotReady
          ? 'Do not force a Quit Date today. Focus on empathy, exploring ambivalence, and keeping the door open for a future quit attempt.'
          : 'This module is designed specifically for patients in Pre-contemplation or Contemplation. If the patient is already in Preparation or Action, you may proceed directly to Module 07 (Pharmacotherapy) or Module 12 (Quit Plan).'}
      </Callout>

      {/* Part A: Motivational Interviewing Principles */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            A) Motivational Interviewing (MI) Core Principles
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Four guiding principles to build intrinsic motivation without arguing or lecturing.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MI_PRINCIPLES.map((p) => (
            <div key={p.title} className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-1.5">
              <h3 className="text-sm font-bold text-[#0B5E9E]">{p.title}</h3>
              <p className="text-sm text-[#334155] leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OARS Core Micro-Skills */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#EFF6FC]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            MI Communication Skills — OARS
          </h2>
        </div>
        <div className="divide-y divide-[#E2E8F0]">
          {MI_OARS_SKILLS.map((skill) => (
            <div key={skill.letter} className="px-6 py-4 flex items-start gap-4">
              <span className="font-mono font-bold text-xl text-[#0B5E9E] w-7 shrink-0">
                {skill.letter}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-sm font-semibold text-[#0F172A]">{skill.name}</p>
                <p className="text-xs text-[#64748B]">{skill.description}</p>
                <ul className="list-disc list-inside text-xs text-[#334155] space-y-1 pt-1">
                  {skill.examples.map((ex, idx) => (
                    <li key={idx} className="italic">
                      &ldquo;{ex}&rdquo;
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MI Discussion Notes */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <FieldLabel
          htmlFor="miNotes"
          label="MI Discussion Notes (Optional)"
          hint="Key patient values, change talk heard, or agreed small next step."
        />
        <textarea
          id="miNotes"
          rows={3}
          value={assessment.miNotes}
          onChange={(e) => setAssessment((p) => ({ ...p, miNotes: e.target.value }))}
          placeholder="Key patient values, change talk heard, or agreed small next step…"
          className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
        />
      </section>

      {/* Part B: 5Rs Approach */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            B) The 5Rs Approach (For Unmotivated Patients)
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Brief, structured intervention to enhance readiness during Pre-contemplation and
            Contemplation. Any notes entered below automatically appear in the Module 12 Quit Plan
            summary.
          </p>
        </div>

        <div className="space-y-3">
          {FIVE_RS_FRAMEWORK.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3"
            >
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-xl text-[#0F7652] w-7 shrink-0">
                  {item.letter}
                </span>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <h3 className="text-base font-semibold text-[#0F172A]">{item.title}</h3>
                  <p className="text-sm text-[#334155]">{item.prompt}</p>
                  <ul className="list-disc list-inside text-xs text-[#64748B] space-y-1 pt-0.5">
                    {item.examples.map((ex, idx) => (
                      <li key={idx}>{ex}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <input
                type="text"
                value={assessment.fiveRsNotes[item.id]}
                onChange={(e) =>
                  setAssessment((p) => ({
                    ...p,
                    fiveRsNotes: { ...p.fiveRsNotes, [item.id]: e.target.value },
                  }))
                }
                placeholder={`Optional patient note for ${item.title}…`}
                className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded-lg bg-[#FAFBFD]"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
