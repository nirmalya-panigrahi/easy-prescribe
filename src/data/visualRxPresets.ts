import { VisualRxData, VisualRxZoneMeta } from '../types/visualRx';

export const VISUAL_RX_ZONES: VisualRxZoneMeta[] = [
  {
    id: 'letterhead',
    zoneNumber: 'Zone 1',
    title: 'Doctor & Facility Letterhead',
    subtitle: 'Clinician name, hospital, suite address & phone',
  },
  {
    id: 'demographics',
    zoneNumber: 'Zone 2',
    title: 'Patient Strip & Chief Concern',
    subtitle: 'Name, age/sex, date, and presenting concern',
  },
  {
    id: 'exam_reasoning',
    zoneNumber: 'Zone 3',
    title: 'Physical Exam Sketch & Differential Tree',
    subtitle: 'Anatomical diagram, exam findings, vitals & diagnosis branching',
  },
  {
    id: 'options_matrix',
    zoneNumber: 'Zone 4',
    title: 'Diagnostic & Treatment Options (BRCA)',
    subtitle: 'Benefit, Risk, Cost & Availability comparison table',
  },
  {
    id: 'rx_education',
    zoneNumber: 'Zone 5',
    title: 'Disease Map & Prescription (Rx)',
    subtitle: 'Visual disorder classification, patient education & medications',
  },
  {
    id: 'signoff',
    zoneNumber: 'Zone 6',
    title: 'Clinician Sign-Off & Registration',
    subtitle: 'Doctor signature & NMC / State Council license number',
  },
];

export interface VisualRxPreset {
  id: string;
  label: string;
  category: string;
  data: VisualRxData;
}

export const VISUAL_RX_PRESETS: VisualRxPreset[] = [
  {
    id: 'thyroid_neck_mass',
    label: 'Thyroid / Neck Mass Workup (Visual Pad)',
    category: 'Head & Neck / Surgery',
    data: {
      presetId: 'thyroid_neck_mass',
      facilityAddress: 'OPD Suite 301, Medical Wing · Casualty & Surgical Consultation',
      visitDate: new Date().toISOString().slice(0, 10),
      chiefConcern: 'Neck mass — noted 2 weeks ago, painless',
      diagramType: 'neck_thyroid',
      sketchDataUrl: null,
      examBullets: [
        '~2 cm discrete nodule in right lobe',
        'Moves with swallowing',
        'Feels solid / firm on palpation',
        'No tenderness, no overlying redness',
      ],
      vitalsSummary: 'PR: 84/min · BP: 126/78 mmHg',
      primaryImpression: 'Thyroid Mass — Right Lobe',
      reasoningQuestion: '?',
      differentialBranches: [
        { id: 'b1', label: 'CANCER', probabilityNote: '?%' },
        { id: 'b2', label: 'NOT CANCER', probabilityNote: '?%' },
      ],
      reasoningConclusion: 'Need for a diagnostic test to confirm!',
      optionsHeading: 'Options for Further Diagnostic Tests (Benefit / Risk / Cost / Availability)',
      diagnosticOptions: [
        {
          id: 'opt_1',
          optionName: '1. Needle Biopsy (FNAC)',
          benefit: 'Direct (~90% accuracy)',
          risk: 'Mild pain, minor bleeding, rare infection',
          cost: 'Moderate (₹)',
          availability: 'Ready / Same-day OPD',
          isRecommended: true,
        },
        {
          id: 'opt_2',
          optionName: '2. Ultrasound Thyroid Gland',
          benefit: 'Indirect imaging characterization',
          risk: 'Painless / Non-invasive',
          cost: 'Moderate (₹)',
          availability: 'Readily available',
          isRecommended: false,
        },
      ],
      patientPreferenceNote: 'Recommended: FNAC + USG Neck correlation; patient counseled.',
      educationTitle: 'Thyroid Disorder Overview',
      educationBranches: [
        {
          id: 'ed_1',
          category: 'Functional (Hormones)',
          subItems: 'Hypothyroid / Hyperthyroid',
          clinicalNote: 'No hormone symptoms → clinically euthyroid',
        },
        {
          id: 'ed_2',
          category: 'Structural (Masses)',
          subItems: 'Cancer vs. Not Cancer (Benign)',
          clinicalNote: 'Tissue diagnosis required via FNAC',
        },
      ],
      additionalRxNotes:
        'Review with FNAC cytology, USG Neck, and serum TSH report within 5 days.',
    },
  },
  {
    id: 'acs_chest_pain',
    label: 'Chest Pain / Cardiac Risk Evaluation',
    category: 'Cardiology / Casualty',
    data: {
      presetId: 'acs_chest_pain',
      facilityAddress: 'Casualty & Chest Pain Unit · Ground Floor',
      visitDate: new Date().toISOString().slice(0, 10),
      chiefConcern: 'Retrosternal chest tightness — 2 hours, radiating to left arm',
      diagramType: 'chest_thorax',
      sketchDataUrl: null,
      examBullets: [
        'Mild diaphoresis; anxious appearance',
        'S1 S2 heard, no murmur or basal crepitations',
        'Chest wall non-tender on palpation',
        'SpO2 97% on room air',
      ],
      vitalsSummary: 'PR: 98/min · BP: 148/92 mmHg · SpO2: 97%',
      primaryImpression: 'Acute Chest Pain — Rule Out ACS',
      reasoningQuestion: '?',
      differentialBranches: [
        { id: 'b1', label: 'CARDIAC ISCHEMIA (ACS)', probabilityNote: 'High risk' },
        { id: 'b2', label: 'NON-CARDIAC / GERD', probabilityNote: 'Exclusion only' },
      ],
      reasoningConclusion: 'Immediate ECG + Troponin required — do not delay!',
      optionsHeading: 'Immediate Diagnostic & Disposition Options',
      diagnosticOptions: [
        {
          id: 'opt_1',
          optionName: '1. Stat 12-Lead ECG + Serial Troponin I',
          benefit: 'Direct rule-in for MI',
          risk: 'Minimal (venipuncture)',
          cost: 'Low–Moderate (₹)',
          availability: 'Immediate in Casualty',
          isRecommended: true,
        },
        {
          id: 'opt_2',
          optionName: '2. Direct Cardiac Center Transfer (ALS)',
          benefit: 'PCI-ready if STEMI/NSTEMI',
          risk: 'Delay risk if unescorted',
          cost: 'Hospital tariff',
          availability: '108 / Cardiac Ambulance',
          isRecommended: true,
        },
      ],
      patientPreferenceNote: 'Do not self-drive; proceed immediately if chest pain recurs.',
      educationTitle: 'Chest Pain Triage',
      educationBranches: [
        {
          id: 'ed_1',
          category: 'Time-Critical Cardiac',
          subItems: 'STEMI / Unstable Angina',
          clinicalNote: 'Golden hour PCI saves heart muscle',
        },
        {
          id: 'ed_2',
          category: 'Non-Cardiac Causes',
          subItems: 'Gastritis / Musculoskeletal',
          clinicalNote: 'Diagnosed only after ECG/Troponin clear',
        },
      ],
      additionalRxNotes:
        'Carry ECG strip and loading dose record directly to Emergency Triage.',
    },
  },
  {
    id: 'dengue_febrile_pad',
    label: 'Dengue / Acute Febrile Illness Visual Pad',
    category: 'General Medicine',
    data: {
      presetId: 'dengue_febrile_pad',
      facilityAddress: 'General Medicine OPD · Block B',
      visitDate: new Date().toISOString().slice(0, 10),
      chiefConcern: 'High-grade fever × 3 days with retro-orbital ache & myalgia',
      diagramType: 'abdomen',
      sketchDataUrl: null,
      examBullets: [
        'Tourniquet test negative; no petechiae',
        'Soft abdomen; mild right hypochondrial tenderness',
        'No free fluid / pleural effusion clinically',
        'Capillary refill <2 sec; warm peripheries',
      ],
      vitalsSummary: 'Temp: 101.8°F · PR: 92/min · BP: 114/74 mmHg',
      primaryImpression: 'Suspected Dengue Fever (Febrile Phase)',
      reasoningQuestion: 'Phase?',
      differentialBranches: [
        { id: 'b1', label: 'UNCOMPLICATED HOME CARE', probabilityNote: 'Stable' },
        { id: 'b2', label: 'CRITICAL PHASE LEAK', probabilityNote: 'Days 3–7 watch' },
      ],
      reasoningConclusion: 'Daily CBC + Hematocrit monitoring required!',
      optionsHeading: 'Monitoring & Management Options',
      diagnosticOptions: [
        {
          id: 'opt_1',
          optionName: '1. Outpatient Oral Hydration + Daily CBC',
          benefit: 'Safe monitoring at home',
          risk: 'Requires strict red-flag watch',
          cost: 'Low (₹)',
          availability: 'Lab + OPD 24h review',
          isRecommended: true,
        },
        {
          id: 'opt_2',
          optionName: '2. Day-Care / Inpatient IV Fluid Observation',
          benefit: 'Continuous vitals & hematocrit',
          risk: 'Minimal (IV cannula)',
          cost: 'Moderate (₹₹)',
          availability: 'Casualty / Ward bed',
          isRecommended: false,
        },
      ],
      patientPreferenceNote: 'Home hydration chosen; strict ban on Ibuprofen/Diclofenac/Aspirin.',
      educationTitle: 'Dengue Clinical Course',
      educationBranches: [
        {
          id: 'ed_1',
          category: 'Febrile Phase (Days 1–3)',
          subItems: 'High fever, body ache',
          clinicalNote: 'Paracetamol + ORS hydration only',
        },
        {
          id: 'ed_2',
          category: 'Critical Phase (Days 3–7)',
          subItems: 'Fever drops, platelets fall',
          clinicalNote: 'Watch for abdominal pain / vomiting / bleeding',
        },
      ],
      additionalRxNotes:
        'Drink 2.5–3 L fluids daily; repeat CBC + Platelet count tomorrow morning.',
    },
  },
  {
    id: 'general_opd_blank',
    label: 'General OPD Visual Prescription Pad',
    category: 'General OPD',
    data: {
      presetId: 'general_opd_blank',
      facilityAddress: 'Outpatient Clinic · Main Consultation Block',
      visitDate: new Date().toISOString().slice(0, 10),
      chiefConcern: 'Presenting complaint and duration',
      diagramType: 'freehand_only',
      sketchDataUrl: null,
      examBullets: [
        'General appearance: alert, oriented',
        'Systemic examination findings noted',
      ],
      vitalsSummary: 'BP: 120/80 mmHg · PR: 78/min · SpO2: 98%',
      primaryImpression: 'Working Clinical Diagnosis',
      reasoningQuestion: '?',
      differentialBranches: [
        { id: 'b1', label: 'Primary Diagnosis', probabilityNote: 'Likely' },
        { id: 'b2', label: 'Differential to Rule Out', probabilityNote: 'Monitor' },
      ],
      reasoningConclusion: 'Recommended evaluation & treatment plan',
      optionsHeading: 'Options for Further Tests or Treatment',
      diagnosticOptions: [
        {
          id: 'opt_1',
          optionName: '1. First-line Diagnostic / Conservative Plan',
          benefit: 'Targeted confirmation',
          risk: 'Minimal',
          cost: 'Low (₹)',
          availability: 'Available in OPD',
          isRecommended: true,
        },
      ],
      patientPreferenceNote: 'Plan discussed and agreed with patient/attendant.',
      educationTitle: 'Condition Classification',
      educationBranches: [
        {
          id: 'ed_1',
          category: 'Primary Care Path',
          subItems: 'Medicines + Home monitoring',
          clinicalNote: 'Follow up as scheduled',
        },
      ],
      additionalRxNotes: 'Return immediately if red-flag symptoms develop.',
    },
  },
];
