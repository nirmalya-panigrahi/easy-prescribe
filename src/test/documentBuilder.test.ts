import { describe, expect, it } from 'vitest';
import { OPD_TEMPLATES } from '../data/opdTemplates';
import { PROCEDURE_DAMA_TEMPLATES } from '../data/procedureDamaTemplates';
import { ALL_TEMPLATES } from '../data/templates';
import { createInitialDraft } from '../hooks/useEncounterDraft';
import { EncounterType, RegionalLanguage } from '../types/clinical';
import { buildDualDocuments } from '../utils/documentBuilder';
import { formatWhatsAppSummary } from '../utils/whatsappShare';

describe('Clinical Templates & Dual-Document Builder', () => {
  it('provides 15 OPD discharge templates and 10 procedure/DAMA templates', () => {
    expect(OPD_TEMPLATES).toHaveLength(15);
    expect(PROCEDURE_DAMA_TEMPLATES).toHaveLength(10);
    expect(ALL_TEMPLATES).toHaveLength(25);
  });

  it('ensures every template contains non-empty bilingual text across en, hi, kn, ta, mr', () => {
    const langs: RegionalLanguage[] = [
      RegionalLanguage.HINDI,
      RegionalLanguage.KANNADA,
      RegionalLanguage.TAMIL,
      RegionalLanguage.MARATHI,
    ];

    for (const template of ALL_TEMPLATES) {
      expect(template.title.en.trim().length).toBeGreaterThan(0);
      expect(template.redFlags.length).toBeGreaterThan(0);

      for (const lang of langs) {
        expect(template.title[lang].trim().length).toBeGreaterThan(0);
        expect(template.followUpInstruction[lang].trim().length).toBeGreaterThan(0);
        for (const rf of template.redFlags) {
          expect(rf[lang].trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('synchronizes single-entry risk modifiers and medications into both Clinician and Patient outputs', () => {
    const draft = createInitialDraft(EncounterType.OPD_DISCHARGE, 'opd_dengue_watch');
    draft.language = RegionalLanguage.KANNADA;
    draft.patient.fullName = 'Meena Kumari';
    draft.patient.age = '41';
    draft.patient.uhid = 'UHID-551';
    draft.selectedRiskModifiers = ['anticoagulants', 'allergy'];
    draft.allergyDetails = 'Sulfa drugs';

    const { clinicianDoc, patientDoc } = buildDualDocuments(
      draft,
      new Date('2026-11-27T12:00:00Z')
    );

    expect(clinicianDoc.riskModifierAudit).toHaveLength(2);
    expect(clinicianDoc.riskModifierAudit[1].label).toContain('Sulfa drugs');
    expect(patientDoc.risksExplained.some((r) => r.regional.includes('Sulfa drugs'))).toBe(true);
    expect(patientDoc.redFlags.every((rf) => rf.regional.length > 0)).toBe(true);

    const whatsappText = formatWhatsAppSummary(patientDoc, 'SM-2026-XYZ');
    expect(whatsappText).toContain('Meena Kumari');
    expect(whatsappText).toContain('ಡೆಂಗ್ಯೂ');
  });
});
