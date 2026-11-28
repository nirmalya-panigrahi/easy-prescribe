import { EncounterType, MandatoryChecklistItem, RiskModifierDefinition } from '../types/clinical';

export const RISK_MODIFIERS: RiskModifierDefinition[] = [
  {
    id: 'anticoagulants',
    label: {
      en: 'On Anticoagulants / Antiplatelets (Aspirin, Clopidogrel, Warfarin, DOAC)',
      hi: 'खून पतला करने की दवा ले रहे हैं (एस्पिरिन, क्लोपिडोग्रेल, वारफारिन)',
      kn: 'ರಕ್ತ ತೆಳುವಾಗಿಸುವ ಔಷಧಿ ಸೇವನೆ (ಆಸ್ಪಿರಿನ್, ಕ್ಲೋಪಿಡೋಗ್ರೆಲ್, ವಾರ್ಫರಿನ್)',
      ta: 'இரத்த மெலிவு மருந்துகள் பயன்பாடு (ஆஸ்பிரின், குளோபிடோக்ரெல், வார்ஃபரின்)',
      mr: 'रक्त पातळ करण्याची औषधे चालू आहेत (अॅस्पिरिन, क्लोपिडोग्रेल, वॉरफेरिन)',
    },
    clinicalLegalNote:
      'Elevated peri-procedural & spontaneous bleeding risk; coagulation profile (PT/INR, platelet count) and drug-hold timing reviewed and communicated.',
  },
  {
    id: 'diabetes',
    label: {
      en: 'Diabetes Mellitus (Hyper/Hypoglycemia & Delayed Healing Risk)',
      hi: 'मधुमेह / डायबिटीज (शुगर कम-ज्यादा होने और घाव देर से भरने का जोखिम)',
      kn: 'ಮಧುಮೇಹ (ಸಕ್ಕರೆ ಮಟ್ಟ ಏರುಪೇರು ಮತ್ತು ಗಾಯ ಗುಣವಾಗುವಿಕೆಯ ವಿಳಂಬ ಅಪಾಯ)',
      ta: 'நீரிழிவு நோய் (சர்க்கரை அளவு மாறுபாடு மற்றும் காயம் ஆறுவதில் தாமதம்)',
      mr: 'मधुमेह / डायबिटीज (साखर कमी-जास्त होणे आणि जखम उशिरा भरण्याचा धोका)',
    },
    clinicalLegalNote:
      'Patient counseled on glycemic fluctuations (especially with infection or steroids), foot/wound vigilance, and sick-day dosing rules.',
  },
  {
    id: 'renal',
    label: {
      en: 'Renal Impairment / CKD (NSAID & Nephrotoxic Caution)',
      hi: 'किडनी की समस्या (दर्द की दवाओं और पानी की मात्रा में विशेष सावधानी)',
      kn: 'ಮೂತ್ರಪಿಂಡದ ತೊಂದರೆ (ನೋವು ನಿವಾರಕ ಔಷಧಿಗಳ ಎಚ್ಚರಿಕೆ)',
      ta: 'சிறுநீரக பாதிப்பு (வலி நிவாரணி மருந்துகள் குறித்த எச்சரிக்கை)',
      mr: 'मूत्रपिंडाचा आजार (वेदनाशामक गोळ्या टाळण्याची विशेष खबरदारी)',
    },
    clinicalLegalNote:
      'Renally adjusted dosing applied; nephrotoxic analgesics (NSAIDs) strictly avoided and red flags for oliguria/edema highlighted.',
  },
  {
    id: 'hepatic',
    label: {
      en: 'Chronic Liver Disease / Hepatic Impairment',
      hi: 'लिवर की बीमारी (पैरासिटामोल और अन्य दवाओं की सीमित खुराक)',
      kn: 'ಯಕೃತ್ತಿನ ಕಾಯಿಲೆ (ಪ್ಯಾರಾಸಿಟಮಾಲ್ ಮತ್ತು ಔಷಧಿ ಪ್ರಮಾಣದ ಮಿತಿ)',
      ta: 'கல்லீரல் பாதிப்பு (பாராசிட்டமால் மற்றும் மருந்து அளவு கட்டுப்பாடு)',
      mr: 'यकृताचा आजार (पॅरासिटामॉल व इतर औषधांच्या मात्रेवर मर्यादा)',
    },
    clinicalLegalNote:
      'Hepatotoxic agents and high-dose acetaminophen restricted; coagulopathy and encephalopathy red flags explicitly disclosed.',
  },
  {
    id: 'pregnancy',
    label: {
      en: 'Pregnancy or Lactation',
      hi: 'गर्भावस्था या स्तनपान',
      kn: 'ಗರ್ಭಾವಸ್ಥೆ ಅಥವಾ ಹಾಲುಣಿಸುವಿಕೆ',
      ta: 'கர்ப்பம் அல்லது தாய்ப்பால் ஊட்டுதல்',
      mr: 'गर्भधारणा किंवा स्तनपान',
    },
    clinicalLegalNote:
      'Maternal-fetal benefit-risk evaluated; teratogenic medications excluded and obstetric warning symptoms emphasized.',
  },
  {
    id: 'allergy',
    label: {
      en: 'Known Drug / Latex / Contrast Allergy',
      hi: 'दवा, लेटेक्स या कॉन्ट्रास्ट से ज्ञात एलर्जी',
      kn: 'ಔಷಧಿ, ಲೇಟೆಕ್ಸ್ ಅಥವಾ ಕಾಂಟ್ರಾಸ್ಟ್ ಅಲರ್ಜಿ',
      ta: 'மருந்து, லேடெக்ஸ் அல்லது கான்ட்ராஸ்ட் ஒவ்வாமை',
      mr: 'औषध, लेटेक्स किंवा कॉन्ट्रास्टची अॅलर्जी',
    },
    clinicalLegalNote:
      'Documented allergy verified against prescribed regimen and procedural consumables prior to administration.',
    requiresDetail: true,
  },
  {
    id: 'elderly_frailty',
    label: {
      en: 'Elderly (>65 yrs) / Fall Risk / Frailty',
      hi: 'वरिष्ठ नागरिक (>65 वर्ष) / गिरने या कमजोरी का जोखिम',
      kn: 'ವೃದ್ಧರು (>65 ವರ್ಷ) / ಬೀಳುವ ಮತ್ತು ದೌರ್ಬಲ್ಯದ ಅಪಾಯ',
      ta: 'முதியவர் (>65 வயது) / கீழே விழும் மற்றும் பலவீன அபாயம்',
      mr: 'ज्येष्ठ नागरिक (>६५ वर्षे) / पडण्याचा किंवा अशक्तपणाचा धोका',
    },
    clinicalLegalNote:
      'Attendant supervision reinforced; orthostatic hypotension, sedation, and dehydration risks explained to caregiver.',
  },
  {
    id: 'thrombocytopenia',
    label: {
      en: 'Low Platelets / Bleeding Tendency',
      hi: 'कम प्लेटलेट्स / रक्तस्राव की प्रवृत्ति',
      kn: 'ಕಡಿಮೆ ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು / ರಕ್ತಸ್ರಾವದ ಪ್ರವೃತ್ತಿ',
      ta: 'குறைந்த பிளேட்லெட்டுகள் / இரத்தப்போக்கு அபாயம்',
      mr: 'कमी प्लेटलेट्स / रक्तस्रावाची प्रवृत्ती',
    },
    clinicalLegalNote:
      'IM injections and NSAIDs contraindicated; mucosal bleeding precautions and platelet monitoring plan documented.',
  },
];

export const MANDATORY_CHECKLIST_ITEMS: MandatoryChecklistItem[] = [
  // Pre-procedure verification checks
  {
    id: 'pre_patient_identity',
    label: 'Patient identity, UHID & indication verified against clinical chart',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'pre_procedure',
  },
  {
    id: 'pre_allergy_check',
    label: 'Drug, local anaesthetic, antiseptic & latex allergies checked and documented',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'pre_procedure',
  },
  {
    id: 'pre_coagulation_status',
    label: 'Coagulation status, platelet count & anticoagulant/antiplatelet use verified',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'pre_procedure',
  },
  {
    id: 'pre_site_marking',
    label: 'Anatomical site / laterality (Left/Right) confirmed & marked (or N/A for midline/luminal)',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'pre_procedure',
  },
  {
    id: 'pre_npo_vitals',
    label: 'Fasting (NPO) status, baseline vitals & resuscitation readiness confirmed',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'pre_procedure',
  },

  // Legal disclosure friction checks for Informed Consent
  {
    id: 'disc_purpose_nature',
    label: 'Nature, clinical purpose & step-by-step course of the procedure explained in patient/attendant language',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'legal_disclosure',
  },
  {
    id: 'disc_material_risks',
    label: 'Procedure-specific material risks, bleeding, infection & rare severe complications explained without minimization',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'legal_disclosure',
  },
  {
    id: 'disc_alternatives',
    label: 'Reasonable alternative treatment options (including conservative/no intervention) & their risks discussed',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'legal_disclosure',
  },
  {
    id: 'disc_questions_voluntary',
    label: 'Opportunity given to ask questions; voluntary consent confirmed without coercion',
    requiredForTypes: [EncounterType.PROCEDURE_CONSENT],
    category: 'legal_disclosure',
  },

  // High-Risk Refusal / DAMA mandatory friction checks
  {
    id: 'dama_severity_explained',
    label: 'Specific life-threatening or permanent disability risks of refusing recommended care explicitly explained',
    requiredForTypes: [EncounterType.DAMA_REFUSAL],
    category: 'dama_capacity',
  },
  {
    id: 'dama_attendant_briefed',
    label: 'Risks communicated directly to both patient and accompanying attendant/next-of-kin in regional language',
    requiredForTypes: [EncounterType.DAMA_REFUSAL],
    category: 'dama_capacity',
  },
  {
    id: 'dama_capacity_assessed',
    label: 'Patient mental capacity & orientation verified (or legal guardian refusal documented if incapacitated)',
    requiredForTypes: [EncounterType.DAMA_REFUSAL],
    category: 'dama_capacity',
  },
  {
    id: 'dama_return_pathway',
    label: 'Unconditional right to return for emergency care & nearest higher-center referral instructions provided',
    requiredForTypes: [EncounterType.DAMA_REFUSAL],
    category: 'dama_capacity',
  },
];
