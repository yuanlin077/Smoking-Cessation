export type LanguageMode = 'en' | 'bm' | 'both';

export type ModuleId =
  | 'm1'
  | 'm2'
  | 'm3'
  | 'm4'
  | 'm5'
  | 'm6'
  | 'm7'
  | 'm8'
  | 'm9'
  | 'm10'
  | 'm11'
  | 'm12';

export type TopViewId = 'modules' | 'pathways' | 'verification';

export type EvidenceTier =
  | 'FBM 2019'
  | 'CPG 2025'
  | 'NDMaPS 2026'
  | 'WHO 2024'
  | 'NPRA / Poisons Act'
  | 'Nicorette Malaysia'
  | 'Clinical Best Practice';

export interface Citation {
  source: EvidenceTier;
  detail: string;
  pageRef?: string;
  needsVerification?: boolean;
}

export type ProductType =
  | 'cigarettes'
  | 'vape'
  | 'htp'
  | 'dual'
  | 'other';

export type ReadinessStage = 'pre-contemplation' | 'contemplation' | 'preparation' | 'action';

export type ConsultationType = 'first' | 'follow-up';

export interface FTCDResponses {
  q1_timeToFirst: number | null; // 0-3
  q2_difficultNoSmoke: number | null; // 0-1
  q3_hateToGiveUp: number | null; // 0-1
  q4_cigarettesPerDay: number | null; // 0-3
  q5_smokeMoreMorning: number | null; // 0-1
  q6_smokeWhenIll: number | null; // 0-1
}

export interface VapeAssessment {
  deviceType: string;
  nicotineType: 'salt' | 'freebase' | 'unknown';
  nicotineStrengthMg: string;
  puffsPerDay: string;
  usageFrequency: string;
  timeToFirstPuff: string;
  podsOrMlPerWeek: string;
  evaliSymptoms: boolean;
}

export interface HTPAssessment {
  deviceBrandModel: string;
  sticksPerDay: string;
  timeToFirstStick: string;
  concurrentCigarettes: boolean;
}

export interface ReadinessScreening {
  q1_intent6Months: 'yes' | 'no' | '';
  q2_planNextMonth: 'yes' | 'no' | '';
  q3_triedPast12Months: 'yes' | 'no' | '';
}

export interface MedicalFlags {
  pregnant: boolean;
  breastfeeding: boolean;
  ageUnder18: boolean;
  recentMIOrUnstableCV: boolean;
  severeRenalHepatic: boolean;
  activePsychiatricOrSuicidality: boolean;
  seizureHistory: boolean;
  substanceUseDisorder: boolean;
  evaliRespiratoryRedFlag: boolean;
  severeAllergyOrSkinCondition: boolean;
  pepticUlcerOrOralLesion: boolean;
}

export interface PatientAssessmentState {
  // Module 03 Sec 1: Patient Demographic Data (IC, Code, RN removed; free-text occupation)
  consultationType: ConsultationType;
  patientRef: string;
  age: string;
  sex: 'Male' | 'Female' | 'Prefer not to state' | '';
  maritalStatus: 'Single' | 'Married' | 'Divorced' | 'Widow(er)' | '';
  race: 'Malay' | 'Chinese' | 'Indian' | 'Others' | '';
  occupation: string;
  readinessToQuit: ReadinessStage;
  reasonToQuit: string;
  reasonToQuitCategories: string[];
  targetQuitDate: string; // Required when setting quit plan
  actualQuitDate: string; // Optional — only applicable once patient begins complete abstinence

  // Module 03 Sec 2: Medical Conditions & Medication Screening
  existingConditions: string;
  prescribedMeds: string;
  otcSupplements: string;
  allergies: string;
  priorAdverseReactions: string;
  medicalFlags: MedicalFlags;

  // Module 04: Smoking history & readiness screening (PDF p.23)
  productType: ProductType;
  durationOfUse: string;
  reasonForSmoking: string[];
  reasonForSmokingOther: string;
  dailyConsumption: string;
  cigaretteBrand: string;
  avgCostPerDayRm: string;
  smokingTriggers: string[];
  smokingTriggerOther: string;
  previousQuitAttempts: string;
  lastAttemptDate: string;
  longestQuitDuration: string;
  previousTreatments: string;
  isRelapse: 'yes' | 'no' | '';
  relapseReasons: string[];
  relapseReasonOther: string;
  readinessScreening: ReadinessScreening;

  // Module 05: Fagerström score (PDF p.24)
  ftcd: FTCDResponses;
  vape: VapeAssessment;
  htp: HTPAssessment;

  // Module 06: Motivational Interviewing & 5Rs Notes
  miNotes: string;
  fiveRsNotes: Record<'relevance' | 'risks' | 'rewards' | 'roadblocks' | 'repetition', string>;

  // Module 07: Optional NRT treatment choice (reflects in Quit Plan)
  selectedTreatmentChoice: string;
  selectedTreatmentNote: string;
  currentTreatmentWeek: string;

  // Module 08 & 10 remarks
  strategyRemarks: string;
  challengesRemarks: string;

  // Module 09: Active withdrawal symptoms & NRT side effects
  activeWithdrawalSymptoms: string[];
  activeNrtSideEffects: string[];

  // Module 10: Active challenges & relapses (PDF p.39–40)
  activeChallenges: string[];
}

export interface QuitPlanState {
  // S — Set a Quit Date
  targetQuitDate: string;
  actualQuitDate: string;
  // T — Tell family, friends & co-workers
  supportNetwork: string;
  // A — Anticipate challenges
  mainTriggers: string[];
  customTrigger: string;
  cravingStrategies: string[];
  customStrategy: string;
  anticipatedChallenges: string;
  // R — Remove tobacco products
  removedTobaccoItems: string[];
  removeCustomNote: string;
  // NRT Pharmacotherapy & Follow-Up
  pharmacotherapyPlan: string;
  currentTreatmentWeek: string;
  nrtRegimenDetails: string;
  taperingTrack: 'heavy' | 'light' | 'custom';
  pharmacistRecommendations: string;
  agreedFollowUpDate: string;
  followUpChannel: 'Phone Call' | 'Video Call' | 'Face-to-Face Clinic' | 'Hybrid';
}

export interface PharmacotherapyMonograph {
  id: string;
  name: string;
  genericClass: string;
  category: 'nrt' | 'combination';
  scopeBadge: string;
  malaysiaAvailability: string;
  mechanismOfAction: string;
  indications: string;
  doseAndAdministration: string[];
  treatmentDuration: string;
  correctTechnique: string[];
  commonMistakes: string[];
  persistentCravingAdvice: string;
  commonSideEffects: string[];
  precautionsContraindications: string[];
  drugInteractions: string[];
  specialPopulations: { label: string; guidance: string }[];
  monitoringParameters: string[];
  patientCounsellingPoints: string[];
  whenToRefer: string[];
  citation: Citation;
}

export interface FlowchartNode {
  id: string;
  stage: string;
  level: 'info' | 'ok' | 'warn' | 'danger';
  question: string;
  detail: string;
  options: {
    label: string;
    nextId: string;
    hint?: string;
  }[];
  outcome?: {
    actionTitle: string;
    pathway: string;
    steps: string[];
    timeframe: string;
    citation: Citation;
  };
}

export interface AuditItem {
  id: string;
  module: string;
  topic: string;
  status: 'aligned' | 'verify-page' | 'verify-protocol';
  currentModuleStatement: string;
  sourceReference: string;
  actionRequired: string;
}
