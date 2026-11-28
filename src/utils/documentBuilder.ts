import { getRegionalText, UI_BILINGUAL_LABELS } from '../data/languages';
import { MANDATORY_CHECKLIST_ITEMS, RISK_MODIFIERS } from '../data/riskModifiers';
import { getTemplateById } from '../data/templates';
import {
  ClinicianMedicoLegalDocument,
  EncounterDraft,
  EncounterType,
  PatientBilingualDocument,
} from '../types/clinical';

export function formatIstTimestamp(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'Asia/Kolkata',
    }).format(date) + ' IST';
  } catch {
    return date.toISOString();
  }
}

export function buildDualDocuments(
  draft: EncounterDraft,
  now: Date = new Date()
): {
  clinicianDoc: ClinicianMedicoLegalDocument;
  patientDoc: PatientBilingualDocument;
} {
  const template = getTemplateById(draft.templateId);
  const lang = draft.language;
  const timestampIso = now.toISOString();
  const timestampIst = formatIstTimestamp(now);

  const encounterTypeLabel =
    draft.encounterType === EncounterType.OPD_DISCHARGE
      ? 'Routine OPD Discharge Summary'
      : draft.encounterType === EncounterType.PROCEDURE_CONSENT
      ? 'Procedure Informed Consent Record'
      : 'High-Risk Refusal / DAMA / LAMA Record';

  const patientSummaryLine = `${draft.patient.fullName || 'Unnamed Patient'} · ${
    draft.patient.age ? `${draft.patient.age} yrs` : 'Age N/A'
  } / ${draft.patient.sex}${draft.patient.weightKg ? ` · ${draft.patient.weightKg} kg` : ''} · UHID: ${
    draft.patient.uhid || 'Pending'
  }${draft.patient.phone ? ` · Tel: ${draft.patient.phone}` : ''}`;

  const attendantSummaryLine = `${draft.attendant.name || 'Not recorded'} (${
    draft.attendant.relationship
  })${draft.attendant.phone ? ` · Tel: ${draft.attendant.phone}` : ''}${
    draft.attendant.witnessName ? ` · Witness: ${draft.attendant.witnessName}` : ''
  }`;

  const riskModifierAudit = draft.selectedRiskModifiers
    .map((id) => RISK_MODIFIERS.find((rm) => rm.id === id))
    .filter((rm): rm is NonNullable<typeof rm> => Boolean(rm))
    .map((rm) => ({
      label:
        rm.id === 'allergy' && draft.allergyDetails.trim()
          ? `${rm.label.en}: ${draft.allergyDetails.trim()}`
          : rm.label.en,
      legalImpact: rm.clinicalLegalNote,
    }));

  const preProcedureItems = MANDATORY_CHECKLIST_ITEMS.filter(
    (item) =>
      item.requiredForTypes.includes(draft.encounterType) &&
      item.category === 'pre_procedure'
  ).map((item) => ({
    item: item.label,
    verified: draft.checkedPreProcedureIds.includes(item.id),
  }));

  const disclosureItems = MANDATORY_CHECKLIST_ITEMS.filter(
    (item) =>
      item.requiredForTypes.includes(draft.encounterType) &&
      (item.category === 'legal_disclosure' || item.category === 'dama_capacity')
  ).map((item) => ({
    item: item.label,
    confirmed: draft.checkedDisclosureIds.includes(item.id),
  }));

  const selectedRedFlags = template
    ? template.redFlags.filter((_, idx) => draft.checkedRedFlagIndices.includes(idx))
    : [];

  const selectedSpecificRisks =
    template?.specificRisks?.filter((_, idx) =>
      draft.checkedSpecificRiskIndices.includes(idx)
    ) ?? [];

  const regimenSummary = draft.medications.map((med) => {
    const schedule = `${med.morning ? '1' : '0'}-${med.afternoon ? '1' : '0'}-${
      med.night ? '1' : '0'
    }`;
    const timingLabel = UI_BILINGUAL_LABELS.mealTiming[med.mealTiming].en;
    return `${med.name} (${med.dose}, ${med.route}) · Schedule ${schedule} · ${timingLabel} · ${med.durationDays} day(s)${
      med.specialNote ? ` [${med.specialNote}]` : ''
    }`;
  });

  const followUpText = draft.customFollowUpDays.trim()
    ? `Follow-up in ${draft.customFollowUpDays.trim()} day(s). ${template?.followUpInstruction.en ?? ''}`
    : template?.followUpInstruction.en ?? 'Follow up as advised.';

  const attestationClause =
    draft.encounterType === EncounterType.DAMA_REFUSAL
      ? `Medico-Legal Attestation: Patient and attendant (${
          draft.attendant.name || 'recorded next-of-kin'
        }) were explicitly counseled in ${lang.toUpperCase()} regarding grave risks including clinical deterioration, permanent disability, and mortality. Patient/surrogate demonstrated comprehension and voluntarily executed Discharge Against Medical Advice.`
      : draft.encounterType === EncounterType.PROCEDURE_CONSENT
      ? `Medico-Legal Attestation: Informed consent obtained under Indian Medical Council (NMC) & Consumer Protection Act standards after explaining nature, material risks, alternatives, and post-procedure red flags in patient's chosen language (${lang.toUpperCase()}).`
      : `Clinical Documentation Note: Structured discharge summary and bilingual red-flag safety net provided to patient/attendant in English and ${lang.toUpperCase()}.`;

  const clinicianDoc: ClinicianMedicoLegalDocument = {
    documentTitle: `${encounterTypeLabel} — Clinical Case File`,
    encounterTypeLabel,
    timestampIst,
    timestampIso,
    facilityHeader: `${draft.clinician.facilityName || 'Clinical Facility'} · Emergency: ${
      draft.clinician.emergencyPhone || '108 / Casualty'
    }`,
    patientSummaryLine,
    attendantSummaryLine,
    diagnosisOrProcedure: template?.title.en ?? 'Custom Clinical Encounter',
    clinicalAssessment:
      draft.clinicalAssessmentNote.trim() ||
      template?.clinicalSummary ||
      'Clinical assessment recorded.',
    riskModifierAudit,
    preProcedureVerification: preProcedureItems,
    disclosuresDocumented: disclosureItems,
    specificRisksCommunicated: selectedSpecificRisks.map((r) => r.en),
    alternativesCommunicated: template?.alternatives?.map((a) => a.en) ?? [],
    redFlagsExplained: selectedRedFlags.map((rf) => rf.en),
    regimenSummary,
    followUpPlan: followUpText,
    attestationClause,
    signatoryBlock: {
      clinician: `${draft.clinician.doctorName || 'Clinician'} (${
        draft.clinician.qualification || 'MBBS'
      }) · Reg: ${draft.clinician.nmcRegNumber || 'Pending'}`,
      patientOrAttendant: `${draft.attendant.name || draft.patient.fullName || 'Signatory'} (${
        draft.attendant.relationship
      })`,
      witness: draft.attendant.witnessName || 'Not specified',
    },
  };

  const patientDoc: PatientBilingualDocument = {
    title: UI_BILINGUAL_LABELS.encounterTitles[draft.encounterType],
    subtitle: {
      en: `${draft.clinician.facilityName || 'Clinic'} · Dr. ${
        draft.clinician.doctorName || 'Attending Doctor'
      }`,
      hi: `${draft.clinician.facilityName || 'अस्पताल'} · डॉ. ${
        draft.clinician.doctorName || 'चिकित्सक'
      }`,
      kn: `${draft.clinician.facilityName || 'ಆಸ್ಪತ್ರೆ'} · ಡಾ. ${
        draft.clinician.doctorName || 'ವೈದ್ಯರು'
      }`,
      ta: `${draft.clinician.facilityName || 'மருத்துவமனை'} · மரு. ${
        draft.clinician.doctorName || 'மருத்துவர்'
      }`,
      mr: `${draft.clinician.facilityName || 'रुग्णालय'} · डॉ. ${
        draft.clinician.doctorName || 'वैद्यकीय अधिकारी'
      }`,
    },
    language: lang,
    timestampDisplay: timestampIst,
    patientLine: patientSummaryLine,
    attendantLine: attendantSummaryLine,
    conditionOrProcedure: template?.title ?? {
      en: 'Clinical Care Plan',
      hi: 'चिकित्सा योजना',
      kn: 'ಚಿಕಿತ್ಸಾ ಯೋಜನೆ',
      ta: 'சிகிச்சைத் திட்டம்',
      mr: 'उपचार योजना',
    },
    redFlagHeading: UI_BILINGUAL_LABELS.redFlagBannerTitle,
    redFlags: selectedRedFlags.map((rf) => ({
      en: rf.en,
      regional: getRegionalText(rf, lang),
    })),
    risksHeading:
      draft.encounterType === EncounterType.DAMA_REFUSAL
        ? UI_BILINGUAL_LABELS.damaRisksHeading
        : UI_BILINGUAL_LABELS.risksHeading,
    risksExplained: [
      ...selectedSpecificRisks.map((r) => ({
        en: r.en,
        regional: getRegionalText(r, lang),
      })),
      ...draft.selectedRiskModifiers
        .map((id) => RISK_MODIFIERS.find((rm) => rm.id === id))
        .filter((rm): rm is NonNullable<typeof rm> => Boolean(rm))
        .map((rm) => ({
          en:
            rm.id === 'allergy' && draft.allergyDetails.trim()
              ? `${rm.label.en}: ${draft.allergyDetails.trim()}`
              : rm.label.en,
          regional:
            rm.id === 'allergy' && draft.allergyDetails.trim()
              ? `${getRegionalText(rm.label, lang)}: ${draft.allergyDetails.trim()}`
              : getRegionalText(rm.label, lang),
        })),
    ],
    careInstructionsHeading: UI_BILINGUAL_LABELS.careInstructionsHeading,
    careInstructions:
      template?.homeCareOrPostCare.map((c) => ({
        en: c.en,
        regional: getRegionalText(c, lang),
      })) ?? [],
    medications: draft.medications,
    followUp: {
      en: followUpText,
      regional: template
        ? getRegionalText(template.followUpInstruction, lang)
        : followUpText,
    },
    emergencyContact: draft.clinician.emergencyPhone || '108 / Hospital Casualty',
    consentDeclaration: {
      en: UI_BILINGUAL_LABELS.declarations[draft.encounterType].en,
      regional: getRegionalText(UI_BILINGUAL_LABELS.declarations[draft.encounterType], lang),
    },
  };

  return { clinicianDoc, patientDoc };
}
