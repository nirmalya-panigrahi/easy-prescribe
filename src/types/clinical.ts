export enum EncounterType {
  OPD_DISCHARGE = 'OPD_DISCHARGE',
  PROCEDURE_CONSENT = 'PROCEDURE_CONSENT',
  DAMA_REFUSAL = 'DAMA_REFUSAL',
}

export enum RegionalLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
  KANNADA = 'kn',
  TAMIL = 'ta',
  MARATHI = 'mr',
}

export enum MealTiming {
  BEFORE_FOOD = 'BEFORE_FOOD',
  AFTER_FOOD = 'AFTER_FOOD',
  WITH_FOOD = 'WITH_FOOD',
  ANYTIME = 'ANYTIME',
}

export enum AttendantRelation {
  SELF = 'Self',
  SPOUSE = 'Spouse',
  SON = 'Son',
  DAUGHTER = 'Daughter',
  PARENT = 'Parent',
  SIBLING = 'Sibling',
  GUARDIAN = 'Legal Guardian',
  OTHER = 'Other Attendant',
}

export type BilingualText = {
  en: string;
  hi: string;
  kn: string;
  ta: string;
  mr: string;
};

export interface MedicationEntry {
  id: string;
  name: string;
  dose: string;
  route: string;
  morning: boolean;
  afternoon: boolean;
  night: boolean;
  mealTiming: MealTiming;
  durationDays: string;
  specialNote?: string;
}

export interface RiskModifierDefinition {
  id: string;
  label: BilingualText;
  clinicalLegalNote: string;
  requiresDetail?: boolean;
}

export interface MandatoryChecklistItem {
  id: string;
  label: string;
  bilingualDisclosure?: BilingualText;
  requiredForTypes: EncounterType[];
  category: 'pre_procedure' | 'legal_disclosure' | 'dama_capacity';
}

export interface ClinicalTemplate {
  id: string;
  encounterType: EncounterType;
  category: string;
  title: BilingualText;
  clinicalSummary: string;
  medicoLegalRationale: string;
  redFlags: BilingualText[];
  homeCareOrPostCare: BilingualText[];
  specificRisks?: BilingualText[];
  alternatives?: BilingualText[];
  preProcedureChecks?: string[];
  defaultMedications: Omit<MedicationEntry, 'id'>[];
  followUpInstruction: BilingualText;
}

export interface PatientIdentifiers {
  fullName: string;
  age: string;
  sex: 'Male' | 'Female' | 'Other';
  uhid: string;
  phone: string;
  weightKg: string;
}

export interface AttendantDetails {
  name: string;
  relationship: AttendantRelation;
  phone: string;
  witnessName: string;
}

export interface ClinicianDetails {
  doctorName: string;
  qualification: string;
  nmcRegNumber: string;
  facilityName: string;
  emergencyPhone: string;
}

export interface SignatureBundle {
  patientOrAttendantSig: string | null;
  clinicianSig: string | null;
  witnessSig: string | null;
  signedSheetPhoto: string | null;
}

export interface EncounterDraft {
  id: string;
  encounterType: EncounterType;
  templateId: string;
  language: RegionalLanguage;
  patient: PatientIdentifiers;
  attendant: AttendantDetails;
  clinician: ClinicianDetails;
  selectedRiskModifiers: string[];
  allergyDetails: string;
  clinicalAssessmentNote: string;
  medications: MedicationEntry[];
  checkedRedFlagIndices: number[];
  checkedSpecificRiskIndices: number[];
  checkedPreProcedureIds: string[];
  checkedDisclosureIds: string[];
  customFollowUpDays: string;
  signatures: SignatureBundle;
}

export interface FinalizedEncounterRecord {
  recordId: string;
  createdAtIso: string;
  integrityHash: string;
  draft: EncounterDraft;
  clinicianNoteSnapshot: ClinicianMedicoLegalDocument;
  patientSheetSnapshot: PatientBilingualDocument;
}

export interface ClinicianMedicoLegalDocument {
  documentTitle: string;
  encounterTypeLabel: string;
  timestampIst: string;
  timestampIso: string;
  facilityHeader: string;
  patientSummaryLine: string;
  attendantSummaryLine: string;
  diagnosisOrProcedure: string;
  clinicalAssessment: string;
  riskModifierAudit: { label: string; legalImpact: string }[];
  preProcedureVerification: { item: string; verified: boolean }[];
  disclosuresDocumented: { item: string; confirmed: boolean }[];
  specificRisksCommunicated: string[];
  alternativesCommunicated: string[];
  redFlagsExplained: string[];
  regimenSummary: string[];
  followUpPlan: string;
  attestationClause: string;
  signatoryBlock: {
    clinician: string;
    patientOrAttendant: string;
    witness: string;
  };
}

export interface PatientBilingualDocument {
  title: BilingualText;
  subtitle: BilingualText;
  language: RegionalLanguage;
  timestampDisplay: string;
  patientLine: string;
  attendantLine: string;
  conditionOrProcedure: BilingualText;
  redFlagHeading: BilingualText;
  redFlags: { en: string; regional: string }[];
  risksHeading: BilingualText;
  risksExplained: { en: string; regional: string }[];
  careInstructionsHeading: BilingualText;
  careInstructions: { en: string; regional: string }[];
  medications: MedicationEntry[];
  followUp: { en: string; regional: string };
  emergencyContact: string;
  consentDeclaration: { en: string; regional: string };
}

export interface ValidationResult {
  isValidForExport: boolean;
  blockingErrors: string[];
  warnings: string[];
}
