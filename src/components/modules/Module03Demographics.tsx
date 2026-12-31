import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  MEDICAL_FLAG_ITEMS,
  REASON_TO_QUIT_OPTIONS,
} from '../../data/modulesCore';
import { useConsultation } from '../../context/ConsultationContext';
import { ConsultationType, ReadinessStage } from '../../types/clinical';
import { Callout, FieldLabel, ModuleHeader } from '../ui/ClinicalPrimitives';

const READINESS_OPTIONS: { value: ReadinessStage; label: string; detail: string }[] = [
  {
    value: 'pre-contemplation',
    label: 'Pre-Contemplation',
    detail: 'Has no plan to quit in next 6 months',
  },
  {
    value: 'contemplation',
    label: 'Contemplation',
    detail: 'Intends to quit in next 6 months',
  },
  {
    value: 'preparation',
    label: 'Preparation',
    detail: 'Ready to quit in next 1 month',
  },
  {
    value: 'action',
    label: 'Action',
    detail: 'In the process of quitting',
  },
];

export function Module03Demographics() {
  const {
    assessment,
    setAssessment,
    hasUrgentFlag,
    hasDoctorReferralFlag,
    navigateToModule,
  } = useConsultation();

  const toggleReasonToQuit = (reason: string) => {
    setAssessment((prev) => {
      const exists = prev.reasonToQuitCategories.includes(reason);
      return {
        ...prev,
        reasonToQuitCategories: exists
          ? prev.reasonToQuitCategories.filter((r) => r !== reason)
          : [...prev.reasonToQuitCategories, reason],
      };
    });
  };

  const toggleMedicalFlag = (key: keyof typeof assessment.medicalFlags) => {
    setAssessment((prev) => ({
      ...prev,
      medicalFlags: {
        ...prev.medicalFlags,
        [key]: !prev.medicalFlags[key],
      },
    }));
  };

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="03"
        title="Patient Demographics & Medical Screening"
        authority="FBM 2019 (p.22)"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m2')}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 02
        </button>
        <button
          type="button"
          onClick={() => navigateToModule('m4')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          Next: Smoking History
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </ModuleHeader>

      <Callout tone="info" title="Privacy Notice (PDPA 2010)">
        All entries in this guide remain stored locally in your browser only. Use initials or
        anonymised clinic codes instead of full patient names or full I/C numbers during draft
        consultations, and transfer final records into your official clinic EMR.
      </Callout>

      {/* SECTION 1: Patient Demographic Data */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6">
        <div className="pb-4 border-b border-[#E2E8F0]">
          <h2 className="text-lg font-semibold text-[#0F172A]">1. Patient Demographic Data</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Indicate whether this session is the patient&apos;s First Counselling or a Follow-Up.
          </p>
        </div>

        {/* Consultation Type: First Counselling or Follow-up */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-2">
          <p className="text-xs font-semibold text-[#334155]">Consultation Type</p>
          <div className="flex flex-wrap gap-3">
            {(
              [
                { value: 'first', label: 'First Counselling' },
                { value: 'follow-up', label: 'Follow-Up' },
              ] as { value: ConsultationType; label: string }[]
            ).map((opt) => {
              const checked = assessment.consultationType === opt.value;
              return (
                <label
                  key={opt.value}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${
                    checked
                      ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E] font-semibold'
                      : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <input
                    type="radio"
                    name="consultationType"
                    checked={checked}
                    onChange={() => setAssessment((p) => ({ ...p, consultationType: opt.value }))}
                    className="accent-[#0B5E9E]"
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
        </div>

        {/* Quit Dates Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#EFF6FC] border border-[#C5DEF2] rounded-lg p-4">
          <div>
            <FieldLabel
              htmlFor="targetQuitDate"
              label="Target Quit Date"
              hint="Synced with Module 12 Quit Plan (STAR — applicable to Preparation & Action stages)"
            />
            <input
              id="targetQuitDate"
              type="date"
              value={assessment.targetQuitDate}
              onChange={(e) => setAssessment((p) => ({ ...p, targetQuitDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel
              htmlFor="actualQuitDate"
              label="Actual Quit Date (Optional)"
              hint="Only applicable once patient begins complete abstinence"
            />
            <input
              id="actualQuitDate"
              type="date"
              value={assessment.actualQuitDate}
              onChange={(e) => setAssessment((p) => ({ ...p, actualQuitDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
        </div>

        {/* Trimmed Demographics Grid (IC, Code, RN, Household Income, Education, Tel 1 & Tel 2 removed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FieldLabel htmlFor="patientRef" label="Name / Initials" />
            <input
              id="patientRef"
              type="text"
              value={assessment.patientRef}
              onChange={(e) => setAssessment((p) => ({ ...p, patientRef: e.target.value }))}
              placeholder="Patient name or initials"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel htmlFor="age" label="Age (years)" />
            <input
              id="age"
              type="number"
              min={10}
              max={120}
              value={assessment.age}
              onChange={(e) => setAssessment((p) => ({ ...p, age: e.target.value }))}
              placeholder="e.g. 38"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white tabular-nums"
            />
          </div>

          <div>
            <FieldLabel htmlFor="sex" label="Gender" />
            <select
              id="sex"
              value={assessment.sex}
              onChange={(e) =>
                setAssessment((p) => ({ ...p, sex: e.target.value as typeof p.sex }))
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="">Select…</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Prefer not to state">Prefer not to state</option>
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="race" label="Race" />
            <select
              id="race"
              value={assessment.race}
              onChange={(e) =>
                setAssessment((p) => ({ ...p, race: e.target.value as typeof p.race }))
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="">Select…</option>
              <option value="Malay">Malay</option>
              <option value="Chinese">Chinese</option>
              <option value="Indian">Indian</option>
              <option value="Others">Others</option>
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="maritalStatus" label="Marital Status" />
            <select
              id="maritalStatus"
              value={assessment.maritalStatus}
              onChange={(e) =>
                setAssessment((p) => ({
                  ...p,
                  maritalStatus: e.target.value as typeof p.maritalStatus,
                }))
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="">Select…</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widow(er)">Widow(er)</option>
            </select>
          </div>

          <div>
            <FieldLabel htmlFor="occupation" label="Occupation" />
            <input
              id="occupation"
              type="text"
              value={assessment.occupation}
              onChange={(e) => setAssessment((p) => ({ ...p, occupation: e.target.value }))}
              placeholder="e.g. Teacher, driver, student, retired…"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <FieldLabel htmlFor="readinessToQuit" label="Readiness to Quit (Current Stage)" />
            <select
              id="readinessToQuit"
              value={assessment.readinessToQuit}
              onChange={(e) =>
                setAssessment((p) => ({
                  ...p,
                  readinessToQuit: e.target.value as ReadinessStage,
                }))
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              {READINESS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label} — {opt.detail}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Reason to Quit */}
        <div className="pt-2 border-t border-[#F1F5F9] space-y-3">
          <FieldLabel label="Reason to Quit" hint="Select all that apply" />
          <div className="flex flex-wrap gap-3">
            {REASON_TO_QUIT_OPTIONS.map((item) => {
              const checked = assessment.reasonToQuitCategories.includes(item);
              return (
                <label
                  key={item}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${
                    checked
                      ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E] font-medium'
                      : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleReasonToQuit(item)}
                    className="accent-[#0B5E9E]"
                  />
                  {item}
                </label>
              );
            })}
          </div>
          <input
            type="text"
            value={assessment.reasonToQuit}
            onChange={(e) => setAssessment((p) => ({ ...p, reasonToQuit: e.target.value }))}
            placeholder="State personal details or other reasons (e.g., protect young children from secondhand smoke)…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>
      </section>

      {/* SECTION 2: Medical Conditions & Medication Screening */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6">
        <div className="pb-3 border-b border-[#E2E8F0]">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            2. Medical Conditions, Medication &amp; Safety Screening
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Screen comorbidities, current medications (check Module 11 PAH interactions), allergies,
            and safety flags before recommending NRT.
          </p>
        </div>

        {(hasUrgentFlag || hasDoctorReferralFlag) && (
          <Callout
            tone={hasUrgentFlag ? 'danger' : 'warn'}
            title={
              hasUrgentFlag
                ? 'Urgent Red Flag Selected — Escalate Immediately'
                : 'Doctor Review Flag Selected — Co-Manage with MO / FMS'
            }
          >
            {hasUrgentFlag
              ? 'One or more emergency red flags are active. Stop routine counselling and refer to ED / 999 (see Module 02).'
              : 'One or more medical precautions or special-population flags are active. Review Module 02 referral criteria before initiating NRT.'}
          </Callout>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FieldLabel
              htmlFor="existingConditions"
              label="Existing Medical Conditions"
              hint="e.g., asthma/COPD, diabetes, hypertension, heart disease, psychiatric history"
            />
            <textarea
              id="existingConditions"
              rows={3}
              value={assessment.existingConditions}
              onChange={(e) => setAssessment((p) => ({ ...p, existingConditions: e.target.value }))}
              placeholder="List relevant medical conditions…"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel
              htmlFor="prescribedMeds"
              label="Current Prescribed Medications"
              hint="Flag clozapine, olanzapine, warfarin, theophylline, methadone, etc."
            />
            <textarea
              id="prescribedMeds"
              rows={3}
              value={assessment.prescribedMeds}
              onChange={(e) => setAssessment((p) => ({ ...p, prescribedMeds: e.target.value }))}
              placeholder="List medication name, dose, and frequency…"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel
              htmlFor="otcSupplements"
              label="OTC Medicines / Herbal Supplements"
            />
            <input
              id="otcSupplements"
              type="text"
              value={assessment.otcSupplements}
              onChange={(e) => setAssessment((p) => ({ ...p, otcSupplements: e.target.value }))}
              placeholder="Any self-purchased products or traditional remedies…"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel htmlFor="allergies" label="Drug / Adhesive Allergies" />
            <input
              id="allergies"
              type="text"
              value={assessment.allergies}
              onChange={(e) => setAssessment((p) => ({ ...p, allergies: e.target.value }))}
              placeholder="e.g., NKDA, adhesive rash, menthol sensitivity…"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
        </div>

        <div>
          <FieldLabel
            htmlFor="priorAdverseReactions"
            label="Prior Adverse Reactions to Smoking Cessation Products"
          />
          <input
            id="priorAdverseReactions"
            type="text"
            value={assessment.priorAdverseReactions}
            onChange={(e) => setAssessment((p) => ({ ...p, priorAdverseReactions: e.target.value }))}
            placeholder="e.g., patch skin redness, vivid dreams, hiccups from gum…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>

        {/* Safety / Referral Screening Flags */}
        <div className="space-y-3 pt-2 border-t border-[#F1F5F9]">
          <FieldLabel
            label="Safety &amp; Referral Screening Flags"
            hint="Tick any applicable condition — active alerts automatically appear in the sidebar and Module 02"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {MEDICAL_FLAG_ITEMS.map((item) => {
              const checked = assessment.medicalFlags[item.key];
              const isDanger = item.severity === 'danger';
              return (
                <label
                  key={item.key}
                  className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                    checked
                      ? isDanger
                        ? 'bg-[#FEF3F2] border-[#B42318] text-[#7A1912]'
                        : 'bg-[#FEF8EC] border-[#B45309] text-[#6E3406]'
                      : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleMedicalFlag(item.key)}
                    className={`mt-0.5 shrink-0 ${
                      isDanger ? 'accent-[#B42318]' : 'accent-[#B45309]'
                    }`}
                  />
                  <div>
                    <p className="font-semibold leading-snug">{item.label}</p>
                    <p className="opacity-85 mt-0.5 leading-relaxed">{item.note}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
