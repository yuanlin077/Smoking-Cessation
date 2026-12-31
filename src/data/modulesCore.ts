import { ModuleId } from '../types/clinical';

export interface ModuleNavItem {
  id: ModuleId;
  num: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  authority: string;
}

export const MODULE_LIST: ModuleNavItem[] = [
  {
    id: 'm1',
    num: '01',
    title: 'Smoking Cessation',
    shortTitle: 'Smoking Cessation',
    subtitle: '',
    authority: 'WHO 2024 · CPG 2025',
  },
  {
    id: 'm2',
    num: '02',
    title: 'Red Flags & Doctor Referral Criteria',
    shortTitle: 'Red Flags & Referral',
    subtitle: 'Immediate emergency escalation, doctor co-management triggers, and interactive triage flowchart',
    authority: 'FBM 2019 · Clinical Best Practice',
  },
  {
    id: 'm3',
    num: '03',
    title: 'Patient Demographics & Medical Screening',
    shortTitle: 'Demographics & Screening',
    subtitle: '',
    authority: 'FBM 2019 (p.22)',
  },
  {
    id: 'm4',
    num: '04',
    title: 'Smoking History & Readiness Screening',
    shortTitle: 'Smoking History',
    subtitle: 'Duration, brand, cost savings, triggers, quit attempts, 3-item readiness check & Transtheoretical Model',
    authority: 'FBM 2019 (p.23, p.41)',
  },
  {
    id: 'm5',
    num: '05',
    title: 'Fagerström Nicotine Dependence Test',
    shortTitle: 'Fagerström Test',
    subtitle: '6-item nicotine addiction level scoring for cigarette users',
    authority: 'FBM 2019 (p.24)',
  },
  {
    id: 'm6',
    num: '06',
    title: 'Motivational Interviewing & 5Rs Approach',
    shortTitle: 'MI & 5Rs Approach',
    subtitle: 'Evidence-based engagement for Pre-contemplation & Contemplation patients',
    authority: 'WHO 2024 · Clinical Best Practice',
  },
  {
    id: 'm7',
    num: '07',
    title: 'Pharmacotherapy Counselling (NRT)',
    shortTitle: 'Pharmacotherapy',
    subtitle: 'Optional treatment selection, Nicotine Patch (12-week tapering guide), Nicotine Gum, Lozenge & Mouth Spray',
    authority: 'FBM 2019 (p.34–35)',
  },
  {
    id: 'm8',
    num: '08',
    title: 'Additional Counselling: 5Ds, DEAD & 12Ms Strategies',
    shortTitle: '5Ds, DEAD & 12Ms',
    subtitle: 'Practical craving-coping frameworks and session remarks',
    authority: 'FBM 2019 (p.37) · KKM 12Ms',
  },
  {
    id: 'm9',
    num: '09',
    title: 'Withdrawal Symptoms & Side Effects',
    shortTitle: 'Withdrawal & Side Effects',
    subtitle: 'Tickable withdrawal symptoms, NRT side effects & management strategies',
    authority: 'FBM 2019 (p.26, p.34–35, p.38)',
  },
  {
    id: 'm10',
    num: '10',
    title: 'Challenges & Relapses',
    shortTitle: 'Challenges & Relapses',
    subtitle: 'Tickable challenges with pharmacist responses auto-synced to the Quit Plan',
    authority: 'FBM 2019 (p.39–40)',
  },
  {
    id: 'm11',
    num: '11',
    title: 'Drug Interactions with Smoking (PAHs)',
    shortTitle: 'Drug Interactions',
    subtitle: 'Pharmacokinetic & pharmacodynamic tobacco interactions reference',
    authority: 'FBM 2019 (p.43–44)',
  },
  {
    id: 'm12',
    num: '12',
    title: 'Quit Plan',
    shortTitle: 'Quit Plan',
    subtitle: 'Full clinical summary, optional treatment choice & STAR approach (Preparation & Action stages)',
    authority: 'STAR Framework · NRT Summary',
  },
];

// Restored Introduction Data: Health Consequences & Benefits Timeline
export const HEALTH_CONSEQUENCES = [
  {
    system: 'Cardiovascular',
    effects: [
      'Coronary artery disease, angina, and myocardial infarction (heart attack)',
      'Ischaemic and haemorrhagic stroke',
      'Peripheral arterial disease and aortic aneurysm',
    ],
  },
  {
    system: 'Respiratory',
    effects: [
      'Chronic obstructive pulmonary disease (COPD: chronic bronchitis & emphysema)',
      'Poorer asthma control, more frequent exacerbations, and lung infections',
      'Accelerated decline in lung function and impaired mucociliary clearance',
    ],
  },
  {
    system: 'Malignancies',
    effects: [
      'Lung cancer (leading cause of cancer death worldwide)',
      'Cancers of the mouth, throat, larynx, oesophagus, bladder, kidney, pancreas, stomach, and cervix',
    ],
  },
  {
    system: 'Metabolic, Reproductive & Other',
    effects: [
      'Increased risk of type 2 diabetes and insulin resistance',
      'Delayed wound healing, periodontal disease, tooth loss, and cataracts',
      'Reduced fertility, pregnancy complications (low birth weight, preterm birth), and secondhand smoke harm to children',
    ],
  },
];

export const QUIT_BENEFITS_TIMELINE = [
  { time: '20 minutes', benefit: 'Heart rate and blood pressure begin to drop toward normal levels.' },
  { time: '12–24 hours', benefit: 'Carbon monoxide levels in the blood drop to normal, restoring oxygen delivery.' },
  { time: '2–12 weeks', benefit: 'Blood circulation improves and lung function starts to increase.' },
  { time: '1–9 months', benefit: 'Coughing and shortness of breath decrease as airway cilia recover.' },
  { time: '1 year', benefit: 'Risk of coronary heart disease drops to roughly half that of a continuing smoker.' },
  { time: '5–10 years', benefit: 'Stroke risk falls significantly; risk of mouth, throat, oesophagus, and bladder cancers drops by about half.' },
  { time: '10–15 years', benefit: 'Risk of lung cancer falls to about half that of a continuing smoker; heart disease risk approaches that of a non-smoker.' },
];

// Restored Medical Flag Labels (NRT safety & MO referral screening)
export const MEDICAL_FLAG_ITEMS: {
  key:
    | 'evaliRespiratoryRedFlag'
    | 'activePsychiatricOrSuicidality'
    | 'recentMIOrUnstableCV'
    | 'pregnant'
    | 'breastfeeding'
    | 'ageUnder18'
    | 'severeRenalHepatic'
    | 'seizureHistory'
    | 'substanceUseDisorder'
    | 'severeAllergyOrSkinCondition'
    | 'pepticUlcerOrOralLesion';
  label: string;
  severity: 'danger' | 'warn';
  note: string;
}[] = [
  {
    key: 'evaliRespiratoryRedFlag',
    label: 'Acute respiratory distress / suspected EVALI (vape users)',
    severity: 'danger',
    note: 'Urgent ED / 999 referral if acute cough, dyspnoea, chest pain, fever, or hypoxia.',
  },
  {
    key: 'activePsychiatricOrSuicidality',
    label: 'Active suicidal ideation / acute psychiatric crisis',
    severity: 'danger',
    note: 'Immediate safety escalation and emergency/psychiatric referral.',
  },
  {
    key: 'recentMIOrUnstableCV',
    label: 'Recent MI (≤2 weeks), serious arrhythmia, or worsening angina',
    severity: 'warn',
    note: 'Refer to MO/cardiologist before initiating NRT.',
  },
  {
    key: 'pregnant',
    label: 'Pregnancy',
    severity: 'warn',
    note: 'Encourage non-pharmacologic quitting first; refer MO/O&G before starting NRT.',
  },
  {
    key: 'breastfeeding',
    label: 'Breastfeeding / Lactation',
    severity: 'warn',
    note: 'Consult MO/O&G before initiating NRT.',
  },
  {
    key: 'ageUnder18',
    label: 'Adolescent (<18 years old)',
    severity: 'warn',
    note: 'Behavioural support first; HCP recommendation and guardian consent required for NRT.',
  },
  {
    key: 'severeRenalHepatic',
    label: 'Severe renal or hepatic impairment',
    severity: 'warn',
    note: 'Monitor closely; involve MO where systemic clearance is altered.',
  },
  {
    key: 'seizureHistory',
    label: 'History of seizures / epilepsy',
    severity: 'warn',
    note: 'Flag for medical record review and MO co-management.',
  },
  {
    key: 'substanceUseDisorder',
    label: 'Concurrent alcohol / illicit substance use disorder',
    severity: 'warn',
    note: 'Coordinate multidisciplinary / MO support.',
  },
  {
    key: 'severeAllergyOrSkinCondition',
    label: 'Severe adhesive allergy / generalised skin disorder (e.g., eczema/psoriasis)',
    severity: 'warn',
    note: 'Patch may irritate skin; consider oral NRT options or clinic inspection.',
  },
  {
    key: 'pepticUlcerOrOralLesion',
    label: 'Active peptic ulcer, oesophagitis, TMJ issue, or loose dentures',
    severity: 'warn',
    note: 'Gum/lozenge may irritate or be unsuitable; consider patch or spray.',
  },
];

// MI & 5Rs Framework (Module 06)
export const MI_PRINCIPLES = [
  {
    title: 'Express Empathy',
    detail: 'Use a warm, non-judgemental tone and reflective listening. Acceptance facilitates change; ambivalence is normal.',
  },
  {
    title: 'Develop Discrepancy',
    detail: 'Help patients recognise the gap between their personal values/goals (e.g., family health, finances) and continuing to smoke.',
  },
  {
    title: 'Roll with Resistance',
    detail: 'Avoid arguing, lecturing, or confronting directly. Shift perspective and invite the patient to consider new information.',
  },
  {
    title: 'Support Self-Efficacy',
    detail: 'Reinforce belief in their ability to quit. Highlight past strengths, small wins, and evidence-based NRT + coping support.',
  },
];

export const MI_OARS_SKILLS = [
  {
    letter: 'O',
    name: 'Open-Ended Questions',
    description: 'Invite reflection instead of yes/no answers.',
    examples: [
      'What do you like about smoking, and what do you like less about it?',
      'How might stopping smoking change your daily life or health?',
    ],
  },
  {
    letter: 'A',
    name: 'Affirmations',
    description: 'Recognise the patient’s effort, honesty, and strengths.',
    examples: [
      'It takes courage to talk openly about your smoking habits today.',
      'Even cutting down for a few days before shows you have real determination.',
    ],
  },
  {
    letter: 'R',
    name: 'Reflective Listening',
    description: 'Mirror meaning and feeling back to show genuine understanding.',
    examples: [
      'It sounds like smoking helps you unwind from stress, yet you’re worried about how it affects your children.',
    ],
  },
  {
    letter: 'S',
    name: 'Summarising',
    description: 'Pull together key points and next agreed steps clearly.',
    examples: [
      'You enjoy the break smoking gives you, and at the same time you’re concerned about cost and coughing. Would you be open to exploring one small step before our next chat?',
    ],
  },
];

export const FIVE_RS_FRAMEWORK = [
  {
    id: 'relevance' as const,
    letter: 'R',
    title: 'Relevance',
    prompt: 'Ask why quitting is personally relevant to the patient.',
    examples: [
      'Health symptoms (cough, breathlessness, asthma, diabetes, heart health)',
      'Protecting children, spouse, or elderly parents from secondhand smoke',
      'Saving money (RM/month) for family goals',
    ],
  },
  {
    id: 'risks' as const,
    letter: 'R',
    title: 'Risks',
    prompt: 'Invite the patient to identify potential negative consequences of continuing to smoke.',
    examples: [
      'Acute: shortness of breath, worsening asthma, reduced stamina, harm to pregnancy',
      'Long-term: heart attack, stroke, lung/oral cancers, COPD',
      'Environmental: secondhand and thirdhand smoke exposure at home',
    ],
  },
  {
    id: 'rewards' as const,
    letter: 'R',
    title: 'Rewards',
    prompt: 'Encourage the patient to list personal benefits of stopping smoking.',
    examples: [
      'Improved breathing, energy, taste, smell, and sleep',
      'Significant financial savings every month and year',
      'Setting a healthy example for children and feeling free from cravings',
    ],
  },
  {
    id: 'roadblocks' as const,
    letter: 'R',
    title: 'Roadblocks',
    prompt: 'Explore barriers or fears that make quitting seem difficult, and pair realistic solutions.',
    examples: [
      'Withdrawal symptoms → NRT (patch/gum/spray) + 5Ds strategy',
      'Stress or social pressure → DEAD strategy & planning alternative breaks',
      'Fear of weight gain → healthy snacks, water, walking, 4 mg gum/lozenge',
      'Fear of failure → reassure that quitting is a learning process',
    ],
  },
  {
    id: 'repetition' as const,
    letter: 'R',
    title: 'Repetition',
    prompt: 'Repeat brief motivational support at every encounter for unmotivated patients.',
    examples: [
      'Ask permission to revisit smoking cessation at the next refill or clinic visit.',
      'Reassure patients who have relapsed that most people make multiple attempts before succeeding.',
    ],
  },
];

// STAR Approach — Remove Tobacco Products checklist (Module 12)
export const STAR_REMOVE_CHECKLIST = [
  'Throw away all remaining cigarettes, packs, and tobacco pouches',
  'Discard or store away vape / e-cigarette devices, pods, e-liquids, or HTP sticks',
  'Remove all lighters, matches, and ashtrays from home',
  'Clear smoking items from car, bag, and workplace desk',
  'Wash smoky clothes/curtains and air out indoor living spaces',
  'Ask household members or guests not to smoke inside the home or car',
];

export const REASON_TO_QUIT_OPTIONS = [
  'Health',
  'Finance',
  'Family',
  'External Pressure',
  'Others',
] as const;

export const REASON_FOR_SMOKING_OPTIONS = [
  'Friends',
  'Fun',
  'Stress',
  'Others',
] as const;

export const SMOKING_HISTORY_TRIGGERS = [
  'After meal',
  'Stress',
  'In the bathroom / toilet',
  'During festive season',
  'Friends / Colleagues',
  'Live with smokers',
  'When feeling bored / sleepy',
  'Watching TV',
] as const;

export const RELAPSE_REASON_OPTIONS = [
  'Craving',
  'Lack of support to stop',
  'Peer pressure',
  'Others',
] as const;

export const READINESS_SCREENING_QUESTIONS = [
  {
    id: 'q1_intent6Months' as const,
    num: 1,
    prompt: 'Are you seriously intending to quit smoking in the next 6 months?',
    note: 'Literal text in 2019 form states “selepas 6 bulan” (after/beyond 6 months); clinically applied under TTM as within the next 6 months.',
    preContemplation: 'No',
    contemplation: 'Yes',
    preparation: 'Yes',
  },
  {
    id: 'q2_planNextMonth' as const,
    num: 2,
    prompt: 'Are you planning to quit smoking next month?',
    preContemplation: 'No',
    contemplation: 'No',
    preparation: 'Yes',
  },
  {
    id: 'q3_triedPast12Months' as const,
    num: 3,
    prompt: 'Have you tried to quit smoking in the past 12 months?',
    preContemplation: 'No',
    contemplation: 'No',
    preparation: 'Yes',
  },
];

export const FTCD_QUESTIONS = [
  {
    id: 'q1_timeToFirst' as const,
    prompt: '1. How soon after you wake up do you smoke your first cigarette?',
    options: [
      { label: 'More than 60 minutes', score: 0 },
      { label: '31 to 60 minutes', score: 1 },
      { label: '6 to 30 minutes', score: 2 },
      { label: 'Less than 5 minutes', score: 3 },
    ],
  },
  {
    id: 'q2_difficultNoSmoke' as const,
    prompt: '2. Do you find it difficult not to smoke in places where it is forbidden (e.g., work, cinema, hospital)?',
    options: [
      { label: 'No', score: 0 },
      { label: 'Yes', score: 1 },
    ],
  },
  {
    id: 'q3_hateToGiveUp' as const,
    prompt: '3. Which cigarette would you most hate to give up?',
    options: [
      { label: 'Any other time', score: 0 },
      { label: 'First thing in the morning', score: 1 },
    ],
  },
  {
    id: 'q4_cigarettesPerDay' as const,
    prompt: '4. How many cigarettes do you smoke per day?',
    options: [
      { label: '10 or fewer', score: 0 },
      { label: '11 to 20', score: 1 },
      { label: '21 to 30', score: 2 },
      { label: '31 or more', score: 3 },
    ],
  },
  {
    id: 'q5_smokeMoreMorning' as const,
    prompt: '5. Do you smoke more frequently during the first hours after waking than during the rest of the day?',
    options: [
      { label: 'No', score: 0 },
      { label: 'Yes', score: 1 },
    ],
  },
  {
    id: 'q6_smokeWhenIll' as const,
    prompt: '6. Do you smoke even if you are so ill that you are in bed most of the day?',
    options: [
      { label: 'No', score: 0 },
      { label: 'Yes', score: 1 },
    ],
  },
];

export function interpretFTCD(total: number): {
  level: string;
  severityTone: 'ok' | 'info' | 'warn' | 'danger';
  guidance: string;
} {
  if (total <= 3) {
    return {
      level: 'Low',
      severityTone: 'ok',
      guidance: 'Emphasise behavioural counselling, 5Ds & DEAD craving strategies. Consider short-acting NRT gum PRN or lower-strength patch (15 mg/16h if <15 cig/day) if withdrawal or previous quit challenges occur.',
    };
  }
  if (total <= 5) {
    return {
      level: 'Moderate',
      severityTone: 'info',
      guidance: 'Offer structured behavioural support together with NRT monotherapy (16h patch or gum 2 mg/4 mg) or Combination NRT if morning cravings are prominent.',
    };
  }
  if (total <= 7) {
    return {
      level: 'High',
      severityTone: 'warn',
      guidance: 'Strong risk of physical withdrawal. Combination NRT (16h patch 25 mg if ≥15 cig/day + short-acting NRT PRN) is strongly recommended with close early follow-up (Day 3 & Week 2).',
    };
  }
  return {
    level: 'Very High',
    severityTone: 'danger',
    guidance: 'Intense physical nicotine dependence. Prioritise Combination NRT (25 mg/16h patch + 4 mg gum PRN or mouth spray), proactive trigger planning, and early telephone support on Day 3 post-quit.',
  };
}

export const FIVE_DS_STRATEGY = [
  { letter: 'D', word: 'Delay', action: 'Delay reaching for cigarettes until urges pass.' },
  {
    letter: 'D',
    word: 'Distract',
    action: 'Distract yourself — call a friend to go for a walk, take after-meal walks, eat fruits after meals, shower, exercise, yoga, or take sugar-free sweets.',
  },
  { letter: 'D', word: 'Drink water', action: 'Sip plain water slowly to fight off cravings.' },
  { letter: 'D', word: 'Deep breaths', action: 'Relax — close your eyes and take 10 deep breaths.' },
  {
    letter: 'D',
    word: 'Discuss your feelings',
    action: 'Talk openly with someone close to you or at a support forum.',
  },
];

export const DEAD_STRATEGY = [
  {
    letter: 'D',
    word: 'Delay',
    action: 'Delay reaching for cigarettes until the craving wave fades.',
    example: 'Wait 5–10 minutes and practise 10 slow deep breaths before acting.',
  },
  {
    letter: 'E',
    word: 'Escape',
    action: 'Reject offers for cigarettes and throw away cigarettes, lighters, and ashtrays.',
    example: 'Step away promptly from smoking corners or peer offers.',
  },
  {
    letter: 'A',
    word: 'Avoid',
    action: 'Avoid triggers such as smoking zones, hot & spicy foods, or strong caffeinated drinks that trigger the urge to smoke.',
    example: 'Sit indoors in non-smoking sections during the first few weeks.',
  },
  {
    letter: 'D',
    word: 'Distract',
    action: 'Take after-meal walks, eat fruits after meals, shower, exercise, yoga, or sugar-free sweets.',
    example: 'Keep hands and mouth occupied until the wave subsides.',
  },
];

export const TWELVE_MS_STRATEGY = [
  { num: 1, title: 'Delay', action: 'Wait about 5 minutes when an urge strikes — tell yourself “not yet” until the craving peak passes.' },
  { num: 2, title: 'Take Deep Breaths', action: 'Inhale slowly and deeply three times to relax the body and release tension.' },
  { num: 3, title: 'Drink Plain Water', action: 'Sip plain or mineral water slowly; avoid caffeinated or sugary drinks that trigger smoking urges.' },
  { num: 4, title: 'Keep Busy', action: 'Engage in an activity such as light exercise, household chores, or a hobby to shift focus away from cravings.' },
  { num: 5, title: 'Stay Away from Smokers', action: 'Step back from friends, colleagues, or family members while they are smoking to avoid secondhand smoke and peer pressure.' },
  { num: 6, title: 'Avoid Triggers', action: 'Steer clear of smoking zones, routines, or high-stress situations strongly linked with lighting up.' },
  { num: 7, title: 'Chew Something Healthy', action: 'Keep your mouth occupied with sugar-free gum, mints, or fresh fruit rather than sugary snacks.' },
  { num: 8, title: 'Wash Your Hands', action: 'Wash hands regularly to keep them fresh and break the physical habit and lingering smell of cigarettes.' },
  { num: 9, title: 'Take a Shower', action: 'A refreshing shower helps calm withdrawal restlessness and reset your mood during strong cravings.' },
  { num: 10, title: 'Pray / Practise Mindfulness', action: 'Use prayer, quiet reflection, or mindfulness breathing to strengthen mental focus and resolve.' },
  { num: 11, title: 'Think Positively', action: 'Remind yourself that you are choosing to live smoke-free and recognise each craving resisted as progress.' },
  { num: 12, title: 'Get Support', action: 'Lean on supportive family, friends, or structured quit-smoking services (e.g., Klinik Kesihatan / mQuit).' },
];

export const NRT_TREATMENT_CHOICES = [
  'Behavioural Counselling Only (No NRT)',
  'Nicotine Patch (16h) — Heavy Taper (≥15 cig/day: 25 → 15 → 10 mg)',
  'Nicotine Patch (16h) — Light Taper (<15 cig/day: 15 → 10 mg)',
  'Nicotine Gum (2 mg) Monotherapy',
  'Nicotine Gum (4 mg) Monotherapy',
  'Nicotine Lozenge (1 mg / 2 mg / 4 mg)',
  'Nicotine Mouth Spray (1 mg/spray)',
  'Combination NRT (16h Patch + Short-Acting Gum / Lozenge / Spray PRN)',
  'Pending Doctor / MO Review Before NRT',
] as const;

export const TREATMENT_WEEK_OPTIONS = [
  'Week 1',
  'Week 2',
  'Week 3',
  'Week 4',
  'Week 5',
  'Week 6',
  'Week 7',
  'Week 8',
  'Week 9',
  'Week 10',
  'Week 11',
  'Week 12',
  '> 12 weeks',
] as const;

export const WITHDRAWAL_SYMPTOMS_GUIDE = [
  {
    symptom: 'Constant cravings',
    strategies: ['Follow the 5Ds, DEAD, or 12Ms strategy (Delay, Distract, Drink water, Deep breaths, Discuss your feelings).'],
  },
  {
    symptom: 'Feeling irritable',
    strategies: [
      'Do relaxation exercises.',
      'Listen to soothing music.',
      'Watch a movie.',
      'Warn family and friends of potential irritability.',
      'Do light exercises (e.g., brisk walking) to release endorphins in the body.',
    ],
  },
  {
    symptom: 'Headaches',
    strategies: [
      'Get enough sleep.',
      'Stay in quiet, relaxed surroundings.',
      'Do not strain the eyes — read and watch television with the lights on.',
    ],
  },
  {
    symptom: 'Feeling tired',
    strategies: [
      'Get enough sleep.',
      'Do not over-tire yourself.',
      'Do light exercises (e.g., brisk walking).',
      'Take small regular meals to regulate blood sugar level and boost energy.',
      'Replace coffee with ginger or herbal tea to perk up.',
    ],
  },
  {
    symptom: 'Coughing',
    strategies: ['Suck on sugar-free cough drops.', 'Sip warm water.'],
  },
  {
    symptom: 'Tingling hands and feet',
    strategies: [
      'Distract yourself with a book or a walk.',
      'Go for stretching exercises such as yoga.',
      'Go for foot or hand massages.',
    ],
  },
];

export const NRT_SIDE_EFFECTS_GUIDE = [
  {
    id: 'patch-skin',
    formulation: 'Nicotine Patch (16h)',
    effect: 'Skin irritation, redness, or itching at patch site',
    management: [
      'Apply each new patch to a different clean, dry, hairless area (do not reuse the same spot on consecutive days).',
      'Mild transient redness usually resolves after removal; consider mild topical corticosteroid cream if persistent and advise clinic review.',
      'Stop and refer to MO/ED if severe blistering, spreading rash, or signs of allergic reaction occur.',
    ],
  },
  {
    id: 'patch-sleep',
    formulation: 'Nicotine Patch (16h)',
    effect: 'Insomnia or vivid / abnormal dreams',
    management: [
      'Ensure the 16-hour patch is applied upon waking and always removed before going to sleep.',
      'Reassure that sleep disturbance generally improves within a few days of adjusting.',
    ],
  },
  {
    id: 'patch-systemic',
    formulation: 'Nicotine Patch (16h)',
    effect: 'Headache, dizziness, nausea, or vomiting',
    management: [
      'Confirm the patient is NOT still smoking while wearing the patch (excess nicotine risk).',
      'Reassess patch strength against daily cigarette intake — consider stepping down from 25 mg to 15 mg if symptoms persist.',
    ],
  },
  {
    id: 'gum-gi',
    formulation: 'Nicotine Gum',
    effect: 'Hiccups, dyspepsia, nausea, or throat irritation',
    management: [
      'Review and correct chewing technique: chew slowly until peppery/minty taste appears, then park between cheek and gum.',
      'Avoid rapid continuous chewing and do not swallow nicotine-laden saliva; avoid eating or acidic drinks 15 minutes before and during use.',
    ],
  },
  {
    id: 'gum-jaw',
    formulation: 'Nicotine Gum',
    effect: 'Mouth soreness or jaw ache',
    management: [
      'Slow down chewing pace and park gum longer between chews.',
      'Consider switching to nicotine lozenge, mouth spray, or patch if patient has TMJ issues or dentures.',
    ],
  },
  {
    id: 'oral-lozenge-spray',
    formulation: 'Lozenge / Mouth Spray',
    effect: 'Mouth/throat tingling, burning, hiccups, or mild nausea',
    management: [
      'For lozenge: move slowly around mouth until dissolved (do not chew or swallow whole).',
      'For mouth spray: spray to side of cheek or under tongue without inhaling while spraying; space sprays out.',
    ],
  },
  {
    id: 'nrt-cardiac-allergy',
    formulation: 'Any NRT Formulation',
    effect: 'Palpitations, chest discomfort, or allergic reaction (red flag)',
    management: [
      'Stop NRT immediately and remove any active patch.',
      'Refer urgently to ED / 999 for chest pain, severe arrhythmia, breathing difficulty, or suspected anaphylaxis (see Module 02).',
    ],
    isRedFlag: true,
  },
];

export const PROBLEMS_ENCOUNTERED_GUIDE = [
  {
    problem: 'Lack of support for cessation',
    responses: [
      'Schedule follow-up visits or telephone calls with the patient.',
      'Urge the patient to call the national quit line network or other local quit line.',
      'Help the patient identify sources of support within their environment.',
      'Refer the patient to an appropriate organisation or support group.',
    ],
  },
  {
    problem: 'Negative mood or depression**',
    responses: [
      'If significant, provide counselling, refer for appropriate medical assessment/medication, or refer the patient to a specialist.',
    ],
    footnote: '**Recommended to assess using the Depression Anxiety Stress Scale (DASS) when mental health symptoms are suspected.',
  },
  {
    problem: 'Strong or prolonged withdrawal symptoms',
    responses: [
      'Consider extending the use of an approved NRT or adding/combining NRT formulations (e.g., Patch + Gum/Lozenge/Spray) to reduce strong withdrawal symptoms.',
      'Use the 5Ds strategy.',
    ],
  },
  {
    problem: 'Weight gain',
    responses: [
      'Recommend starting or increasing physical activity — 30 minutes, 5 times a week or more.',
      'Emphasise the importance of a healthy diet and active lifestyle.',
      'Reassure the patient that some weight gain after quitting is common and usually self-limiting.',
      'Emphasise the health benefits of quitting relative to the health risks of modest weight gain.',
      'Suggest low-calorie substitutes such as sugarless chewing gum, mints, fresh fruits, or crunchy vegetables.',
      'Drink at least 8 glasses of water daily.',
      'Maintain NRT options known to delay weight gain (particularly 4 mg nicotine gum or lozenge).',
      'Refer the patient to a nutritional counsellor or programme if needed.',
    ],
  },
  {
    problem: 'Smoking relapses',
    responses: [
      'Suggest continued use of NRT, which can reduce the likelihood that a slip or relapse becomes permanent.',
      'Encourage another quit attempt or a recommitment to total abstinence.',
      'Reassure that quitting may take multiple attempts, and use the relapse as a learning experience.',
      'Provide or refer for intensive counselling.',
      'Reassure the patient that mixed feelings after a relapse are common.',
      'Recommend rewarding activities.',
      'Probe gently to confirm whether the patient has resumed periodic tobacco use.',
      'Emphasise that beginning to smoke (even a single puff) increases urges and makes quitting more difficult.',
    ],
  },
];

export const PK_DRUG_INTERACTIONS = [
  {
    drug: 'Clozapine',
    impact: 'Increased clearance of clozapine in smokers. Adverse events may occur when smoking is ceased. Doses of clozapine should be reduced when an individual stops smoking.',
  },
  {
    drug: 'Olanzapine',
    impact: 'Increased clearance of olanzapine in smokers. Adverse events may occur when smoking is ceased.',
  },
  {
    drug: 'Fluvoxamine',
    impact: 'Increased clearance of fluvoxamine. Smokers may require higher doses.',
  },
  {
    drug: 'Warfarin',
    impact: 'Smokers may require higher warfarin doses. International normalised ratio (INR) monitoring should accompany any change in smoking status.',
  },
  {
    drug: 'Theophylline',
    impact: 'Increased clearance of theophylline. Toxicity may occur with smoking cessation. Therapeutic drug monitoring is recommended.',
  },
  {
    drug: 'Methadone',
    impact: 'Smokers may require higher methadone doses. If smoking is ceased, monitor for signs of sedation and assess need for dose reduction.',
  },
  {
    drug: 'Clopidogrel',
    impact: 'Smokers may get higher antiplatelet effect from clopidogrel than non-smokers.',
  },
  {
    drug: 'Erlotinib',
    impact: 'Increased clearance of erlotinib. Exposure to erlotinib may be decreased in smokers, which should be considered when dosing.',
  },
  {
    drug: 'Irinotecan',
    impact: 'Increased clearance of irinotecan. Reduced exposure to irinotecan in smokers may lead to decreased haematological toxicity. Dosing should be closely monitored by an oncologist.',
  },
];

export const PD_DRUG_INTERACTIONS = [
  {
    drug: 'Benzodiazepines',
    impact: 'Lower sedation in smokers. If smoking is ceased, monitor for signs of increased sedation.',
  },
  {
    drug: 'Methadone',
    impact: 'Nicotine affects the endogenous opioid system. Methadone users report increased and reduced sedation when smoking. Clinical monitoring is needed with any change in smoking status.',
  },
];
