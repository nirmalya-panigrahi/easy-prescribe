import { describe, expect, it } from 'vitest';
import { MANDATORY_CHECKLIST_ITEMS } from '../data/riskModifiers';
import { createInitialDraft } from '../hooks/useEncounterDraft';
import { AttendantRelation, EncounterType } from '../types/clinical';
import { validateEncounterForExport } from '../utils/validation';

describe('validateEncounterForExport (Blue Pill & Red Pill)', () => {
  it('Blue Pill: approves a complete OPD discharge encounter', () => {
    const draft = createInitialDraft(EncounterType.OPD_DISCHARGE, 'opd_dengue_watch');
    draft.patient.fullName = 'Ramesh Verma';
    draft.patient.age = '34';
    draft.patient.uhid = 'UHID-2026-101';

    const result = validateEncounterForExport(draft);
    expect(result.isValidForExport).toBe(true);
    expect(result.blockingErrors).toHaveLength(0);
  });

  it('Blue Pill: approves a Procedure Consent when all mandatory friction checks are confirmed', () => {
    const draft = createInitialDraft(EncounterType.PROCEDURE_CONSENT, 'proc_lumbar_puncture');
    draft.patient.fullName = 'Lakshmi Narayanan';
    draft.patient.age = '52';
    draft.patient.uhid = 'UHID-2026-202';
    draft.attendant.name = 'Karthik Narayanan';
    draft.attendant.relationship = AttendantRelation.SON;

    draft.checkedPreProcedureIds = MANDATORY_CHECKLIST_ITEMS.filter(
      (i) => i.requiredForTypes.includes(EncounterType.PROCEDURE_CONSENT) && i.category === 'pre_procedure'
    ).map((i) => i.id);

    draft.checkedDisclosureIds = MANDATORY_CHECKLIST_ITEMS.filter(
      (i) => i.requiredForTypes.includes(EncounterType.PROCEDURE_CONSENT) && i.category === 'legal_disclosure'
    ).map((i) => i.id);

    const result = validateEncounterForExport(draft);
    expect(result.isValidForExport).toBe(true);
    expect(result.blockingErrors).toHaveLength(0);
  });

  it('Red Pill: blocks export when Procedure Consent skips mandatory legal disclosures or pre-checks', () => {
    const draft = createInitialDraft(EncounterType.PROCEDURE_CONSENT, 'proc_upper_gi_endoscopy');
    draft.patient.fullName = 'Asha Patel';
    draft.patient.age = '45';
    draft.patient.uhid = 'UHID-2026-303';
    draft.attendant.name = 'Suresh Patel';

    const result = validateEncounterForExport(draft);
    expect(result.isValidForExport).toBe(false);
    expect(result.blockingErrors.some((e) => e.includes('pre-procedure'))).toBe(true);
    expect(result.blockingErrors.some((e) => e.includes('medico-legal disclosure'))).toBe(true);
  });

  it('Red Pill: blocks DAMA export when independent witness is missing', () => {
    const draft = createInitialDraft(EncounterType.DAMA_REFUSAL, 'dama_acs_cardiac');
    draft.patient.fullName = 'Prakash Deshmukh';
    draft.patient.age = '61';
    draft.patient.uhid = 'UHID-2026-404';
    draft.attendant.name = 'Snehal Deshmukh';
    draft.attendant.witnessName = '';

    draft.checkedDisclosureIds = MANDATORY_CHECKLIST_ITEMS.filter(
      (i) => i.requiredForTypes.includes(EncounterType.DAMA_REFUSAL)
    ).map((i) => i.id);

    const result = validateEncounterForExport(draft);
    expect(result.isValidForExport).toBe(false);
    expect(result.blockingErrors.some((e) => e.toLowerCase().includes('witness'))).toBe(true);
  });

  it('Red Pill: rejects invalid patient age, missing UHID, missing allergy detail, and zero red flags', () => {
    const draft = createInitialDraft(EncounterType.OPD_DISCHARGE, 'opd_dengue_watch');
    draft.patient.fullName = '';
    draft.patient.age = '199';
    draft.patient.uhid = '';
    draft.selectedRiskModifiers = ['allergy'];
    draft.allergyDetails = '';
    draft.checkedRedFlagIndices = [];

    const result = validateEncounterForExport(draft);
    expect(result.isValidForExport).toBe(false);
    expect(result.blockingErrors.length).toBeGreaterThanOrEqual(5);
  });
});
