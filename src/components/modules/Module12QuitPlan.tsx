import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  FileText,
  Printer,
  RefreshCw,
} from 'lucide-react';
import {
  FIVE_RS_FRAMEWORK,
  interpretFTCD,
  MEDICAL_FLAG_ITEMS,
  NRT_TREATMENT_CHOICES,
  SMOKING_HISTORY_TRIGGERS,
  STAR_REMOVE_CHECKLIST,
  TREATMENT_WEEK_OPTIONS,
} from '../../data/modulesCore';
import { NICOTINE_PATCH_TAPERING_GUIDE } from '../../data/pharmacotherapyData';
import { useConsultation } from '../../context/ConsultationContext';
import { QuitPlanState } from '../../types/clinical';
import { Callout, FieldLabel, ModuleHeader } from '../ui/ClinicalPrimitives';

const CRAVING_STRATEGY_OPTIONS = [
  '5Ds — Delay reaching for cigarettes until urges pass',
  '5Ds — Distract with walk, fruit, shower, or exercise',
  '5Ds — Drink plain water slowly',
  '5Ds — Take 10 slow deep breaths',
  '5Ds — Discuss feelings with someone close / support forum',
  'DEAD — Escape smoking zones & discard lighters/ashtrays',
  'DEAD — Avoid smoking corners, spicy foods & strong caffeine',
  '12Ms — Keep busy, wash hands, shower, pray/mindfulness & think positively',
  'Short-acting NRT gum PRN for breakthrough urges',
];

const PRODUCT_TYPE_LABELS: Record<string, string> = {
  cigarettes: 'Conventional Cigarettes',
  vape: 'Electronic Cigarette / Vape',
  htp: 'Heated Tobacco Product (HTP)',
  dual: 'Dual Use (Cigarettes + Vape / HTP)',
  other: 'Other Tobacco Product',
};

const STAGE_DISPLAY: Record<string, string> = {
  'pre-contemplation': 'Pre-Contemplation',
  contemplation: 'Contemplation',
  preparation: 'Preparation',
  action: 'Action',
};

export function Module12QuitPlan() {
  const {
    assessment,
    setAssessment,
    ftcdAnsweredCount,
    ftcdTotalScore,
    quitPlan,
    setQuitPlan,
    loadSampleQuitPlan,
    navigateToModule,
  } = useConsultation();
  const [copied, setCopied] = useState(false);

  const dailyCost = parseFloat(assessment.avgCostPerDayRm);
  const hasValidCost = Number.isFinite(dailyCost) && dailyCost > 0;
  const monthlySavings = hasValidCost ? (dailyCost * 30).toFixed(0) : null;
  const yearlySavings = hasValidCost ? (dailyCost * 365).toFixed(0) : null;

  const ftcdInterp = ftcdAnsweredCount === 6 ? interpretFTCD(ftcdTotalScore) : null;
  const isStarApplicable =
    assessment.readinessToQuit === 'preparation' || assessment.readinessToQuit === 'action';

  const effectiveTargetDate = quitPlan.targetQuitDate || assessment.targetQuitDate;
  const effectiveActualDate = quitPlan.actualQuitDate || assessment.actualQuitDate;

  const activeFlagLabels = MEDICAL_FLAG_ITEMS.filter((item) => assessment.medicalFlags[item.key]).map(
    (item) => item.label
  );

  // Merge Module 04 smokingTriggers with Quit Plan mainTriggers for live display
  const mergedTriggers = Array.from(
    new Set([...quitPlan.mainTriggers, ...assessment.smokingTriggers])
  );

  // Merge Module 08 & Module 10 remarks cleanly for live sync
  const autoRemarksCombined = [assessment.strategyRemarks, assessment.challengesRemarks]
    .filter(Boolean)
    .join('\n');
  const displayChallengesNote = quitPlan.anticipatedChallenges || autoRemarksCombined;

  // Check if any 5Rs or MI notes were recorded
  const populatedFiveRs = FIVE_RS_FRAMEWORK.filter(
    (item) => assessment.fiveRsNotes[item.id].trim().length > 0
  ).map((item) => ({ title: item.title, note: assessment.fiveRsNotes[item.id].trim() }));
  const hasFiveRsOrMi = populatedFiveRs.length > 0 || assessment.miNotes.trim().length > 0;

  // Optional treatment choice synced from Module 07 (falls back to quitPlan dropdown if chosen)
  const effectiveTreatmentChoice =
    assessment.selectedTreatmentChoice || quitPlan.pharmacotherapyPlan || '';
  const effectiveTreatmentWeek =
    assessment.currentTreatmentWeek || quitPlan.currentTreatmentWeek || '';
  const effectiveNrtDetails =
    quitPlan.nrtRegimenDetails || assessment.selectedTreatmentNote || '';

  const selectedTrack =
    quitPlan.taperingTrack === 'heavy'
      ? NICOTINE_PATCH_TAPERING_GUIDE.heavy
      : quitPlan.taperingTrack === 'light'
        ? NICOTINE_PATCH_TAPERING_GUIDE.light
        : null;

  // Vape / E-Cigarette & Heated Tobacco auto-sync check (20 puffs = 1 mg nicotine)
  const parsedPuffs = parseFloat(assessment.vape.puffsPerDay);
  const hasValidPuffs = Number.isFinite(parsedPuffs) && parsedPuffs > 0;
  const estimatedNicotineMg = hasValidPuffs
    ? (parsedPuffs / 20).toFixed(parsedPuffs % 20 === 0 ? 1 : 2)
    : null;
  const hasVapeInput = Boolean(
    assessment.vape.puffsPerDay.trim() ||
      assessment.vape.nicotineStrengthMg.trim() ||
      assessment.vape.timeToFirstPuff.trim() ||
      assessment.vape.podsOrMlPerWeek.trim()
  );
  const hasHtpInput = Boolean(
    assessment.htp.deviceBrandModel.trim() ||
      assessment.htp.sticksPerDay.trim() ||
      assessment.htp.timeToFirstStick.trim()
  );
  const hasNonCigInput = hasVapeInput || hasHtpInput;

  const toggleInPlan = (
    field: 'mainTriggers' | 'cravingStrategies' | 'removedTobaccoItems',
    val: string
  ) => {
    setQuitPlan((prev) => {
      const exists = prev[field].includes(val);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((i) => i !== val) : [...prev[field], val],
      };
    });
  };

  const syncFromModules = () => {
    const cigsMatch = assessment.dailyConsumption.match(/\d+/);
    const cigsNum = cigsMatch ? parseInt(cigsMatch[0], 10) : null;
    const autoTrack: QuitPlanState['taperingTrack'] =
      cigsNum !== null && cigsNum < 15 ? 'light' : 'heavy';

    setQuitPlan((prev) => ({
      ...prev,
      targetQuitDate: assessment.targetQuitDate || prev.targetQuitDate,
      actualQuitDate: assessment.actualQuitDate || prev.actualQuitDate,
      mainTriggers:
        assessment.smokingTriggers.length > 0
          ? Array.from(new Set([...prev.mainTriggers, ...assessment.smokingTriggers]))
          : prev.mainTriggers,
      customTrigger: assessment.smokingTriggerOther || prev.customTrigger,
      taperingTrack: cigsNum !== null ? autoTrack : prev.taperingTrack,
      anticipatedChallenges: autoRemarksCombined || prev.anticipatedChallenges,
      pharmacotherapyPlan: assessment.selectedTreatmentChoice || prev.pharmacotherapyPlan,
      currentTreatmentWeek: assessment.currentTreatmentWeek || prev.currentTreatmentWeek,
      nrtRegimenDetails: assessment.selectedTreatmentNote || prev.nrtRegimenDetails,
    }));
  };

  const buildSummaryText = () => {
    const reasonToQuitParts = [
      ...assessment.reasonToQuitCategories,
      assessment.reasonToQuit.trim(),
    ].filter(Boolean);

    const reasonForSmokingParts = [
      ...assessment.reasonForSmoking,
      assessment.reasonForSmokingOther.trim(),
    ].filter(Boolean);

    const relapseReasonParts = [
      ...assessment.relapseReasons,
      assessment.relapseReasonOther.trim(),
    ].filter(Boolean);

    const lines: string[] = [
      'QUIT PLAN & TELECONSULTATION SUMMARY',
      '====================================',
      `Consultation Type: ${assessment.consultationType === 'first' ? 'First Counselling' : 'Follow-Up'}`,
      `Stage of Change: ${STAGE_DISPLAY[assessment.readinessToQuit] || assessment.readinessToQuit}`,
      `Fagerström Score: ${ftcdAnsweredCount === 6 ? `${ftcdTotalScore}/10 (${ftcdInterp?.level})` : 'Incomplete'}`,
      '',
      'PATIENT DEMOGRAPHICS',
      `  Name / Initials: ${assessment.patientRef || '—'}`,
      `  Age / Gender: ${assessment.age || '—'} yrs / ${assessment.sex || '—'}`,
      `  Race / Marital Status: ${assessment.race || '—'} / ${assessment.maritalStatus || '—'}`,
      `  Occupation: ${assessment.occupation || '—'}`,
      `  Reason to Quit: ${reasonToQuitParts.length > 0 ? reasonToQuitParts.join(', ') : '—'}`,
      '',
      'MEDICAL CONDITIONS, MEDICATION & SAFETY SCREENING',
      `  Existing Conditions: ${assessment.existingConditions || '—'}`,
      `  Prescribed Medications: ${assessment.prescribedMeds || '—'}`,
      `  OTC / Herbal Supplements: ${assessment.otcSupplements || '—'}`,
      `  Drug / Adhesive Allergies: ${assessment.allergies || '—'}`,
      `  Prior Adverse Reactions: ${assessment.priorAdverseReactions || '—'}`,
      `  Safety / Referral Flags: ${activeFlagLabels.length > 0 ? activeFlagLabels.join('; ') : 'None ticked'}`,
      '',
      'SMOKING HISTORY',
      `  Primary Product: ${PRODUCT_TYPE_LABELS[assessment.productType] || assessment.productType}`,
      `  Duration: ${assessment.durationOfUse || '—'}`,
      `  Avg. Cigarettes / Day: ${assessment.dailyConsumption || '—'}${assessment.cigaretteBrand ? ` (${assessment.cigaretteBrand})` : ''}`,
      ...(monthlySavings && yearlySavings
        ? [
            `  Avg. Cost / Estimated Savings: RM ${Number(dailyCost).toFixed(2)}/day · RM ${Number(monthlySavings).toLocaleString()}/month · RM ${Number(yearlySavings).toLocaleString()}/year`,
          ]
        : [`  Avg. Cost / Day: ${assessment.avgCostPerDayRm ? `RM ${assessment.avgCostPerDayRm}` : '—'}`]),
      `  Reason(s) for Smoking: ${reasonForSmokingParts.length > 0 ? reasonForSmokingParts.join(', ') : '—'}`,
      `  Trigger Factors: ${assessment.smokingTriggers.length > 0 ? assessment.smokingTriggers.join(', ') : '—'}${assessment.smokingTriggerOther ? `; Other: ${assessment.smokingTriggerOther}` : ''}`,
      `  Previous Quit Attempts: ${assessment.previousQuitAttempts || '—'} | Last Attempt: ${assessment.lastAttemptDate || '—'} | Longest Quit: ${assessment.longestQuitDuration || '—'}`,
      `  Previous Method / Treatment: ${assessment.previousTreatments || '—'}`,
      `  Relapse: ${assessment.isRelapse ? (assessment.isRelapse === 'yes' ? `Yes (${relapseReasonParts.join(', ') || 'reason not specified'})` : 'No') : '—'}`,
    ];

    if (hasNonCigInput) {
      lines.push('', 'VAPE / E-CIGARETTE & HEATED TOBACCO NOTES (20 puffs = 1 mg nicotine)');
      if (hasVapeInput) {
        if (assessment.vape.puffsPerDay.trim()) {
          lines.push(
            `  Vape Puffs / Day: ${assessment.vape.puffsPerDay}${estimatedNicotineMg !== null ? ` (~${estimatedNicotineMg} mg nicotine/day; guides NRT selection)` : ''}`
          );
        }
        if (assessment.vape.nicotineStrengthMg.trim()) {
          lines.push(`  Vape Nicotine Strength: ${assessment.vape.nicotineStrengthMg}`);
        }
        if (assessment.vape.timeToFirstPuff.trim()) {
          lines.push(`  Time to First Puff: ${assessment.vape.timeToFirstPuff}`);
        }
        if (assessment.vape.podsOrMlPerWeek.trim()) {
          lines.push(`  Pods / mL per Week: ${assessment.vape.podsOrMlPerWeek}`);
        }
      }
      if (hasHtpInput) {
        if (assessment.htp.deviceBrandModel.trim()) {
          lines.push(`  HTP Device / Brand: ${assessment.htp.deviceBrandModel}`);
        }
        if (assessment.htp.sticksPerDay.trim()) {
          lines.push(`  HTP Sticks / Day: ${assessment.htp.sticksPerDay}`);
        }
        if (assessment.htp.timeToFirstStick.trim()) {
          lines.push(`  HTP Time to First Stick: ${assessment.htp.timeToFirstStick}`);
        }
      }
    }

    if (hasFiveRsOrMi) {
      lines.push('', 'MOTIVATIONAL INTERVIEWING & 5Rs REMARKS');
      if (assessment.miNotes.trim()) {
        lines.push(`  MI Notes: ${assessment.miNotes.trim()}`);
      }
      for (const r of populatedFiveRs) {
        lines.push(`  ${r.title}: ${r.note}`);
      }
    }

    lines.push(
      '',
      'STAR APPROACH (APPLICABLE ONLY TO PREPARATION & ACTION STAGES)',
      ...(isStarApplicable
        ? []
        : [
            `  Note: Current stage is ${STAGE_DISPLAY[assessment.readinessToQuit] || assessment.readinessToQuit}. Apply STAR once the patient moves into Preparation or Action.`,
          ]),
      '  S — Set a Quit Date',
      `    Target Quit Date: ${effectiveTargetDate || 'Not set'}`,
      `    Actual Quit Date (Optional — once patient begins complete abstinence): ${effectiveActualDate || '—'}`,
      '  T — Tell Family, Friends & Co-workers',
      `    ${quitPlan.supportNetwork || '—'}`,
      '  A — Anticipate Challenges',
      `    Main Triggers: ${mergedTriggers.length > 0 ? mergedTriggers.join(', ') : 'None selected'}${quitPlan.customTrigger ? `; Other: ${quitPlan.customTrigger}` : ''}`,
      `    Active Withdrawal Symptoms: ${assessment.activeWithdrawalSymptoms.length > 0 ? assessment.activeWithdrawalSymptoms.join(', ') : 'None ticked'}`,
      `    Active NRT Side Effects: ${assessment.activeNrtSideEffects.length > 0 ? assessment.activeNrtSideEffects.join(', ') : 'None ticked'}`,
      `    Active Challenges & Relapses: ${assessment.activeChallenges.length > 0 ? assessment.activeChallenges.join(', ') : 'None ticked'}`,
      `    Coping Strategies (5Ds / DEAD / 12Ms): ${quitPlan.cravingStrategies.length > 0 ? quitPlan.cravingStrategies.join('; ') : 'None selected'}${quitPlan.customStrategy ? `; Custom: ${quitPlan.customStrategy}` : ''}`,
      `    Challenges / Remarks: ${displayChallengesNote || '—'}`,
      '  R — Remove Tobacco Products',
      ...(quitPlan.removedTobaccoItems.length > 0
        ? quitPlan.removedTobaccoItems.map((i) => `    [x] ${i}`)
        : ['    [ ] No items ticked yet']),
      ...(quitPlan.removeCustomNote ? [`    Note: ${quitPlan.removeCustomNote}`] : []),
      '',
      'TREATMENT CHOICE & NRT PHARMACOTHERAPY PLAN (OPTIONAL)',
      `  Selected Treatment: ${effectiveTreatmentChoice || 'Not selected / Decide later'}`,
      `  Current Treatment Week: ${effectiveTreatmentWeek || 'Not specified'}`,
      ...(selectedTrack
        ? [
            `  Tapering Track: ${selectedTrack.label}`,
            ...selectedTrack.steps.map((s) => `    - ${s.step} (${s.weeks}): ${s.strength}`),
          ]
        : ['  Tapering Track: Custom / Not applicable']),
      ...(effectiveNrtDetails ? [`  Details: ${effectiveNrtDetails}`] : []),
      '',
      `Pharmacist Recommendations: ${quitPlan.pharmacistRecommendations || '—'}`,
      `Next Follow-Up: ${quitPlan.agreedFollowUpDate || '—'} (${quitPlan.followUpChannel})`,
      '',
      'Safety Note: Remove 16h patch before sleep, rotate skin sites daily, fold used patch adhesive-side inward inside its pouch away from children/pets. Seek medical care immediately for chest pain, palpitations, dizziness, or severe allergic reaction.',
    );

    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures safely
    }
  };

  return (
    <div className="space-y-8">
      <ModuleHeader
        moduleNum="12"
        title="Quit Plan"
        subtitle="Consolidated patient demographics, medical screening, smoking history, 5Rs remarks, optional NRT treatment choice, withdrawal & side effects, and the STAR approach (applicable to Preparation & Action stages)."
        authority="STAR Framework · Clinical Summary"
      >
        <button
          type="button"
          onClick={() => navigateToModule('m11')}
          className="no-print inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Module 11
        </button>
        <button
          type="button"
          onClick={loadSampleQuitPlan}
          className="no-print inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          Load Sample
        </button>
        <button
          type="button"
          onClick={syncFromModules}
          className="no-print inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          Sync All Fields
        </button>
      </ModuleHeader>

      {/* Auto-Synced Clinical Snapshot */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
          <p className="text-xs text-[#64748B]">Patient / Visit Type</p>
          <p className="text-sm font-bold text-[#0F172A] mt-1 truncate">
            {assessment.patientRef || 'Not entered'}
          </p>
          <p className="text-xs text-[#0B5E9E] mt-0.5">
            {assessment.consultationType === 'first' ? 'First Counselling' : 'Follow-Up'} ·{' '}
            {STAGE_DISPLAY[assessment.readinessToQuit] || assessment.readinessToQuit}
          </p>
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
          <p className="text-xs text-[#64748B]">Fagerström Score</p>
          <p className="text-xl font-bold font-mono tabular-nums text-[#0F172A] mt-1">
            {ftcdAnsweredCount === 6 ? `${ftcdTotalScore} / 10` : '—'}
          </p>
          <p className="text-xs text-[#475569] mt-0.5">
            {ftcdInterp ? `${ftcdInterp.level} dependence` : `${ftcdAnsweredCount}/6 answered`}
          </p>
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
          <p className="text-xs text-[#64748B]">Est. Monthly / Yearly Savings</p>
          <p className="text-base font-bold font-mono tabular-nums text-[#0F7652] mt-1">
            {monthlySavings ? `RM ${Number(monthlySavings).toLocaleString()} / mo` : '—'}
          </p>
          <p className="text-xs text-[#475569] font-mono tabular-nums mt-0.5">
            {yearlySavings ? `RM ${Number(yearlySavings).toLocaleString()} / yr` : 'Enter RM/day in Module 04'}
          </p>
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
          <p className="text-xs text-[#64748B]">Synced Items</p>
          <p className="text-sm font-semibold text-[#0F172A] mt-1">
            {assessment.activeWithdrawalSymptoms.length} withdrawal ·{' '}
            {assessment.activeNrtSideEffects.length} side effects
          </p>
          <p className="text-xs text-[#64748B] truncate mt-0.5">
            {assessment.activeChallenges.length} challenges (Modules 09 &amp; 10)
          </p>
        </div>
      </section>

      {/* Auto-Synced Patient Profile: Demographics, Medical Screening & Smoking History */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5">
        <h2 className="text-base font-semibold text-[#0F172A] pb-3 border-b border-[#E2E8F0]">
          Patient Background Summary (Auto-Synced from Modules 03, 04 &amp; 06)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          {/* Demographics */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-1.5">
            <h3 className="font-semibold text-[#0F172A] text-sm mb-2">Patient Demographics</h3>
            <p><span className="text-[#64748B]">Name / Initials:</span> {assessment.patientRef || '—'}</p>
            <p><span className="text-[#64748B]">Age / Gender:</span> {assessment.age || '—'} yrs · {assessment.sex || '—'}</p>
            <p><span className="text-[#64748B]">Race / Marital Status:</span> {assessment.race || '—'} · {assessment.maritalStatus || '—'}</p>
            <p><span className="text-[#64748B]">Occupation:</span> {assessment.occupation || '—'}</p>
            <p>
              <span className="text-[#64748B]">Reason to Quit:</span>{' '}
              {[...assessment.reasonToQuitCategories, assessment.reasonToQuit].filter(Boolean).join(', ') || '—'}
            </p>
          </div>

          {/* Medical & Medication Screening */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-1.5">
            <h3 className="font-semibold text-[#0F172A] text-sm mb-2">
              Medical, Medication &amp; Safety Screening
            </h3>
            <p><span className="text-[#64748B]">Conditions:</span> {assessment.existingConditions || '—'}</p>
            <p><span className="text-[#64748B]">Medications:</span> {assessment.prescribedMeds || '—'}</p>
            <p><span className="text-[#64748B]">OTC / Supplements:</span> {assessment.otcSupplements || '—'}</p>
            <p><span className="text-[#64748B]">Allergies:</span> {assessment.allergies || '—'}</p>
            <p><span className="text-[#64748B]">Prior Adverse Rxn:</span> {assessment.priorAdverseReactions || '—'}</p>
            <p>
              <span className="text-[#64748B]">Safety Flags:</span>{' '}
              {activeFlagLabels.length > 0 ? activeFlagLabels.join('; ') : 'None ticked'}
            </p>
          </div>

          {/* Smoking History */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-1.5">
            <h3 className="font-semibold text-[#0F172A] text-sm mb-2">Smoking History</h3>
            <p><span className="text-[#64748B]">Product:</span> {PRODUCT_TYPE_LABELS[assessment.productType] || assessment.productType}</p>
            <p><span className="text-[#64748B]">Duration:</span> {assessment.durationOfUse || '—'}</p>
            <p>
              <span className="text-[#64748B]">Cig/day &amp; Brand:</span>{' '}
              {assessment.dailyConsumption || '—'}{assessment.cigaretteBrand ? ` (${assessment.cigaretteBrand})` : ''}
            </p>
            <p>
              <span className="text-[#64748B]">Quit Attempts:</span>{' '}
              {assessment.previousQuitAttempts || '—'} · Longest: {assessment.longestQuitDuration || '—'}
            </p>
            <p><span className="text-[#64748B]">Prior Method:</span> {assessment.previousTreatments || '—'}</p>
            <p>
              <span className="text-[#64748B]">Relapse:</span>{' '}
              {assessment.isRelapse
                ? assessment.isRelapse === 'yes'
                  ? `Yes (${[...assessment.relapseReasons, assessment.relapseReasonOther].filter(Boolean).join(', ') || 'unspecified'})`
                  : 'No'
                : '—'}
            </p>
          </div>
        </div>

        {/* Vape / E-Cigarette & Heated Tobacco Notes (auto-synced when any field entered in Module 04) */}
        {hasNonCigInput && (
          <div className="bg-[#EFF6FC] border border-[#C5DEF2] rounded-lg p-4 space-y-2 text-xs">
            <h3 className="font-semibold text-[#0C3E66] text-sm">
              For Vape / E-cigarette &amp; Heated Tobacco Users only (from Module 04)
            </h3>
            <p className="text-[11px] text-[#0B5E9E]">
              Conversion: 20 puffs = 1 mg nicotine · Estimated daily intake helps guide NRT
              treatment selection.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-[#334155]">
              {hasVapeInput && (
                <div className="space-y-1">
                  <p className="font-semibold text-[#0F172A]">Vape / E-Cigarette</p>
                  {assessment.vape.puffsPerDay.trim() && (
                    <p>
                      <span className="text-[#64748B]">Puffs / Day:</span>{' '}
                      <span className="font-mono tabular-nums">
                        {assessment.vape.puffsPerDay}
                      </span>
                      {estimatedNicotineMg !== null && (
                        <strong className="text-[#0B5E9E] ml-1.5 font-mono tabular-nums">
                          (≈ {estimatedNicotineMg} mg nicotine/day)
                        </strong>
                      )}
                    </p>
                  )}
                  {assessment.vape.nicotineStrengthMg.trim() && (
                    <p>
                      <span className="text-[#64748B]">Nicotine Strength:</span>{' '}
                      {assessment.vape.nicotineStrengthMg}
                    </p>
                  )}
                  {assessment.vape.timeToFirstPuff.trim() && (
                    <p>
                      <span className="text-[#64748B]">Time to First Puff:</span>{' '}
                      {assessment.vape.timeToFirstPuff}
                    </p>
                  )}
                  {assessment.vape.podsOrMlPerWeek.trim() && (
                    <p>
                      <span className="text-[#64748B]">Pods / mL per Week:</span>{' '}
                      {assessment.vape.podsOrMlPerWeek}
                    </p>
                  )}
                </div>
              )}
              {hasHtpInput && (
                <div className="space-y-1">
                  <p className="font-semibold text-[#0F172A]">Heated Tobacco Product (HTP)</p>
                  {assessment.htp.deviceBrandModel.trim() && (
                    <p>
                      <span className="text-[#64748B]">Device / Brand:</span>{' '}
                      {assessment.htp.deviceBrandModel}
                    </p>
                  )}
                  {assessment.htp.sticksPerDay.trim() && (
                    <p>
                      <span className="text-[#64748B]">Sticks / Day:</span>{' '}
                      {assessment.htp.sticksPerDay}
                    </p>
                  )}
                  {assessment.htp.timeToFirstStick.trim() && (
                    <p>
                      <span className="text-[#64748B]">Time to First Stick:</span>{' '}
                      {assessment.htp.timeToFirstStick}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5Rs & MI Remarks (shown automatically when used) */}
        {hasFiveRsOrMi && (
          <div className="bg-[#FEF8EC] border border-[#F5D597] rounded-lg p-4 space-y-2 text-xs">
            <h3 className="font-semibold text-[#6E3406] text-sm">
              Motivational Interviewing &amp; 5Rs Remarks (from Module 06)
            </h3>
            {assessment.miNotes.trim() && (
              <p className="text-[#334155]">
                <strong className="text-[#0F172A]">MI Notes:</strong> {assessment.miNotes.trim()}
              </p>
            )}
            {populatedFiveRs.map((r) => (
              <p key={r.title} className="text-[#334155]">
                <strong className="text-[#0F172A]">{r.title}:</strong> {r.note}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Applicability Notice for STAR Approach */}
      <Callout
        tone={isStarApplicable ? 'ok' : 'warn'}
        title="STAR Approach Applicability — Preparation & Action Stages Only"
      >
        {isStarApplicable
          ? `Current stage is ${STAGE_DISPLAY[assessment.readinessToQuit]}. The STAR approach (S, T, A, R) below is appropriate for guiding this patient's quit attempt.`
          : `The STAR approach (S, T, A, R) is only applicable to patients in the Preparation or Action stage. Because this patient is currently in ${STAGE_DISPLAY[assessment.readinessToQuit]}, prioritise Motivational Interviewing & 5Rs (Module 06) and leave STAR dates/steps optional until they are ready to quit.`}
      </Callout>

      {/* S — Set a Quit Date */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div className="flex items-baseline gap-2.5 pb-3 border-b border-[#E2E8F0]">
          <span className="font-mono font-bold text-xl text-[#0B5E9E]">S</span>
          <h2 className="text-lg font-semibold text-[#0F172A]">Set a Quit Date</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FieldLabel htmlFor="qpTargetDate" label="Target Quit Date" />
            <input
              id="qpTargetDate"
              type="date"
              value={effectiveTargetDate}
              onChange={(e) => setQuitPlan((p) => ({ ...p, targetQuitDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel
              htmlFor="qpActualDate"
              label="Actual Quit Date (Optional)"
              hint="Only applicable once patient begins complete abstinence"
            />
            <input
              id="qpActualDate"
              type="date"
              value={effectiveActualDate}
              onChange={(e) => setQuitPlan((p) => ({ ...p, actualQuitDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
        </div>
      </section>

      {/* T — Tell Family, Friends & Co-workers */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div className="flex items-baseline gap-2.5 pb-3 border-b border-[#E2E8F0]">
          <span className="font-mono font-bold text-xl text-[#0B5E9E]">T</span>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Tell Family, Friends &amp; Co-workers
          </h2>
        </div>
        <FieldLabel
          htmlFor="qpSupport"
          label="Support Network &amp; How They Can Help"
          hint="Encourage patients to tell close contacts about quitting and ask for encouragement and smoke-free spaces."
        />
        <textarea
          id="qpSupport"
          rows={3}
          value={quitPlan.supportNetwork}
          onChange={(e) => setQuitPlan((p) => ({ ...p, supportNetwork: e.target.value }))}
          placeholder="e.g. Spouse (will join evening walks & keep home smoke-free); 1 trusted colleague (agreed not to offer cigarettes during breaks)…"
          className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
        />
      </section>

      {/* A — Anticipate Challenges */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6">
        <div className="flex items-baseline gap-2.5 pb-3 border-b border-[#E2E8F0]">
          <span className="font-mono font-bold text-xl text-[#0B5E9E]">A</span>
          <h2 className="text-lg font-semibold text-[#0F172A]">Anticipate Challenges</h2>
        </div>

        {/* Auto-synced pills for Module 09 & 10 selections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 text-xs">
          <div>
            <p className="font-semibold text-[#334155] mb-1">
              Active Withdrawal Symptoms (Module 09)
            </p>
            <p className="text-[#475569]">
              {assessment.activeWithdrawalSymptoms.length > 0
                ? assessment.activeWithdrawalSymptoms.join(', ')
                : 'None ticked yet.'}
            </p>
          </div>
          <div>
            <p className="font-semibold text-[#334155] mb-1">
              Active NRT Side Effects (Module 09)
            </p>
            <p className="text-[#475569]">
              {assessment.activeNrtSideEffects.length > 0
                ? assessment.activeNrtSideEffects.join(', ')
                : 'None ticked yet.'}
            </p>
          </div>
          <div>
            <p className="font-semibold text-[#334155] mb-1">
              Active Challenges &amp; Relapses (Module 10)
            </p>
            <p className="text-[#475569]">
              {assessment.activeChallenges.length > 0
                ? assessment.activeChallenges.join(', ')
                : 'None ticked yet.'}
            </p>
          </div>
        </div>

        {/* Triggers */}
        <div className="space-y-3">
          <FieldLabel label="Main Smoking Triggers" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {SMOKING_HISTORY_TRIGGERS.map((t) => {
              const checked = mergedTriggers.includes(t);
              return (
                <label
                  key={t}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer ${
                    checked
                      ? 'bg-[#EFF6FC] border-[#0B5E9E] text-[#0B5E9E] font-medium'
                      : 'bg-white border-[#CBD5E1] text-[#334155]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInPlan('mainTriggers', t)}
                    className="accent-[#0B5E9E]"
                  />
                  {t}
                </label>
              );
            })}
          </div>
          <input
            type="text"
            value={quitPlan.customTrigger}
            onChange={(e) => setQuitPlan((p) => ({ ...p, customTrigger: e.target.value }))}
            placeholder="Custom trigger (e.g., driving home in traffic)…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>

        {/* Coping Strategies */}
        <div className="space-y-3">
          <FieldLabel label="Agreed Craving Coping Strategies (5Ds / DEAD / 12Ms)" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {CRAVING_STRATEGY_OPTIONS.map((s) => {
              const checked = quitPlan.cravingStrategies.includes(s);
              return (
                <label
                  key={s}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer ${
                    checked
                      ? 'bg-[#ECF7F2] border-[#0F7652] text-[#0B4A35] font-medium'
                      : 'bg-white border-[#CBD5E1] text-[#334155]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInPlan('cravingStrategies', s)}
                    className="accent-[#0F7652]"
                  />
                  {s}
                </label>
              );
            })}
          </div>
          <input
            type="text"
            value={quitPlan.customStrategy}
            onChange={(e) => setQuitPlan((p) => ({ ...p, customStrategy: e.target.value }))}
            placeholder="Custom distraction / reward plan…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>

        {/* Auto-synced Remarks */}
        <div>
          <FieldLabel
            htmlFor="qpChallenges"
            label="Anticipated Challenges &amp; Remarks (Synced from Modules 08 &amp; 10)"
          />
          <textarea
            id="qpChallenges"
            rows={3}
            value={displayChallengesNote}
            onChange={(e) => setQuitPlan((p) => ({ ...p, anticipatedChallenges: e.target.value }))}
            placeholder="High-risk situations, mood/irritability, weight-gain concerns, lapses discussed…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>
      </section>

      {/* R — Remove Tobacco Products */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div className="flex items-baseline gap-2.5 pb-3 border-b border-[#E2E8F0]">
          <span className="font-mono font-bold text-xl text-[#0F7652]">R</span>
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A]">Remove Tobacco Products</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Clear cigarettes, vapes, heated tobacco sticks, lighters, and ashtrays from home,
              car, and workplace before the Quit Date.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {STAR_REMOVE_CHECKLIST.map((item) => {
            const checked = quitPlan.removedTobaccoItems.includes(item);
            return (
              <label
                key={item}
                className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer ${
                  checked
                    ? 'bg-[#ECF7F2] border-[#0F7652] text-[#0B4A35] font-medium'
                    : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleInPlan('removedTobaccoItems', item)}
                  className="accent-[#0F7652] mt-0.5 shrink-0"
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>

        <input
          type="text"
          value={quitPlan.removeCustomNote}
          onChange={(e) => setQuitPlan((p) => ({ ...p, removeCustomNote: e.target.value }))}
          placeholder="Additional note (e.g., ask family member to help clear spare packs the night before)…"
          className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
        />
      </section>

      {/* NRT Pharmacotherapy & Follow-Up */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-[#0F172A] pb-3 border-b border-[#E2E8F0]">
          Treatment Choice, NRT Plan &amp; Follow-Up
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <FieldLabel
              htmlFor="qpPharm"
              label="Selected Treatment Choice (Optional)"
              hint="Auto-synced from Module 07 when selected."
            />
            <select
              id="qpPharm"
              value={effectiveTreatmentChoice}
              onChange={(e) => {
                const value = e.target.value;
                setQuitPlan((p) => ({ ...p, pharmacotherapyPlan: value }));
                setAssessment((p) => ({ ...p, selectedTreatmentChoice: value }));
              }}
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
              htmlFor="qpTreatmentWeek"
              label="Current Week of Treatment (Optional)"
              hint="Auto-synced with Module 07."
            />
            <select
              id="qpTreatmentWeek"
              value={effectiveTreatmentWeek}
              onChange={(e) => {
                const week = e.target.value;
                setQuitPlan((p) => ({ ...p, currentTreatmentWeek: week }));
                setAssessment((p) => ({ ...p, currentTreatmentWeek: week }));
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
              htmlFor="qpTaperTrack"
              label="Nicotine Patch (16h) Tapering Track"
            />
            <select
              id="qpTaperTrack"
              value={quitPlan.taperingTrack}
              onChange={(e) =>
                setQuitPlan((p) => ({
                  ...p,
                  taperingTrack: e.target.value as QuitPlanState['taperingTrack'],
                }))
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="heavy">Heavy Smokers (≥15 cig/day: 25 → 15 → 10 mg)</option>
              <option value="light">Light Smokers (&lt;15 cig/day: 15 → 10 mg)</option>
              <option value="custom">Custom / Oral NRT Only</option>
            </select>
          </div>
        </div>

        {selectedTrack && (
          <div className="bg-[#EFF6FC] border border-[#C5DEF2] rounded-lg p-4">
            <p className="text-xs font-semibold text-[#0B5E9E] mb-2">
              {selectedTrack.label} — 12-Week Step-Down Schedule
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selectedTrack.steps.map((s) => (
                <div key={s.step} className="bg-white border border-[#C5DEF2] rounded-lg p-3">
                  <p className="text-xs font-bold text-[#0F172A]">
                    {s.step} · <span className="font-mono tabular-nums">{s.weeks}</span>
                  </p>
                  <p className="text-sm font-mono tabular-nums font-bold text-[#0B5E9E] mt-1">
                    {s.strength}
                  </p>
                  <p className="text-[11px] text-[#475569] mt-1">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <FieldLabel htmlFor="qpNrtDetails" label="Specific NRT Dosing &amp; Technique Notes" />
          <textarea
            id="qpNrtDetails"
            rows={3}
            value={effectiveNrtDetails}
            onChange={(e) => {
              const value = e.target.value;
              setQuitPlan((p) => ({ ...p, nrtRegimenDetails: value }));
              setAssessment((p) => ({ ...p, selectedTreatmentNote: value }));
            }}
            placeholder="e.g. Apply fresh 16h patch on waking, rotate site daily, remove before bed. Use 4 mg nicotine gum PRN (chew & park, avoid acidic drinks 15 min before/during, max 24 pcs/day)…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>

        <div>
          <FieldLabel htmlFor="qpRecs" label="Pharmacist Recommendations &amp; Safety Advice" />
          <textarea
            id="qpRecs"
            rows={3}
            value={quitPlan.pharmacistRecommendations}
            onChange={(e) =>
              setQuitPlan((p) => ({ ...p, pharmacistRecommendations: e.target.value }))
            }
            placeholder="Key reminders (full 12-week step-down, safe patch disposal, lapse management, warning signs to contact clinic)…"
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FieldLabel htmlFor="qpFollowUpDate" label="Agreed Next Follow-Up Date" />
            <input
              id="qpFollowUpDate"
              type="date"
              value={quitPlan.agreedFollowUpDate}
              onChange={(e) => setQuitPlan((p) => ({ ...p, agreedFollowUpDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            />
          </div>
          <div>
            <FieldLabel htmlFor="qpFollowUpChannel" label="Follow-Up Channel" />
            <select
              id="qpFollowUpChannel"
              value={quitPlan.followUpChannel}
              onChange={(e) =>
                setQuitPlan((p) => ({
                  ...p,
                  followUpChannel: e.target.value as QuitPlanState['followUpChannel'],
                }))
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
            >
              <option value="Phone Call">Phone Call</option>
              <option value="Video Call">Video Call</option>
              <option value="Face-to-Face Clinic">Face-to-Face Clinic</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        <Callout tone="info" title="Follow-Up Scheduling Guide">
          <ul className="space-y-1 list-disc list-inside text-xs leading-relaxed">
            <li>
              <strong>First-time NRT user:</strong> Schedule follow-up <strong>after 3 days</strong>{' '}
              of starting NRT.
            </li>
            <li>
              <strong>Routine follow-up:</strong> Schedule every <strong>2 weeks</strong>.
            </li>
            <li>
              <strong>Once patient starts abstinence:</strong> Can change to{' '}
              <strong>once a month</strong> follow-up.
            </li>
          </ul>
        </Callout>
      </section>

      {/* Export / Print Preview */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Quit Plan</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Copy to paste into secure messaging / clinic EMR, or print directly for the patient.
            </p>
          </div>
          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0B5E9E] text-white hover:bg-[#08497C] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Quit Plan
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print
            </button>
          </div>
        </div>

        <pre className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 text-xs leading-relaxed text-[#0F172A] whitespace-pre-wrap font-mono overflow-x-auto">
          {buildSummaryText()}
        </pre>

        <Callout tone="ok" title="Patch Safety &amp; Follow-Up Reminder">
          Remind patients to remove the 16-hour patch before sleep, rotate sites daily, fold the
          sticky side inward inside its pouch away from children/pets, and return for Day 3 and
          Week 2 follow-up.
        </Callout>
      </section>
    </div>
  );
}
