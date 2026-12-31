import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  MedicalFlags,
  ModuleId,
  PatientAssessmentState,
  QuitPlanState,
  TopViewId,
} from '../types/clinical';

const STORAGE_KEY = 'smokefree_fbm_guide_v4';

export const EMPTY_MEDICAL_FLAGS: MedicalFlags = {
  pregnant: false,
  breastfeeding: false,
  ageUnder18: false,
  recentMIOrUnstableCV: false,
  severeRenalHepatic: false,
  activePsychiatricOrSuicidality: false,
  seizureHistory: false,
  substanceUseDisorder: false,
  evaliRespiratoryRedFlag: false,
  severeAllergyOrSkinCondition: false,
  pepticUlcerOrOralLesion: false,
};

export const EMPTY_ASSESSMENT: PatientAssessmentState = {
  // Module 03 Sec 1: Demographics (IC, Code, RN removed; free-text occupation)
  consultationType: 'first',
  patientRef: '',
  age: '',
  sex: '',
  maritalStatus: '',
  race: '',
  occupation: '',
  readinessToQuit: 'preparation',
  reasonToQuit: '',
  reasonToQuitCategories: [],
  targetQuitDate: '',
  actualQuitDate: '',

  // Module 03 Sec 2: Medical Conditions & Medication Screening
  existingConditions: '',
  prescribedMeds: '',
  otcSupplements: '',
  allergies: '',
  priorAdverseReactions: '',
  medicalFlags: { ...EMPTY_MEDICAL_FLAGS },

  // Module 04: Smoking history & readiness screening
  productType: 'cigarettes',
  durationOfUse: '',
  reasonForSmoking: [],
  reasonForSmokingOther: '',
  dailyConsumption: '',
  cigaretteBrand: '',
  avgCostPerDayRm: '',
  smokingTriggers: [],
  smokingTriggerOther: '',
  previousQuitAttempts: '',
  lastAttemptDate: '',
  longestQuitDuration: '',
  previousTreatments: '',
  isRelapse: '',
  relapseReasons: [],
  relapseReasonOther: '',
  readinessScreening: {
    q1_intent6Months: '',
    q2_planNextMonth: '',
    q3_triedPast12Months: '',
  },

  // Module 05: Fagerström score
  ftcd: {
    q1_timeToFirst: null,
    q2_difficultNoSmoke: null,
    q3_hateToGiveUp: null,
    q4_cigarettesPerDay: null,
    q5_smokeMoreMorning: null,
    q6_smokeWhenIll: null,
  },
  vape: {
    deviceType: '',
    nicotineType: 'unknown',
    nicotineStrengthMg: '',
    puffsPerDay: '',
    usageFrequency: '',
    timeToFirstPuff: '',
    podsOrMlPerWeek: '',
    evaliSymptoms: false,
  },
  htp: {
    deviceBrandModel: '',
    sticksPerDay: '',
    timeToFirstStick: '',
    concurrentCigarettes: false,
  },

  // Module 06: MI & 5Rs Notes
  miNotes: '',
  fiveRsNotes: {
    relevance: '',
    risks: '',
    rewards: '',
    roadblocks: '',
    repetition: '',
  },

  // Module 07: Optional NRT treatment choice
  selectedTreatmentChoice: '',
  selectedTreatmentNote: '',
  currentTreatmentWeek: '',

  // Module 08 & 10 remarks
  strategyRemarks: '',
  challengesRemarks: '',

  // Module 09 & 10 tickable lists
  activeWithdrawalSymptoms: [],
  activeNrtSideEffects: [],
  activeChallenges: [],
};

export const EMPTY_QUIT_PLAN: QuitPlanState = {
  targetQuitDate: '',
  actualQuitDate: '',
  supportNetwork: '',
  mainTriggers: [],
  customTrigger: '',
  cravingStrategies: [],
  customStrategy: '',
  anticipatedChallenges: '',
  removedTobaccoItems: [],
  removeCustomNote: '',
  pharmacotherapyPlan: '',
  currentTreatmentWeek: '',
  nrtRegimenDetails: '',
  taperingTrack: 'heavy',
  pharmacistRecommendations: '',
  agreedFollowUpDate: '',
  followUpChannel: 'Phone Call',
};

export const SAMPLE_QUIT_PLAN: QuitPlanState = {
  targetQuitDate: '2026-05-11',
  actualQuitDate: '',
  supportNetwork:
    'Spouse (will help remove lighters/ashtrays at home and join evening brisk walks); 1 supportive office colleague who agreed not to offer cigarettes.',
  mainTriggers: ['After meal', 'Stress', 'Friends / Colleagues', 'When feeling bored / sleepy'],
  customTrigger: 'Morning coffee break before starting work shift',
  cravingStrategies: [
    '5Ds — Delay reaching for cigarettes until urges pass',
    '5Ds — Drink plain water slowly',
    '5Ds — Take 10 slow deep breaths',
    'DEAD — Escape smoking zones & discard lighters/ashtrays',
    'Short-acting NRT gum PRN for breakthrough urges',
  ],
  customStrategy: 'Take a 5-minute walk and eat fresh fruit right after lunch instead of sitting in the smoking area',
  anticipatedChallenges:
    'Colleagues smoking at the mamak after Friday lunch; afternoon irritability and mild fatigue during Week 1 (plan regular light meals, herbal tea, and relaxation breaks).',
  removedTobaccoItems: [
    'Throw away all remaining cigarettes, packs, and tobacco pouches',
    'Remove all lighters, matches, and ashtrays from home',
    'Clear smoking items from car, bag, and workplace desk',
  ],
  removeCustomNote: 'Ask spouse to help double-check balcony and car glovebox the night before Quit Date.',
  pharmacotherapyPlan: 'Combination NRT (16h Patch + Short-Acting Gum / Lozenge / Spray PRN)',
  currentTreatmentWeek: 'Week 1',
  taperingTrack: 'heavy',
  nrtRegimenDetails:
    'Nicotine Patch (16h) Heavy Smoker 12-week step-down: Weeks 1–8 → 25 mg/16h; Weeks 9–10 → 15 mg/16h; Weeks 11–12 → 10 mg/16h (apply morning to clean, dry, hairless skin; rotate site daily; remove before bed). Pair with Nicotine Gum 4 mg PRN using slow “chew and park” technique (max 24 pieces/day; avoid food/acidic drinks 15 min before & during use).',
  pharmacistRecommendations:
    'Complete the full 12-week NRT step-down course; remove patch before sleep to avoid vivid dreams; fold used patch adhesive-side inward inside its pouch and discard away from children/pets; continue NRT if a single lapse occurs to prevent full relapse. Contact clinic earlier if palpitations, dizziness, nausea, or low mood develop.',
  agreedFollowUpDate: '2026-05-14',
  followUpChannel: 'Phone Call',
};

interface PersistedState {
  assessment: PatientAssessmentState;
  quitPlan: QuitPlanState;
  pharmacistNotes: string;
}

const DEFAULT_PERSISTED: PersistedState = {
  assessment: EMPTY_ASSESSMENT,
  quitPlan: EMPTY_QUIT_PLAN,
  pharmacistNotes: '',
};

interface ConsultationContextValue {
  activeView: TopViewId;
  setActiveView: (view: TopViewId) => void;
  activeModule: ModuleId;
  setActiveModule: (id: ModuleId) => void;
  navigateToModule: (id: ModuleId) => void;
  assessment: PatientAssessmentState;
  setAssessment: React.Dispatch<React.SetStateAction<PatientAssessmentState>>;
  ftcdAnsweredCount: number;
  ftcdTotalScore: number;
  hasUrgentFlag: boolean;
  hasDoctorReferralFlag: boolean;
  quitPlan: QuitPlanState;
  setQuitPlan: React.Dispatch<React.SetStateAction<QuitPlanState>>;
  loadSampleQuitPlan: () => void;
  pharmacistNotes: string;
  setPharmacistNotes: (text: string) => void;
  resetConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      assessment: {
        ...EMPTY_ASSESSMENT,
        ...(parsed.assessment || {}),
        readinessScreening: {
          ...EMPTY_ASSESSMENT.readinessScreening,
          ...(parsed.assessment?.readinessScreening || {}),
        },
        ftcd: { ...EMPTY_ASSESSMENT.ftcd, ...(parsed.assessment?.ftcd || {}) },
        vape: { ...EMPTY_ASSESSMENT.vape, ...(parsed.assessment?.vape || {}) },
        htp: { ...EMPTY_ASSESSMENT.htp, ...(parsed.assessment?.htp || {}) },
        medicalFlags: {
          ...EMPTY_MEDICAL_FLAGS,
          ...(parsed.assessment?.medicalFlags || {}),
        },
        fiveRsNotes: {
          ...EMPTY_ASSESSMENT.fiveRsNotes,
          ...(parsed.assessment?.fiveRsNotes || {}),
        },
        reasonToQuitCategories: Array.isArray(parsed.assessment?.reasonToQuitCategories)
          ? parsed.assessment.reasonToQuitCategories
          : [],
        reasonForSmoking: Array.isArray(parsed.assessment?.reasonForSmoking)
          ? parsed.assessment.reasonForSmoking
          : [],
        smokingTriggers: Array.isArray(parsed.assessment?.smokingTriggers)
          ? parsed.assessment.smokingTriggers
          : [],
        relapseReasons: Array.isArray(parsed.assessment?.relapseReasons)
          ? parsed.assessment.relapseReasons
          : [],
        activeWithdrawalSymptoms: Array.isArray(parsed.assessment?.activeWithdrawalSymptoms)
          ? parsed.assessment.activeWithdrawalSymptoms
          : [],
        activeNrtSideEffects: Array.isArray(parsed.assessment?.activeNrtSideEffects)
          ? parsed.assessment.activeNrtSideEffects
          : [],
        activeChallenges: Array.isArray(parsed.assessment?.activeChallenges)
          ? parsed.assessment.activeChallenges
          : [],
      },
      quitPlan: {
        ...EMPTY_QUIT_PLAN,
        ...(parsed.quitPlan || {}),
        mainTriggers: Array.isArray(parsed.quitPlan?.mainTriggers)
          ? parsed.quitPlan.mainTriggers
          : [],
        cravingStrategies: Array.isArray(parsed.quitPlan?.cravingStrategies)
          ? parsed.quitPlan.cravingStrategies
          : [],
        removedTobaccoItems: Array.isArray(parsed.quitPlan?.removedTobaccoItems)
          ? parsed.quitPlan.removedTobaccoItems
          : [],
      },
      pharmacistNotes: parsed.pharmacistNotes || '',
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [activeView, setActiveView] = useState<TopViewId>('modules');
  const [activeModule, setActiveModule] = useState<ModuleId>('m1');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [state]);

  const navigateToModule = (id: ModuleId) => {
    setActiveModule(id);
    setActiveView('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ftcdValues = Object.values(state.assessment.ftcd);
  const ftcdAnsweredCount = ftcdValues.filter((v) => v !== null).length;
  const ftcdTotalScore = ftcdValues.reduce<number>((sum, v) => sum + (v ?? 0), 0);

  const flags = state.assessment.medicalFlags;
  const hasUrgentFlag =
    flags.evaliRespiratoryRedFlag ||
    state.assessment.vape.evaliSymptoms ||
    flags.activePsychiatricOrSuicidality;

  const hasDoctorReferralFlag =
    flags.pregnant ||
    flags.breastfeeding ||
    flags.ageUnder18 ||
    flags.recentMIOrUnstableCV ||
    flags.severeRenalHepatic ||
    flags.seizureHistory ||
    flags.substanceUseDisorder ||
    flags.pepticUlcerOrOralLesion ||
    flags.severeAllergyOrSkinCondition;

  const value = useMemo<ConsultationContextValue>(
    () => ({
      activeView,
      setActiveView,
      activeModule,
      setActiveModule,
      navigateToModule,
      assessment: state.assessment,
      setAssessment: (updater) =>
        setState((s) => ({
          ...s,
          assessment: typeof updater === 'function' ? updater(s.assessment) : updater,
        })),
      ftcdAnsweredCount,
      ftcdTotalScore,
      hasUrgentFlag,
      hasDoctorReferralFlag,
      quitPlan: state.quitPlan,
      setQuitPlan: (updater) =>
        setState((s) => ({
          ...s,
          quitPlan: typeof updater === 'function' ? updater(s.quitPlan) : updater,
        })),
      loadSampleQuitPlan: () => setState((s) => ({ ...s, quitPlan: SAMPLE_QUIT_PLAN })),
      pharmacistNotes: state.pharmacistNotes,
      setPharmacistNotes: (pharmacistNotes) => setState((s) => ({ ...s, pharmacistNotes })),
      resetConsultation: () => setState(DEFAULT_PERSISTED),
    }),
    [state, activeView, activeModule, ftcdAnsweredCount, ftcdTotalScore, hasUrgentFlag, hasDoctorReferralFlag]
  );

  return <ConsultationContext.Provider value={value}>{children}</ConsultationContext.Provider>;
}

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) throw new Error('useConsultation must be used inside ConsultationProvider');
  return ctx;
}
