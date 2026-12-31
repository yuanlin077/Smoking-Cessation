import { PharmacotherapyMonograph } from '../types/clinical';

export const PHARMACOTHERAPY_COMPARISON = [
  {
    agent: 'Nicotine Patch (16-hour)',
    classType: 'Long-acting NRT',
    malaysiaScope: 'Pharmacist-initiated (registered patch exempt from Poisons List Group C*)',
    onset: 'Slow (steady daytime release; ~16 hrs)',
    typicalCourse: '12 weeks (step-down: 25 → 15 → 10 mg)',
    keyAdvantage: 'Hands-free discreet daytime cover; avoids overnight sleep disruption',
    keyLimitation: 'Cannot rescue sudden acute breakthrough cravings alone',
  },
  {
    agent: 'Nicotine Gum (2 mg / 4 mg)',
    classType: 'Short-acting NRT',
    malaysiaScope: 'Pharmacist-initiated (registered gum exempt from Poisons List Group C*)',
    onset: 'Moderate (~20–30 min)',
    typicalCourse: '1–3 months (max 24 pieces/day)',
    keyAdvantage: 'Oral substitute; flexible PRN dosing for sudden cravings',
    keyLimitation: 'Technique-sensitive (“chew & park”); unsuitable for dentures/TMJ',
  },
  {
    agent: 'Nicotine Lozenge (1 mg / 2 mg / 4 mg)',
    classType: 'Short-acting NRT',
    malaysiaScope: 'Verify Poisons List Group C / formulary status*',
    onset: 'Moderate (~20–30 min)',
    typicalCourse: '8–12 weeks (taper gradually)',
    keyAdvantage: 'No chewing needed; discreet; useful with dental issues',
    keyLimitation: 'Acidic drinks reduce absorption; may cause hiccups/heartburn',
  },
  {
    agent: 'Nicotine Mouth Spray (1 mg/spray)',
    classType: 'Rapid-acting NRT',
    malaysiaScope: 'Verify Poisons List Group C / formulary status*',
    onset: 'Fast (~30–60 sec; peak ~10 min)',
    typicalCourse: '12 weeks (max 2/ep · 3/hr · 48/24h*)',
    keyAdvantage: 'Fastest NRT onset for sudden intense cravings',
    keyLimitation: 'Local stinging/hiccups if inhaled or swallowed; check ethanol excipient',
  },
  {
    agent: 'Combination NRT (Patch + Short-Acting)',
    classType: 'Dual NRT',
    malaysiaScope: 'Pharmacist-initiated within NRT protocol',
    onset: 'Steady baseline + fast PRN rescue',
    typicalCourse: '12 weeks (step-down)',
    keyAdvantage: 'Higher efficacy than single NRT; standard for high dependence',
    keyLimitation: 'Monitor for additive nicotine excess (nausea, palpitations)',
  },
];

// Nicotine Patch (16-hour) 12-week step-down guide (PDF p.35 + product guide)
export const NICOTINE_PATCH_TAPERING_GUIDE = {
  heavy: {
    label: 'Heavy Smokers (≥15 cigarettes / day)',
    totalDuration: '12 Weeks',
    steps: [
      { step: 'Step 1', weeks: 'Weeks 1–8', strength: '25 mg / 16 hours', note: 'Apply 1 fresh patch upon waking; remove before bed' },
      { step: 'Step 2', weeks: 'Weeks 9–10', strength: '15 mg / 16 hours', note: 'Step down to maintain comfort while reducing nicotine' },
      { step: 'Step 3', weeks: 'Weeks 11–12', strength: '10 mg / 16 hours', note: 'Final taper phase before stopping completely' },
    ],
  },
  light: {
    label: 'Light Smokers (<15 cigarettes / day)',
    totalDuration: '12 Weeks',
    steps: [
      { step: 'Step 2', weeks: 'Weeks 1–8', strength: '15 mg / 16 hours', note: 'Start directly at Step 2 upon waking; remove before bed' },
      { step: 'Step 3', weeks: 'Weeks 9–12', strength: '10 mg / 16 hours', note: 'Step down over the final 4 weeks before stopping' },
    ],
  },
  counsellingSteps: [
    {
      step: '1',
      title: 'Timing & Morning Routine',
      detail: 'Apply one fresh patch first thing each morning upon waking to avoid sleep disruption.',
    },
    {
      step: '2',
      title: 'Choose Clean, Dry, Hairless Skin',
      detail: 'Place on an intact, clean, dry, hairless site such as the hip, upper arm, chest, or thigh. Avoid lotions, oils, or broken skin.',
    },
    {
      step: '3',
      title: 'Press Firmly & Seal Edges',
      detail: 'Press the patch firmly against the skin and run a finger around the edge to ensure secure adhesion.',
    },
    {
      step: '4',
      title: 'Rotate Sites Daily',
      detail: 'Change the application site daily and do not apply to the exact same spot on consecutive days (allow skin to recover before reusing the area; FBM 2019 also recommends rotating weekly/regularly to prevent irritation).',
    },
    {
      step: '5',
      title: 'Remove Before Bed & Dispose Safely',
      detail: 'Wear up to 16 hours during waking hours and remove before going to sleep. Fold used patch adhesive-side inward, place inside its pouch, and discard out of reach of children and pets.',
    },
  ],
  keySafetyNotes: [
    'Use beyond 6 months is generally not recommended without medical/pharmacist review.',
    'Not for non-smokers. Children/adolescents under 18 should not use unless recommended by a healthcare professional.',
    'Combination/Dual Support: For intense breakthrough cravings or prior single-NRT failure, the 16h patch can be paired with fast-acting oral NRT (e.g., gum or mouth spray).',
    'Local skin irritation: mild redness/itching is common and minimised by daily site rotation; mild topical steroidal cream may be considered if advised by a doctor/pharmacist.',
    'Overdose warning signs: nausea, excess salivation, abdominal pain, dizziness, headache, vomiting, or palpitations → remove patch immediately and seek medical advice.',
    'Pregnancy & cardiac precautions: encourage non-pharmacologic quitting first; refer to MO/O&G before starting NRT in pregnancy, breastfeeding, immediate (within 2 weeks) post-myocardial infarction, serious arrhythmias, or serious/worsening angina pectoris.',
  ],
  sourceUrl: 'https://www.nicorette.com.my/products/invisipatch',
};

export const PHARMACOTHERAPY_MONOGRAPHS: PharmacotherapyMonograph[] = [
  {
    id: 'nrt-patch',
    name: 'Nicotine Patch (16-hour)',
    genericClass: 'Nicotine Replacement Therapy — Long-Acting (PDF p.35)',
    category: 'nrt',
    scopeBadge: 'Pharmacist-Initiated NRT (Exempt Patch/Gum*)',
    malaysiaAvailability: 'Registered NPRA 16-hour strengths: 25 mg (Step 1), 15 mg (Step 2), and 10 mg (Step 3). Exempt from Poisons Act Group C restriction when registered as smoking cessation patch.*',
    mechanismOfAction: 'Delivers a steady, slow transdermal release of medical-grade nicotine over 16 waking hours into systemic circulation, suppressing daytime withdrawal without combustion tar or carbon monoxide while sparing sleep.',
    indications: 'Daily smokers requiring steady, hands-free 16-hour craving control. Also serves as the foundation of Combination NRT for heavier or breakthrough-craving smokers.',
    doseAndAdministration: [
      'Heavy smokers (≥15 cigarettes/day): Weeks 1–8 → 25 mg / 16 hours (Step 1); Weeks 9–10 → 15 mg / 16 hours (Step 2); Weeks 11–12 → 10 mg / 16 hours (Step 3); stop after Week 12.',
      'Light smokers (<15 cigarettes/day): Weeks 1–8 → 15 mg / 16 hours (Step 2); Weeks 9–12 → 10 mg / 16 hours (Step 3); stop after Week 12.',
      'Use beyond 6 months is generally not recommended.',
    ],
    treatmentDuration: 'Standard 12-week step-down programme (not normally beyond 6 months).',
    correctTechnique: [
      'Apply one fresh patch first thing each morning upon waking (helps avoid sleep disruption).',
      'Apply onto clean, dry, intact, relatively hairless skin (e.g., hip, upper arm, chest, or thigh).',
      'Press firmly against the skin and run a finger around the edge for secure adhesion.',
      'Rotate application sites daily (do not place on exact same spot on consecutive days; avoid irritation).',
      'Wear during waking hours (~16 hours) and remove before going to sleep.',
      'Fold removed patch adhesive-side inward, place it inside its pouch, and dispose safely out of reach of children and pets.',
    ],
    commonMistakes: [
      'Applying over lotions, oils, creams, heavy hair, or broken/irritated skin.',
      'Forgetting to rotate sites leading to local contact dermatitis.',
      'Leaving the patch on overnight causing insomnia or vivid dreams.',
      'Stopping abruptly after 1–2 weeks instead of completing the 12-week step-down.',
      'Cutting patches without checking product insert instructions.',
    ],
    persistentCravingAdvice: 'The 16h patch provides steady baseline cover and cannot spike rapidly for sudden situational urges. Verify adhesion and starting strength (25 mg if ≥15 cig/day), then add a fast-acting oral NRT PRN (e.g., Nicotine Gum or Mouth Spray) as Dual Support alongside 5Ds / DEAD coping.',
    commonSideEffects: [
      'Local skin reaction (redness/itching) — rotate patch sites; mild topical steroidal cream may be used if advised (PDF p.35).',
      'Headache, dizziness, nausea, vomiting (check for excess nicotine or concurrent smoking).',
      'Insomnia and/or vivid dreams — ensure patch is removed at bedtime.',
    ],
    precautionsContraindications: [
      'Not for non-smokers; not recommended for <18 years unless advised by a healthcare professional.',
      'Cardiac problems: immediate (within 2 weeks) post-myocardial infarction, serious arrhythmias, or serious/worsening angina pectoris (PDF p.35).',
      'Severe skin disorders preventing intact site placement; adhesive allergy.',
      'Overdose signs (nausea, excess salivation, abdominal pain, dizziness, headache, palpitations) → remove patch immediately & seek medical advice.',
    ],
    drugInteractions: [
      'Stopping smoking slows hepatic CYP1A2 metabolism — monitor interacting drugs (clozapine, olanzapine, warfarin, theophylline, methadone; see Module 11).',
    ],
    specialPopulations: [
      { label: 'Pregnancy & Lactation (PDF p.35)', guidance: 'Encourage non-pharmacologic quitting first. Use during pregnancy only if increased likelihood of smoking abstinence outweighs risks of NRT and continued smoking (historical PDF notes FDA Class D). Consult doctor/O&G first.' },
      { label: 'Adolescents (<18 yrs)', guidance: 'Consult a doctor/pharmacist before use; behavioural support is first-line.' },
    ],
    monitoringParameters: [
      'Quit status & breakthrough craving frequency.',
      'Skin integrity at rotated application sites.',
      'Sleep quality & any signs of nicotine excess.',
      'Blood pressure / heart rate where clinically relevant.',
    ],
    patientCounsellingPoints: [
      'Build patch placement into a consistent morning routine (e.g., after bathing/brushing teeth on dry skin).',
      'Remind patients: the patch doubles as steady support alongside behavioural counselling (and can pair with gum/spray for tough moments).',
      'Always remove at bedtime and store/discard safely away from children.',
    ],
    whenToRefer: [
      'Immediate post-MI (within 2 weeks), serious arrhythmias, or serious/worsening angina.',
      'Signs of nicotine overdose, chest pain, palpitations, or severe allergic/blistering skin reaction.',
      'Pregnancy, breastfeeding, or <18 years requiring medical clearance.',
    ],
    citation: {
      source: 'FBM 2019',
      detail: 'FBM 2019 (PDF p.35) aligned with 16-hour Nicotine Patch 12-week step-down & counselling points.',
      pageRef: 'PDF p.35 (printed p.34)',
    },
  },
  {
    id: 'nrt-gum',
    name: 'Nicotine Gum (2 mg & 4 mg)',
    genericClass: 'Nicotine Replacement Therapy — Short-Acting (PDF p.34)',
    category: 'nrt',
    scopeBadge: 'Pharmacist-Initiated NRT (Exempt Patch/Gum*)',
    malaysiaAvailability: 'Registered NPRA strengths: 2 mg and 4 mg medicated chewing gum. Exempt from Poisons Act Group C restriction when registered as smoking cessation gum.*',
    mechanismOfAction: 'Nicotine bound to an ion-exchange resin releases slowly when chewed and is absorbed across the oral (buccal) mucosa, providing flexible craving relief while substituting the oral habit.',
    indications: 'Monotherapy for smoking cessation or combination rescue therapy alongside a nicotine transdermal patch for sudden urges to smoke.',
    doseAndAdministration: [
      'For monotherapy (PDF p.34): Use at least 1 piece every 1 to 2 hours for at least 1–3 months.',
      'For combination therapy (PDF p.34): Use 1 piece of gum when needed (for urge to smoke).',
      'Maximum daily dose (PDF p.34): Use NOT MORE than 24 pieces per day.',
      'Strength selection guide: 2 mg for lighter dependence (<20 cig/day or first cigarette >30 min after waking); 4 mg for higher dependence (≥20 cig/day or ≤30 min after waking).',
    ],
    treatmentDuration: 'At least 1–3 months for monotherapy, gradually tapering once cravings settle (typically up to 12 weeks).',
    correctTechnique: [
      'Chewing technique (“Chew and Park”): Chew slowly until a peppery or minty taste emerges.',
      'Park the gum between the cheek and gum to facilitate nicotine absorption through the oral mucosa.',
      'Continue chewing and parking slowly and intermittently for about 30 minutes or until the taste dissipates.',
      'Absorption rule: Avoid eating and drinking ANYTHING except plain water for 15 minutes BEFORE and DURING chewing, as acidic beverages (e.g., coffee, juices, soft drinks) interfere with buccal absorption.',
      'Do not eat or drink while gum is in the mouth.',
    ],
    commonMistakes: [
      'Chewing continuously and rapidly like confectionery → nicotine is swallowed, causing hiccups, dyspepsia, nausea, and poor craving relief.',
      'Drinking coffee, juices, or soft drinks within 15 minutes before or during use.',
      'Using too few pieces per day during early withdrawal.',
    ],
    persistentCravingAdvice: 'Verify “chew and park” technique and the 15-minute acidic-drink rule first. Confirm whether 4 mg is needed instead of 2 mg, or add a 16-hour transdermal patch (Combination NRT) for steady daytime baseline cover.',
    commonSideEffects: [
      'Mouth soreness, hiccups, dyspepsia, and jaw ache — generally mild and transient, and often alleviated by correcting the chewing technique (PDF p.34).',
      'Nausea, dizziness, throat irritation, or palpitations if swallowed excessively or overdosed.',
    ],
    precautionsContraindications: [
      'Cardiac problems: immediate (within 2 weeks) post-myocardial infarction period, serious arrhythmias, and serious or worsening angina pectoris (PDF p.34).',
      'Active peptic ulcer disease, oesophagitis, TMJ disorder, or loose dentures (consider lozenge/patch instead).',
    ],
    drugInteractions: [
      'Acidic beverages inhibit buccal nicotine absorption locally.',
      'Stopping smoking (NOT nicotine itself) slows hepatic CYP1A2 clearance — monitor interacting medicines such as clozapine, olanzapine, warfarin, theophylline, and methadone (see Module 11).',
    ],
    specialPopulations: [
      { label: 'Pregnancy & Lactation (PDF p.34)', guidance: 'Pregnant smokers should be encouraged to quit first without pharmacologic treatment. Use nicotine gum during pregnancy only if the increased likelihood of smoking abstinence outweighs the risks of NRT and potential concomitant smoking. Similar factors apply in lactating women (historical PDF notes FDA Class D). Always refer MO/O&G before starting.' },
      { label: 'Adolescents (<18 yrs)', guidance: 'Not recommended under 18 years unless advised by a healthcare professional with guardian consent.' },
    ],
    monitoringParameters: [
      'Correct chew-and-park technique (confirm via teach-back).',
      'Daily piece count (max 24 pieces/day).',
      'Mouth soreness, hiccups, dyspepsia, jaw ache, or palpitations.',
    ],
    patientCounsellingPoints: [
      'Plain water before/after is fine — space coffee, tea, juice, and soft drinks at least 15 minutes apart.',
      'Wrap used gum and discard safely away from children and pets.',
    ],
    whenToRefer: [
      'Immediate post-MI (within 2 weeks), serious arrhythmias, or serious/worsening angina.',
      'Chest pain, palpitations, allergic reaction, severe GI discomfort, or pregnancy/lactation.',
      'Persistent cravings despite adherent Combination NRT.',
    ],
    citation: {
      source: 'FBM 2019',
      detail: 'FBM Counselling Guide — 1. Nicotine Replacement Therapy (Nicotine Gum).',
      pageRef: 'PDF p.34 (printed p.33)',
    },
  },
  {
    id: 'nrt-lozenge',
    name: 'Nicotine Lozenge / Mini-Lozenge (1 mg, 2 mg & 4 mg)',
    genericClass: 'Nicotine Replacement Therapy — Short-Acting',
    category: 'nrt',
    scopeBadge: 'Verify Poisons List Group C Status*',
    malaysiaAvailability: 'Registered NPRA strengths commonly include 1 mg, 2 mg and 4 mg. Verify exact pharmacy supply classification and formulary stock.*',
    mechanismOfAction: 'Dissolves slowly in the mouth to release nicotine across the buccal mucosa without chewing, offering discreet craving relief.',
    indications: 'Oral short-acting option for smokers who dislike chewing gum, wear dentures, have jaw/TMJ discomfort, or want discreet workplace use.',
    doseAndAdministration: [
      'Lower dependence (first cigarette >30 min after waking): typically 1 mg or 2 mg lozenge.',
      'Higher dependence (first cigarette ≤30 min after waking): typically 4 mg lozenge.',
      'Allow 1 lozenge to dissolve slowly as needed; adhere to product insert maximum daily count.',
    ],
    treatmentDuration: 'Typically 8–12 weeks with progressive tapering.',
    correctTechnique: [
      'Place 1 lozenge in the mouth and move occasionally from side to side.',
      'Let it dissolve slowly (~20–30 min; faster for mini-lozenges).',
      'Do NOT chew, crunch, or swallow whole.',
      'Avoid eating or drinking (especially acidic drinks) 15 minutes BEFORE and DURING use.',
    ],
    commonMistakes: [
      'Chewing/sucking rapidly like candy → hiccups & heartburn.',
      'Taking immediately after coffee, juice, or soda.',
    ],
    persistentCravingAdvice: 'Confirm slow dissolution and acidic drink spacing. Pair with a 16h transdermal patch (Combination NRT) for steady daytime baseline support.',
    commonSideEffects: [
      'Hiccups, nausea, mild throat warmth, heartburn, dyspepsia.',
    ],
    precautionsContraindications: [
      'Active peptic ulcer disease, severe oesophagitis, or acute oral lesions.',
      'Check aspartame content for phenylketonuria (PKU).',
      'Recent MI / serious arrhythmia / worsening angina → refer MO.',
    ],
    drugInteractions: [
      'Acidic drinks reduce buccal absorption.',
      'Smoking cessation alters CYP1A2 metabolism (see Module 11).',
    ],
    specialPopulations: [
      { label: 'Dentures / TMJ Issues', guidance: 'Preferred oral substitute over chewing gum.' },
      { label: 'Pregnancy & Breastfeeding', guidance: 'Consult MO/O&G before starting.' },
    ],
    monitoringParameters: [
      'Dissolution technique, daily count, GI upset, or hiccups.',
    ],
    patientCounsellingPoints: [
      'Store strictly out of reach of children — mint lozenges look like sweets.',
    ],
    whenToRefer: [
      'Persistent nausea/vomiting, chest pain, severe mouth ulceration, or special populations.',
    ],
    citation: {
      source: 'NDMaPS 2026',
      detail: 'Supplementary short-acting NRT reference (confirm local Poisons List status & insert limits).',
      pageRef: 'Verify exact NPRA product insert',
      needsVerification: true,
    },
  },
  {
    id: 'nrt-spray',
    name: 'Nicotine Oromucosal Mouth Spray (1 mg/spray)',
    genericClass: 'Nicotine Replacement Therapy — Rapid-Acting',
    category: 'nrt',
    scopeBadge: 'Verify Poisons Act & Protocol Status*',
    malaysiaAvailability: 'Each dispenser delivers at least 150 metered sprays (1 mg nicotine/spray; ~1–2 weeks of use at 10–20 sprays/day). Verify current pharmacy scheduling & local stock.*',
    mechanismOfAction: 'Fine metered mist sprayed onto the inner cheek or under the tongue delivers rapid buccal nicotine absorption, providing fast craving relief (onset ~30–60 seconds; peak ~10 minutes).',
    indications: 'Sudden, intense breakthrough cravings; strong Dual Support partner alongside the 16h transdermal patch.',
    doseAndAdministration: [
      'Per episode: Use 1 spray first when cravings hit; if the urge does not disappear within a few minutes, use a 2nd spray. Maximum 2 sprays per dosing episode.',
      'Hourly & daily limits (Malaysia prescribing guide): Up to 3 sprays per hour, and DO NOT exceed 48 sprays in any 24-hour period (over a 16-hour waking day). Note: some regional product inserts reference up to 64 sprays/day — always confirm against the local NPRA insert.',
      'Step I (Weeks 1–6 — Full Treatment): Use 1–2 sprays when cravings occur (most smokers use 1–2 sprays every 30 min to 1 hr).',
      'Step II (Weeks 7–9 — Tapering): Gradually reduce daily sprays so by end of Week 9 you use roughly half your Step I average.',
      'Step III (Weeks 10–12 — Final Cessation): Reduce to no more than 2–4 sprays/day during Week 12, then stop completely.',
    ],
    treatmentDuration: '12-week structured 3-step taper (stop when down to 2–4 sprays/day).',
    correctTechnique: [
      'Unlock: Press the dispenser button slightly inward, then slide it upward to unlock the child-resistant mechanism.',
      'Prime (if new or unused ≥2 days): Point nozzle safely away from your face/others and press firmly 3 times until a fine mist appears.',
      'Spray: Hold close to open mouth and aim onto the inner cheek or under the tongue — press ONCE firmly without inhaling and avoid spraying the lips or back of throat.',
      'Wait: Avoid swallowing for a few seconds after spraying; avoid eating or drinking immediately during/before use so buccal absorption is not reduced.',
      'Lock: Slide the button back down and inward after every use to re-engage the child-resistant lock.',
    ],
    commonMistakes: [
      'Inhaling while spraying or aiming toward the back of the throat → sharp stinging, coughing, or hiccups.',
      'Forgetting to prime a new dispenser or one unused for 2 days.',
      'Exceeding 2 sprays in one episode or 48 sprays in 24 hours.',
      'Eating or drinking immediately before or right after spraying.',
    ],
    persistentCravingAdvice: 'Verify priming, inner-cheek aim (no inhalation), and wait-before-swallowing step. If cravings remain frequent, add a 16h transdermal patch for steady daytime baseline cover (Combination NRT).',
    commonSideEffects: [
      'Very common / local: Hiccups (common in the first few days; usually mild and temporary), mouth/throat irritation, burning lips, dry mouth, altered taste or strong mint sensation.',
      'Common / systemic: Headache, nausea, vomiting, indigestion, dizziness, or altered saliva.',
      'Uncommon / rare: Palpitations, abnormal dreams, shortness of breath, oral blistering, or allergic reaction — stop immediately and seek medical care if severe.',
    ],
    precautionsContraindications: [
      'Do not exceed 2 sprays per episode, 3 sprays per hour, or 48 sprays in 24 hours (Malaysia guide; always check local insert).',
      'Check ethanol excipient content if asked by Muslim patients.',
      'Avoid contact with eyes — rinse immediately with plain water if accidental contact occurs.',
      'Recent MI (≤2 weeks), serious arrhythmia, or worsening angina → refer MO before starting.',
    ],
    drugInteractions: [
      'Food/drink right before or after spraying reduces buccal absorption.',
      'Stopping smoking slows hepatic CYP1A2 clearance — monitor interacting medicines (see Module 11).',
    ],
    specialPopulations: [
      { label: 'Religious / Ethanol Query', guidance: 'Confirm ethanol excipient details from the NPRA product insert when enquired.' },
      { label: 'Pregnancy & Breastfeeding', guidance: 'Encourage non-pharmacologic quitting first; refer MO/O&G before initiating.' },
    ],
    monitoringParameters: [
      'Daily spray count (declining trend across Steps I–III; cap 48/24h).',
      'Local oral irritation, hiccups, nausea, dizziness, or palpitations.',
      'Correct unlock / prime / aim / wait / lock technique via teach-back.',
    ],
    patientCounsellingPoints: [
      'Demonstrate the child-resistant unlock/lock mechanism clearly and store safely away from children and pets.',
      'Reassure patients that mild hiccups or mint tingling typically settle after the first few days of proper technique.',
    ],
    whenToRefer: [
      'Chest pain, irregular heartbeat/palpitations, shortness of breath, or allergic swelling.',
      'Persistent eye irritation, severe oral blistering, or pregnancy/lactation requiring MO clearance.',
    ],
    citation: {
      source: 'Nicorette Malaysia',
      detail: 'Dosage, 12-week Step I–III taper, priming & safety verified from nicorette.com.my/products/spray (confirm local NPRA insert).',
      pageRef: 'https://www.nicorette.com.my/products/spray',
      needsVerification: false,
    },
  },
  {
    id: 'nrt-combo',
    name: 'Combination NRT (16h Patch + Short-Acting PRN)',
    genericClass: 'Dual Support Nicotine Replacement Therapy',
    category: 'combination',
    scopeBadge: 'Preferred High-Efficacy NRT Regimen',
    malaysiaAvailability: 'Combines registered NPRA 16h patch (25/15/10 mg) with registered gum (2/4 mg), lozenge, or mouth spray.',
    mechanismOfAction: 'Addresses both steady baseline withdrawal (patch) and sudden cue-triggered urges (fast-acting oral NRT) simultaneously.',
    indications: 'Moderate-to-high nicotine dependence (Fagerström ≥4–6), heavy smokers (≥15–20 cig/day), or prior relapse on single NRT monotherapy.',
    doseAndAdministration: [
      'Baseline: 1 × 16-hour Nicotine Patch daily following the 12-week step-down guide (25 → 15 → 10 mg if ≥15 cig/day; 15 → 10 mg if <15 cig/day).',
      'Rescue PRN: 1 short-acting NRT (e.g., gum 2 mg or 4 mg, lozenge, or spray) for breakthrough cravings.',
    ],
    treatmentDuration: '12-week step-down course; taper short-acting PRN gradually as cravings decline.',
    correctTechnique: [
      'Apply fresh 16h patch every morning on rotated, hairless, intact skin; remove before bed.',
      'Use proper slow technique for chosen oral NRT (chew-and-park for gum, slow dissolve for lozenge, inner-cheek spray).',
      'Pause PRN doses immediately if nicotine excess symptoms appear (nausea, dizziness, headache, tremor, palpitations).',
    ],
    commonMistakes: [
      'Skipping the daily patch and relying only on PRN rescue.',
      'Incorrect oral NRT technique causing GI upset blamed on “too much nicotine”.',
    ],
    persistentCravingAdvice: 'Re-check patch adhesion, starting patch strength, oral technique, and 15-minute drink rule. Reinforce 5Ds & DEAD strategies and consider extending NRT duration or referring to MO for further review.',
    commonSideEffects: [
      'Combined mild patch-site irritation + oral NRT local symptoms.',
      'Signs of excess nicotine if over-used: nausea, sweating, dizziness, headache, palpitations.',
    ],
    precautionsContraindications: [
      'Same cardiac, dermatological, GI, and special-population precautions as individual NRT forms.',
    ],
    drugInteractions: [
      'Smoking cessation alters CYP1A2 metabolism (see Module 11).',
    ],
    specialPopulations: [
      { label: 'Pregnancy', guidance: 'Do NOT self-initiate Combination NRT via teleconsultation — refer MO/O&G.' },
    ],
    monitoringParameters: [
      'Adherence to BOTH patch and PRN rescue.',
      'Daily PRN count trend (declining indicates progress).',
      'Signs of excess nicotine or persistent withdrawal.',
    ],
    patientCounsellingPoints: [
      'Simple analogy: “The patch is your steady seatbelt all day; the gum/lozenge/spray is your airbag for sudden bumps.”',
    ],
    whenToRefer: [
      'Symptoms of nicotine toxicity (persistent vomiting, palpitations, chest pain, syncope).',
      'Persistent failure to quit despite adherent Combination NRT.',
    ],
    citation: {
      source: 'FBM 2019',
      detail: 'Dual support NRT aligned with FBM 2019 (PDF p.34–35) & 16-hour Nicotine Patch guidance.',
      pageRef: 'PDF p.34–35',
    },
  },
];
