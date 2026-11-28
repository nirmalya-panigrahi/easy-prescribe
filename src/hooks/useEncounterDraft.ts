import { useCallback, useMemo, useState } from 'react';
import { getTemplateById, getTemplatesByEncounterType } from '../data/templates';
import {
  AttendantRelation,
  EncounterDraft,
  EncounterType,
  MealTiming,
  MedicationEntry,
  RegionalLanguage,
} from '../types/clinical';
import { buildDualDocuments } from '../utils/documentBuilder';
import { validateEncounterForExport } from '../utils/validation';

function generateLocalId(prefix: string): string {
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${timePart}${randomPart}`;
}

export function createInitialDraft(
  encounterType: EncounterType = EncounterType.OPD_DISCHARGE,
  templateId?: string
): EncounterDraft {
  const templates = getTemplatesByEncounterType(encounterType);
  const activeTemplate =
    (templateId ? getTemplateById(templateId) : undefined) ?? templates[0];

  const defaultFacility =
    (typeof import.meta !== 'undefined' &&
      import.meta.env?.VITE_DEFAULT_FACILITY_NAME) ||
    'City Care Polyclinic & Casualty Unit';

  return {
    id: generateLocalId('ENC'),
    encounterType,
    templateId: activeTemplate?.id ?? '',
    language: RegionalLanguage.ENGLISH,
    patient: {
      fullName: '',
      age: '',
      sex: 'Male',
      uhid: '',
      phone: '',
      weightKg: '',
    },
    attendant: {
      name: '',
      relationship: AttendantRelation.SPOUSE,
      phone: '',
      witnessName: '',
    },
    clinician: {
      doctorName: 'Dr. Arvind Kulkarni',
      qualification: 'MBBS, MD (General Medicine)',
      nmcRegNumber: 'MMC-2016/04/1842',
      facilityName: defaultFacility,
      emergencyPhone: '108 / +91-22-4001-9100',
    },
    selectedRiskModifiers: [],
    allergyDetails: '',
    clinicalAssessmentNote: activeTemplate?.clinicalSummary ?? '',
    medications: (activeTemplate?.defaultMedications ?? []).map((med, idx) => ({
      ...med,
      id: `med_${idx}_${Date.now()}`,
    })),
    checkedRedFlagIndices: (activeTemplate?.redFlags ?? []).map((_, idx) => idx),
    checkedSpecificRiskIndices: (activeTemplate?.specificRisks ?? []).map((_, idx) => idx),
    checkedPreProcedureIds: [],
    checkedDisclosureIds: [],
    customFollowUpDays: '',
    signatures: {
      patientOrAttendantSig: null,
      clinicianSig: null,
      witnessSig: null,
      signedSheetPhoto: null,
    },
  };
}

export function useEncounterDraft() {
  const [draft, setDraft] = useState<EncounterDraft>(() => createInitialDraft());

  const currentTemplate = useMemo(
    () => getTemplateById(draft.templateId),
    [draft.templateId]
  );

  const dualDocuments = useMemo(() => buildDualDocuments(draft), [draft]);
  const validation = useMemo(() => validateEncounterForExport(draft), [draft]);

  const setEncounterType = useCallback((encounterType: EncounterType) => {
    const templates = getTemplatesByEncounterType(encounterType);
    const nextTemplate = templates[0];
    setDraft((prev) => ({
      ...prev,
      encounterType,
      templateId: nextTemplate?.id ?? '',
      clinicalAssessmentNote: nextTemplate?.clinicalSummary ?? '',
      medications: (nextTemplate?.defaultMedications ?? []).map((med, idx) => ({
        ...med,
        id: `med_${idx}_${Date.now()}`,
      })),
      checkedRedFlagIndices: (nextTemplate?.redFlags ?? []).map((_, idx) => idx),
      checkedSpecificRiskIndices: (nextTemplate?.specificRisks ?? []).map((_, idx) => idx),
      checkedPreProcedureIds: [],
      checkedDisclosureIds: [],
    }));
  }, []);

  const selectTemplate = useCallback((templateId: string) => {
    const nextTemplate = getTemplateById(templateId);
    if (!nextTemplate) return;
    setDraft((prev) => ({
      ...prev,
      encounterType: nextTemplate.encounterType,
      templateId: nextTemplate.id,
      clinicalAssessmentNote: nextTemplate.clinicalSummary,
      medications: nextTemplate.defaultMedications.map((med, idx) => ({
        ...med,
        id: `med_${idx}_${Date.now()}`,
      })),
      checkedRedFlagIndices: nextTemplate.redFlags.map((_, idx) => idx),
      checkedSpecificRiskIndices: (nextTemplate.specificRisks ?? []).map((_, idx) => idx),
      checkedPreProcedureIds: [],
      checkedDisclosureIds: [],
    }));
  }, []);

  const setLanguage = useCallback((language: RegionalLanguage) => {
    setDraft((prev) => ({ ...prev, language }));
  }, []);

  const updatePatient = useCallback(
    (patch: Partial<EncounterDraft['patient']>) => {
      setDraft((prev) => ({ ...prev, patient: { ...prev.patient, ...patch } }));
    },
    []
  );

  const updateAttendant = useCallback(
    (patch: Partial<EncounterDraft['attendant']>) => {
      setDraft((prev) => ({ ...prev, attendant: { ...prev.attendant, ...patch } }));
    },
    []
  );

  const updateClinician = useCallback(
    (patch: Partial<EncounterDraft['clinician']>) => {
      setDraft((prev) => ({ ...prev, clinician: { ...prev.clinician, ...patch } }));
    },
    []
  );

  const toggleRiskModifier = useCallback((modifierId: string) => {
    setDraft((prev) => {
      const exists = prev.selectedRiskModifiers.includes(modifierId);
      return {
        ...prev,
        selectedRiskModifiers: exists
          ? prev.selectedRiskModifiers.filter((id) => id !== modifierId)
          : [...prev.selectedRiskModifiers, modifierId],
      };
    });
  }, []);

  const toggleRedFlagIndex = useCallback((idx: number) => {
    setDraft((prev) => {
      const exists = prev.checkedRedFlagIndices.includes(idx);
      return {
        ...prev,
        checkedRedFlagIndices: exists
          ? prev.checkedRedFlagIndices.filter((i) => i !== idx)
          : [...prev.checkedRedFlagIndices, idx].sort((a, b) => a - b),
      };
    });
  }, []);

  const toggleSpecificRiskIndex = useCallback((idx: number) => {
    setDraft((prev) => {
      const exists = prev.checkedSpecificRiskIndices.includes(idx);
      return {
        ...prev,
        checkedSpecificRiskIndices: exists
          ? prev.checkedSpecificRiskIndices.filter((i) => i !== idx)
          : [...prev.checkedSpecificRiskIndices, idx].sort((a, b) => a - b),
      };
    });
  }, []);

  const togglePreProcedureCheck = useCallback((checkId: string) => {
    setDraft((prev) => {
      const exists = prev.checkedPreProcedureIds.includes(checkId);
      return {
        ...prev,
        checkedPreProcedureIds: exists
          ? prev.checkedPreProcedureIds.filter((id) => id !== checkId)
          : [...prev.checkedPreProcedureIds, checkId],
      };
    });
  }, []);

  const toggleDisclosureCheck = useCallback((checkId: string) => {
    setDraft((prev) => {
      const exists = prev.checkedDisclosureIds.includes(checkId);
      return {
        ...prev,
        checkedDisclosureIds: exists
          ? prev.checkedDisclosureIds.filter((id) => id !== checkId)
          : [...prev.checkedDisclosureIds, checkId],
      };
    });
  }, []);

  const addMedication = useCallback(() => {
    const newMed: MedicationEntry = {
      id: `med_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      name: '',
      dose: '1 Tablet',
      route: 'Oral',
      morning: true,
      afternoon: false,
      night: true,
      mealTiming: MealTiming.AFTER_FOOD,
      durationDays: '5',
    };
    setDraft((prev) => ({ ...prev, medications: [...prev.medications, newMed] }));
  }, []);

  const updateMedication = useCallback(
    (medId: string, patch: Partial<MedicationEntry>) => {
      setDraft((prev) => ({
        ...prev,
        medications: prev.medications.map((m) =>
          m.id === medId ? { ...m, ...patch } : m
        ),
      }));
    },
    []
  );

  const removeMedication = useCallback((medId: string) => {
    setDraft((prev) => ({
      ...prev,
      medications: prev.medications.filter((m) => m.id !== medId),
    }));
  }, []);

  const updateSignature = useCallback(
    (patch: Partial<EncounterDraft['signatures']>) => {
      setDraft((prev) => ({
        ...prev,
        signatures: { ...prev.signatures, ...patch },
      }));
    },
    []
  );

  const updateField = useCallback(
    <K extends keyof Pick<EncounterDraft, 'allergyDetails' | 'clinicalAssessmentNote' | 'customFollowUpDays'>>(
      key: K,
      value: EncounterDraft[K]
    ) => {
      setDraft((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const loadSampleEncounter = useCallback((type: EncounterType) => {
    if (type === EncounterType.OPD_DISCHARGE) {
      const base = createInitialDraft(EncounterType.OPD_DISCHARGE, 'opd_dengue_watch');
      setDraft({
        ...base,
        language: RegionalLanguage.HINDI,
        patient: {
          fullName: 'Ramesh Verma',
          age: '34',
          sex: 'Male',
          uhid: 'UHID-2026-8419',
          phone: '+91 98204 55120',
          weightKg: '68',
        },
        attendant: {
          name: 'Sunita Verma',
          relationship: AttendantRelation.SPOUSE,
          phone: '+91 98204 55121',
          witnessName: '',
        },
        selectedRiskModifiers: ['thrombocytopenia'],
      });
    } else if (type === EncounterType.PROCEDURE_CONSENT) {
      const base = createInitialDraft(EncounterType.PROCEDURE_CONSENT, 'proc_lumbar_puncture');
      setDraft({
        ...base,
        language: RegionalLanguage.KANNADA,
        patient: {
          fullName: 'Lakshmi Narayanan',
          age: '52',
          sex: 'Female',
          uhid: 'UHID-2026-9032',
          phone: '+91 98450 11234',
          weightKg: '61',
        },
        attendant: {
          name: 'Karthik Narayanan',
          relationship: AttendantRelation.SON,
          phone: '+91 98450 11235',
          witnessName: 'Sister Meena R. (Staff Nurse)',
        },
        selectedRiskModifiers: ['diabetes'],
      });
    } else {
      const base = createInitialDraft(EncounterType.DAMA_REFUSAL, 'dama_acs_cardiac');
      setDraft({
        ...base,
        language: RegionalLanguage.MARATHI,
        patient: {
          fullName: 'Prakash Deshmukh',
          age: '61',
          sex: 'Male',
          uhid: 'UHID-2026-7721',
          phone: '+91 97650 33890',
          weightKg: '74',
        },
        attendant: {
          name: 'Snehal Deshmukh',
          relationship: AttendantRelation.DAUGHTER,
          phone: '+91 97650 33891',
          witnessName: 'Dr. R. Patil (CMO On-Duty)',
        },
        selectedRiskModifiers: ['anticoagulants', 'diabetes'],
      });
    }
  }, []);

  const resetDraft = useCallback(() => {
    setDraft((prev) => createInitialDraft(prev.encounterType, prev.templateId));
  }, []);

  const loadDraftFromRecord = useCallback((loadedDraft: EncounterDraft) => {
    setDraft({
      ...loadedDraft,
      id: generateLocalId('ENC'),
    });
  }, []);

  return {
    draft,
    currentTemplate,
    dualDocuments,
    validation,
    setEncounterType,
    selectTemplate,
    setLanguage,
    updatePatient,
    updateAttendant,
    updateClinician,
    toggleRiskModifier,
    toggleRedFlagIndex,
    toggleSpecificRiskIndex,
    togglePreProcedureCheck,
    toggleDisclosureCheck,
    addMedication,
    updateMedication,
    removeMedication,
    updateSignature,
    updateField,
    loadSampleEncounter,
    resetDraft,
    loadDraftFromRecord,
  };
}
