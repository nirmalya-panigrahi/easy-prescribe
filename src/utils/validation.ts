import { MANDATORY_CHECKLIST_ITEMS } from '../data/riskModifiers';
import { getTemplateById } from '../data/templates';
import { AttendantRelation, EncounterDraft, EncounterType, ValidationResult } from '../types/clinical';

export function validateEncounterForExport(draft: EncounterDraft): ValidationResult {
  const blockingErrors: string[] = [];
  const warnings: string[] = [];
  const template = getTemplateById(draft.templateId);

  if (!template) {
    blockingErrors.push('Select a valid clinical condition, procedure, or DAMA template.');
  }

  // Patient identifiers
  if (!draft.patient.fullName.trim()) {
    blockingErrors.push('Patient full name is required.');
  }
  const parsedAge = Number(draft.patient.age);
  if (!draft.patient.age.trim() || Number.isNaN(parsedAge) || parsedAge < 0 || parsedAge > 125) {
    blockingErrors.push('Enter a valid patient age between 0 and 125 years.');
  }
  if (!draft.patient.uhid.trim()) {
    blockingErrors.push('UHID / OPD Registration Number is required for medico-legal traceability.');
  }

  // Clinician identifiers
  if (!draft.clinician.doctorName.trim()) {
    blockingErrors.push('Attending clinician name is required.');
  }
  if (!draft.clinician.nmcRegNumber.trim()) {
    blockingErrors.push('Clinician NMC / State Medical Council Registration No. is required.');
  }

  // Risk modifier detail check
  if (draft.selectedRiskModifiers.includes('allergy') && !draft.allergyDetails.trim()) {
    blockingErrors.push('Known drug/latex allergy is checked — specify exact allergen details.');
  }

  // Mandatory Friction for High-Risk Encounters (Procedure Consent & DAMA/LAMA)
  if (
    draft.encounterType === EncounterType.PROCEDURE_CONSENT ||
    draft.encounterType === EncounterType.DAMA_REFUSAL
  ) {
    if (
      draft.attendant.relationship !== AttendantRelation.SELF &&
      !draft.attendant.name.trim()
    ) {
      blockingErrors.push('Attendant / Next-of-Kin name is required for informed consent and DAMA.');
    }

    if (draft.encounterType === EncounterType.DAMA_REFUSAL && !draft.attendant.witnessName.trim()) {
      blockingErrors.push('Independent witness name is mandatory for DAMA / High-Risk Refusal documentation.');
    }

    const requiredPreChecks = MANDATORY_CHECKLIST_ITEMS.filter(
      (item) =>
        item.requiredForTypes.includes(draft.encounterType) &&
        item.category === 'pre_procedure'
    );
    const missingPreChecks = requiredPreChecks.filter(
      (item) => !draft.checkedPreProcedureIds.includes(item.id)
    );
    if (missingPreChecks.length > 0) {
      blockingErrors.push(
        `Complete all ${missingPreChecks.length} mandatory pre-procedure verification check(s) before export.`
      );
    }

    const requiredDisclosures = MANDATORY_CHECKLIST_ITEMS.filter(
      (item) =>
        item.requiredForTypes.includes(draft.encounterType) &&
        (item.category === 'legal_disclosure' || item.category === 'dama_capacity')
    );
    const missingDisclosures = requiredDisclosures.filter(
      (item) => !draft.checkedDisclosureIds.includes(item.id)
    );
    if (missingDisclosures.length > 0) {
      blockingErrors.push(
        `Confirm all ${missingDisclosures.length} mandatory medico-legal disclosure checkbox(es) before signing/export.`
      );
    }

    if (template?.specificRisks && template.specificRisks.length > 0) {
      if (draft.checkedSpecificRiskIndices.length === 0) {
        blockingErrors.push('At least one procedure/refusal-specific risk must be reviewed and checked as explained.');
      }
    }

    const hasPatientSignatureOrPhoto =
      Boolean(draft.signatures.patientOrAttendantSig) || Boolean(draft.signatures.signedSheetPhoto);
    if (!hasPatientSignatureOrPhoto) {
      warnings.push(
        'No digital patient/attendant signature or signed sheet photo attached yet (blank signature lines will print for wet-ink signing).'
      );
    }
  }

  if (draft.checkedRedFlagIndices.length === 0) {
    blockingErrors.push('At least one emergency red-flag warning must be included in the dual output.');
  }

  if (!draft.signatures.clinicianSig) {
    warnings.push('Clinician digital signature is not drawn yet (clinician sign-off box will appear on printed sheet).');
  }

  return {
    isValidForExport: blockingErrors.length === 0,
    blockingErrors,
    warnings,
  };
}
