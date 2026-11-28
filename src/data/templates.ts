import { OPD_TEMPLATES } from './opdTemplates';
import { PROCEDURE_DAMA_TEMPLATES } from './procedureDamaTemplates';
import { ClinicalTemplate, EncounterType } from '../types/clinical';

export const ALL_TEMPLATES: ClinicalTemplate[] = [
  ...OPD_TEMPLATES,
  ...PROCEDURE_DAMA_TEMPLATES,
];

export function getTemplatesByEncounterType(type: EncounterType): ClinicalTemplate[] {
  return ALL_TEMPLATES.filter((t) => t.encounterType === type);
}

export function getTemplateById(id: string): ClinicalTemplate | undefined {
  return ALL_TEMPLATES.find((t) => t.id === id);
}
