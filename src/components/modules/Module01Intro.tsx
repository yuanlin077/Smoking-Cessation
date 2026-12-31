import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  HEALTH_CONSEQUENCES,
  QUIT_BENEFITS_TIMELINE,
} from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { Callout, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module01Intro() {
  const { navigateToModule, resetConsultation } = useConsultation();

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="01"
        title="Smoking Cessation"
        authority="WHO 2024 · CPG 2025 · FBM 2019"
      >
        <button
          type="button"
          onClick={resetConsultation}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          New Session
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m2')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Red Flags &amp; Referral
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      {/* Objectives & Importance */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Objectives of Smoking Cessation Counselling
          </h2>
          <ul className="space-y-2 text-sm text-[#334155] list-disc list-inside leading-relaxed">
            <li>Standardise patient screening, dependence assessment, and NRT counselling across pharmacists.</li>
            <li>Screen early for red flags, contraindications, and drug interactions requiring doctor review.</li>
            <li>Equip patients with practical craving-coping strategies (MI/5Rs, 5Ds, DEAD, 12Ms) and an individualised Quit Plan.</li>
            <li>Provide empathetic, non-judgemental support through initial counselling and follow-up calls.</li>
          </ul>
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Pharmacist&apos;s Role &amp; Teleconsultation Scope
          </h2>
          <ul className="space-y-2 text-sm text-[#334155] list-disc list-inside leading-relaxed">
            <li>Assess readiness, dependence, triggers, medical history, and interacting medicines.</li>
            <li>Initiate and counsel appropriate OTC / pharmacist-authorised NRT regimens within scope.</li>
            <li>Teach exact application/chewing technique using Teach-Back, and monitor side effects or lapses.</li>
            <li>Convert to face-to-face review or refer to MO / ED whenever red flags or complex conditions arise.</li>
          </ul>
        </div>
      </section>

      {/* Health Consequences of Smoking */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Health Consequences of Smoking &amp; Nicotine Dependence
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Tobacco smoking causes preventable morbidity and premature mortality affecting nearly
            every organ system. Nicotine sustains addiction while combustion products drive most
            chronic disease risk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HEALTH_CONSEQUENCES.map((group) => (
            <div
              key={group.system}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2.5"
            >
              <h3 className="text-sm font-bold text-[#B42318]">{group.system}</h3>
              <ul className="space-y-1.5 text-sm text-[#334155] list-disc list-inside leading-relaxed">
                {group.effects.map((eff, idx) => (
                  <li key={idx}>{eff}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits of Quitting Smoking Timeline */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#ECF7F2]">
          <h2 className="text-base font-semibold text-[#0B4A35]">
            Benefits of Quitting Smoking — Recovery Timeline
          </h2>
          <p className="text-xs text-[#0F7652] mt-0.5">
            Quitting at any age delivers immediate and long-term cardiovascular, respiratory, and
            survival benefits.
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {QUIT_BENEFITS_TIMELINE.map((item) => (
            <div
              key={item.time}
              className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 hover:bg-[#FAFBFD]"
            >
              <span className="font-mono tabular-nums text-xs font-bold text-[#0F7652] sm:w-32 shrink-0">
                {item.time}
              </span>
              <p className="text-sm text-[#334155] leading-relaxed">{item.benefit}</p>
            </div>
          ))}
        </div>
      </section>

      <Callout tone="info" title="Important Teleconsultation Limitation">
        Teleconsultation cannot replace physical examination (e.g., inspecting patch-site skin
        rashes or oral lesions) or acute emergency assessment. Always screen for urgent red flags
        next in <strong>Module 02</strong> before proceeding with routine smoking cessation intake.
      </Callout>
    </div>
  );
}
