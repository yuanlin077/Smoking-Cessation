import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DEAD_STRATEGY, FIVE_DS_STRATEGY, TWELVE_MS_STRATEGY } from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { FieldLabel, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module08Strategies() {
  const { assessment, setAssessment, navigateToModule } = useConsultation();

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="08"
        title="Additional Counselling: 5Ds, DEAD & 12Ms Strategies"
        subtitle="Practical behavioural coping frameworks for managing acute nicotine cravings and triggers (FBM 2019 Counselling Guide, Section B — PDF p.37 + KKM 12Ms Strategy)."
        authority="FBM 2019 (PDF p.37) · KKM 12Ms"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m7')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 07
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m9')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Withdrawal &amp; Side Effects
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      {/* 5Ds Strategy */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#EFF6FC]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Using the 5Ds Strategy to Cope with Nicotine Withdrawal Symptoms
          </h2>
          <p className="text-xs text-[#475569] mt-0.5">
            Coach patients to apply these steps the moment an urge peaks (cravings typically subside
            within 5–10 minutes).
          </p>
        </div>
        <div className="divide-y divide-[#E2E8F0]">
          {FIVE_DS_STRATEGY.map((item) => (
            <div key={item.word} className="px-6 py-4 flex items-start gap-4 hover:bg-[#FAFBFD]">
              <span className="font-mono font-bold text-lg text-[#0B5E9E] w-7 shrink-0">
                {item.letter}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F172A]">{item.word}</p>
                <p className="text-sm text-[#475569] mt-0.5 leading-relaxed">{item.action}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DEAD Strategy */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Using the DEAD Strategy to Cope with Nicotine Withdrawal Symptoms
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Structured trigger-removal and distraction routine (PDF p.37).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEAD_STRATEGY.map((item) => (
            <div
              key={item.word}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex items-start gap-4"
            >
              <span className="font-mono font-bold text-2xl text-[#0F7652] w-8 shrink-0">
                {item.letter}
              </span>
              <div className="space-y-1">
                <p className="text-base font-semibold text-[#0F172A]">{item.word}</p>
                <p className="text-sm text-[#334155] leading-relaxed">{item.action}</p>
                <p className="text-xs text-[#64748B] italic pt-1">Tip: {item.example}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12Ms Strategy (KKM Info Sihat, translated to English) */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#ECF7F2]">
          <h2 className="text-base font-semibold text-[#0B4A35]">
            Using the 12Ms Strategy to Manage Cravings (KKM Malaysia)
          </h2>
          <p className="text-xs text-[#0F7652] mt-0.5">
            Twelve practical behavioural coping tips promoted by the Ministry of Health Malaysia
            (adapted into English).
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px md:bg-[#E2E8F0]">
          {TWELVE_MS_STRATEGY.map((item) => (
            <div key={item.num} className="bg-white p-4 flex items-start gap-3.5 hover:bg-[#FAFBFD]">
              <span className="font-mono tabular-nums font-bold text-xs text-[#0F7652] bg-[#ECF7F2] rounded-md w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">
                {item.num}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F172A]">{item.title}</p>
                <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">{item.action}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pharmacist Remarks */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <FieldLabel
          htmlFor="strategyRemarks"
          label="Remarks / Comments"
          hint="Auto-synced to Module 12 Quit Plan."
        />
        <textarea
          id="strategyRemarks"
          rows={4}
          value={assessment.strategyRemarks}
          onChange={(e) => setAssessment((p) => ({ ...p, strategyRemarks: e.target.value }))}
          placeholder="e.g. Patient plans to avoid the outdoor smoking corner after lunch, sip cold water, and take 10 deep breaths during afternoon meetings…"
          className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
        />
      </section>
    </div>
  );
}
