import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import {
  DECISION_FLOWCHART_NODES,
  REFERRAL_CRITERIA_CATEGORIES,
} from '../../data/referralAndAuditData';
import { useConsultation } from '../../context/ConsultationContext';
import { Callout, GuidelineCitationLine, ModuleHeader } from '../ui/ClinicalPrimitives';

export function Module02RedFlags() {
  const { navigateToModule, hasUrgentFlag, hasDoctorReferralFlag } = useConsultation();
  const [nodeId, setNodeId] = useState<string>('start');
  const [history, setHistory] = useState<string[]>([]);

  const node = DECISION_FLOWCHART_NODES[nodeId] || DECISION_FLOWCHART_NODES.start;

  const chooseOption = (nextId: string) => {
    setHistory((prev) => [...prev, nodeId]);
    setNodeId(nextId);
  };

  const goBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setNodeId(prev);
  };

  const resetFlow = () => {
    setHistory([]);
    setNodeId('start');
  };

  const toneBorder = {
    info: 'border-[#C5DEF2]',
    ok: 'border-[#B6E1CE]',
    warn: 'border-[#F5D597]',
    danger: 'border-[#F7C7C3]',
  }[node.level];

  const toneText = {
    info: 'text-[#0B5E9E]',
    ok: 'text-[#0F7652]',
    warn: 'text-[#B45309]',
    danger: 'text-[#B42318]',
  }[node.level];

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="02"
        title="Red Flags & Doctor Referral Criteria"
        subtitle="Screen immediately for emergency red flags and conditions requiring doctor (MO/FMS), face-to-face, or specialist referral before proceeding with teleconsultation."
        authority="FBM 2019 · Clinical Best Practice"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m1')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 01
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m3')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Demographics
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      {(hasUrgentFlag || hasDoctorReferralFlag) && (
        <Callout
          tone={hasUrgentFlag ? 'danger' : 'warn'}
          title={
            hasUrgentFlag
              ? 'Active Urgent Red Flag Detected in Patient Screening (Module 03)'
              : 'Active Doctor Review Flag Detected in Patient Screening (Module 03)'
          }
        >
          {hasUrgentFlag
            ? 'One or more acute emergency flags are currently ticked in Module 03. Stop routine counselling and follow the Emergency Referral (ED / 999) guidance below.'
            : 'One or more precaution / special-population flags are ticked in Module 03. Review the Doctor Assessment (MO / FMS) criteria before initiating NRT.'}
        </Callout>
      )}

      {/* Referral Criteria by Urgency */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#0F172A]">Red Flags &amp; Referral Criteria</h2>
        <div className="grid grid-cols-1 gap-4">
          {REFERRAL_CRITERIA_CATEGORIES.map((cat) => (
            <Callout key={cat.heading} tone={cat.level} title={cat.heading}>
              <p className="text-xs font-medium opacity-85 mb-2">Timeframe: {cat.timeframe}</p>
              <ul className="space-y-1.5 list-disc list-inside text-sm mb-3">
                {cat.criteria.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
              <p className="text-sm font-medium border-t border-current/15 pt-2">
                Action: {cat.action}
              </p>
            </Callout>
          ))}
        </div>
      </section>

      {/* Interactive Triage Decision Flowchart */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[#0F172A]">Interactive Triage Pathway</h2>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                type="button"
                onClick={goBack}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={resetFlow}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Restart
            </button>
          </div>
        </div>

        <div className={`bg-white border-2 ${toneBorder} rounded-xl p-6 space-y-4`}>
          <p className={`text-xs font-semibold ${toneText}`}>{node.stage}</p>
          <h3 className="text-lg font-bold text-[#0F172A] leading-snug">{node.question}</h3>
          <p className="text-sm text-[#475569] leading-relaxed">{node.detail}</p>

          {node.options.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {node.options.map((opt) => (
                <button
                  key={opt.nextId + opt.label}
                  type="button"
                  onClick={() => chooseOption(opt.nextId)}
                  className="text-left p-4 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#0B5E9E] hover:bg-[#EFF6FC] transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-[#0F172A]">{opt.label}</p>
                  {opt.hint && <p className="text-xs text-[#64748B] mt-0.5">{opt.hint}</p>}
                </button>
              ))}
            </div>
          )}

          {node.outcome && (
            <div className="pt-2 space-y-4">
              <Callout tone={node.level} title={node.outcome.actionTitle}>
                <p className="text-xs font-medium opacity-85 mb-2">
                  Pathway: {node.outcome.pathway} · Timeframe: {node.outcome.timeframe}
                </p>
                <ul className="space-y-1.5 list-disc list-inside text-sm">
                  {node.outcome.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </Callout>
              <GuidelineCitationLine citation={node.outcome.citation} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
