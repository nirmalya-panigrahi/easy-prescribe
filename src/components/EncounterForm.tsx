import { AlertTriangle, CheckSquare, RotateCcw, Search, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { MANDATORY_CHECKLIST_ITEMS, RISK_MODIFIERS } from '../data/riskModifiers';
import { getTemplatesByEncounterType } from '../data/templates';
import {
  AttendantRelation,
  ClinicalTemplate,
  EncounterDraft,
  EncounterType,
  MedicationEntry,
  RegionalLanguage,
  SignatureBundle,
} from '../types/clinical';
import { MedicationBuilder } from './MedicationBuilder';
import { SignaturePad } from './SignaturePad';

interface EncounterFormProps {
  draft: EncounterDraft;
  currentTemplate?: ClinicalTemplate;
  onSetEncounterType: (type: EncounterType) => void;
  onSelectTemplate: (templateId: string) => void;
  onSetLanguage: (lang: RegionalLanguage) => void;
  onUpdatePatient: (patch: Partial<EncounterDraft['patient']>) => void;
  onUpdateAttendant: (patch: Partial<EncounterDraft['attendant']>) => void;
  onUpdateClinician: (patch: Partial<EncounterDraft['clinician']>) => void;
  onToggleRiskModifier: (id: string) => void;
  onToggleRedFlagIndex: (idx: number) => void;
  onToggleSpecificRiskIndex: (idx: number) => void;
  onTogglePreProcedureCheck: (id: string) => void;
  onToggleDisclosureCheck: (id: string) => void;
  onAddMedication: () => void;
  onUpdateMedication: (id: string, patch: Partial<MedicationEntry>) => void;
  onRemoveMedication: (id: string) => void;
  onUpdateSignature: (patch: Partial<SignatureBundle>) => void;
  onUpdateField: <
    K extends keyof Pick<
      EncounterDraft,
      'allergyDetails' | 'clinicalAssessmentNote' | 'customFollowUpDays'
    >
  >(
    key: K,
    val: EncounterDraft[K]
  ) => void;
  onLoadSample: (type: EncounterType) => void;
  onReset: () => void;
}

export function EncounterForm({
  draft,
  currentTemplate,
  onSetEncounterType,
  onSelectTemplate,
  onSetLanguage,
  onUpdatePatient,
  onUpdateAttendant,
  onUpdateClinician,
  onToggleRiskModifier,
  onToggleRedFlagIndex,
  onToggleSpecificRiskIndex,
  onTogglePreProcedureCheck,
  onToggleDisclosureCheck,
  onAddMedication,
  onUpdateMedication,
  onRemoveMedication,
  onUpdateSignature,
  onUpdateField,
  onLoadSample,
  onReset,
}: EncounterFormProps) {
  const [templateSearch, setTemplateSearch] = useState('');

  const templatesForType = useMemo(
    () => getTemplatesByEncounterType(draft.encounterType),
    [draft.encounterType]
  );

  const filteredTemplates = useMemo(() => {
    const q = templateSearch.trim().toLowerCase();
    if (!q) return templatesForType;
    return templatesForType.filter(
      (t) =>
        t.title.en.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.clinicalSummary.toLowerCase().includes(q)
    );
  }, [templatesForType, templateSearch]);

  const preProcedureChecks = useMemo(
    () =>
      MANDATORY_CHECKLIST_ITEMS.filter(
        (item) =>
          item.requiredForTypes.includes(draft.encounterType) &&
          item.category === 'pre_procedure'
      ),
    [draft.encounterType]
  );

  const legalDisclosureChecks = useMemo(
    () =>
      MANDATORY_CHECKLIST_ITEMS.filter(
        (item) =>
          item.requiredForTypes.includes(draft.encounterType) &&
          (item.category === 'legal_disclosure' || item.category === 'dama_capacity')
      ),
    [draft.encounterType]
  );

  const isHighRiskEncounter =
    draft.encounterType === EncounterType.PROCEDURE_CONSENT ||
    draft.encounterType === EncounterType.DAMA_REFUSAL;

  return (
    <div className="space-y-6">
      {/* Encounter Type & Quick Sample Bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              01. Encounter Mode &amp; Clinical Template
            </h2>
            <p className="text-xs text-slate-500">
              Single-entry workflow: all inputs sync simultaneously to both legal and patient sheets.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onLoadSample(draft.encounterType)}
              className="inline-flex min-h-[36px] cursor-pointer items-center rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              Fill Sample Case
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Encounter Segmented Switch */}
        <div
          role="group"
          aria-label="Encounter Type"
          className="grid grid-cols-1 gap-1.5 rounded-lg bg-slate-100 p-1 sm:grid-cols-3"
        >
          <button
            type="button"
            onClick={() => onSetEncounterType(EncounterType.OPD_DISCHARGE)}
            className={`min-h-[42px] cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              draft.encounterType === EncounterType.OPD_DISCHARGE
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Routine OPD Discharge
          </button>
          <button
            type="button"
            onClick={() => onSetEncounterType(EncounterType.PROCEDURE_CONSENT)}
            className={`min-h-[42px] cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              draft.encounterType === EncounterType.PROCEDURE_CONSENT
                ? 'bg-white text-amber-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Procedure Consent
          </button>
          <button
            type="button"
            onClick={() => onSetEncounterType(EncounterType.DAMA_REFUSAL)}
            className={`min-h-[42px] cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              draft.encounterType === EncounterType.DAMA_REFUSAL
                ? 'bg-white text-rose-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            High-Risk Refusal / DAMA
          </button>
        </div>

        {/* Search + Template Selector + Language */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label htmlFor="template-search" className="block text-xs font-medium text-slate-700 mb-1">
              Filter Templates ({templatesForType.length})
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="template-search"
                type="text"
                value={templateSearch}
                onChange={(e) => setTemplateSearch(e.target.value)}
                placeholder="Search condition or procedure..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-5">
            <label htmlFor="template-select" className="block text-xs font-medium text-slate-700 mb-1">
              Condition / Procedure Template
            </label>
            <select
              id="template-select"
              value={draft.templateId}
              onChange={(e) => onSelectTemplate(e.target.value)}
              className="w-full min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              {filteredTemplates.length === 0 ? (
                <option value={draft.templateId}>No matching template</option>
              ) : (
                filteredTemplates.map((t) => (
                  <option key={t.id} value={t.id}>
                    [{t.category}] {t.title.en}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="language-select" className="block text-xs font-medium text-slate-700 mb-1">
              Patient Regional Language
            </label>
            <select
              id="language-select"
              value={draft.language}
              onChange={(e) => onSetLanguage(e.target.value as RegionalLanguage)}
              className="w-full min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-teal-900 focus:border-teal-700 focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.englishName} ({lang.nativeName})
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Patient, Attendant & Clinician Identifiers */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            02. Patient, Attendant &amp; Clinician Identifiers
          </h2>
          <p className="text-xs text-slate-500">
            Required identifiers establish legal traceability and signatory attribution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label htmlFor="patient-name" className="block text-xs font-medium text-slate-700 mb-1">
              Patient Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="patient-name"
              type="text"
              value={draft.patient.fullName}
              onChange={(e) => onUpdatePatient({ fullName: e.target.value })}
              placeholder="e.g., Ramesh Verma"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="patient-age" className="block text-xs font-medium text-slate-700 mb-1">
              Age (yrs) <span className="text-rose-600">*</span>
            </label>
            <input
              id="patient-age"
              type="number"
              min={0}
              max={125}
              value={draft.patient.age}
              onChange={(e) => onUpdatePatient({ age: e.target.value })}
              placeholder="34"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="patient-sex" className="block text-xs font-medium text-slate-700 mb-1">
              Sex
            </label>
            <select
              id="patient-sex"
              value={draft.patient.sex}
              onChange={(e) =>
                onUpdatePatient({ sex: e.target.value as 'Male' | 'Female' | 'Other' })
              }
              className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="patient-uhid" className="block text-xs font-medium text-slate-700 mb-1">
              UHID / OPD Reg No. <span className="text-rose-600">*</span>
            </label>
            <input
              id="patient-uhid"
              type="text"
              value={draft.patient.uhid}
              onChange={(e) => onUpdatePatient({ uhid: e.target.value })}
              placeholder="UHID-2026-001"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label htmlFor="attendant-name" className="block text-xs font-medium text-slate-700 mb-1">
              Attendant / Next-of-Kin Name {isHighRiskEncounter && <span className="text-rose-600">*</span>}
            </label>
            <input
              id="attendant-name"
              type="text"
              value={draft.attendant.name}
              onChange={(e) => onUpdateAttendant({ name: e.target.value })}
              placeholder="Accompanying family member"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="attendant-relation" className="block text-xs font-medium text-slate-700 mb-1">
              Relationship
            </label>
            <select
              id="attendant-relation"
              value={draft.attendant.relationship}
              onChange={(e) =>
                onUpdateAttendant({ relationship: e.target.value as AttendantRelation })
              }
              className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              {Object.values(AttendantRelation).map((rel) => (
                <option key={rel} value={rel}>
                  {rel}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="patient-phone" className="block text-xs font-medium text-slate-700 mb-1">
              Contact Phone
            </label>
            <input
              id="patient-phone"
              type="tel"
              value={draft.patient.phone}
              onChange={(e) => onUpdatePatient({ phone: e.target.value })}
              placeholder="+91 98..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="witness-name" className="block text-xs font-medium text-slate-700 mb-1">
              Witness Name {draft.encounterType === EncounterType.DAMA_REFUSAL && <span className="text-rose-600">*</span>}
            </label>
            <input
              id="witness-name"
              type="text"
              value={draft.attendant.witnessName}
              onChange={(e) => onUpdateAttendant({ witnessName: e.target.value })}
              placeholder="Nurse / Attendant witness"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label htmlFor="doctor-name" className="block text-xs font-medium text-slate-700 mb-1">
              Attending Doctor <span className="text-rose-600">*</span>
            </label>
            <input
              id="doctor-name"
              type="text"
              value={draft.clinician.doctorName}
              onChange={(e) => onUpdateClinician({ doctorName: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-4">
            <label htmlFor="nmc-reg" className="block text-xs font-medium text-slate-700 mb-1">
              NMC / State Council Reg No. <span className="text-rose-600">*</span>
            </label>
            <input
              id="nmc-reg"
              type="text"
              value={draft.clinician.nmcRegNumber}
              onChange={(e) => onUpdateClinician({ nmcRegNumber: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-4">
            <label htmlFor="facility-name" className="block text-xs font-medium text-slate-700 mb-1">
              Clinic / Hospital Name
            </label>
            <input
              id="facility-name"
              type="text"
              value={draft.clinician.facilityName}
              onChange={(e) => onUpdateClinician({ facilityName: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Risk Modifiers & Clinical Assessment */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            03. Patient-Specific Risk Modifiers &amp; Clinical Note
          </h2>
          <p className="text-xs text-slate-500">
            Checked risks inject legal justification into the doctor note and clear warnings into the patient sheet.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {RISK_MODIFIERS.map((rm) => {
            const checked = draft.selectedRiskModifiers.includes(rm.id);
            return (
              <label
                key={rm.id}
                className={`flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 transition-colors ${
                  checked
                    ? 'border-amber-500 bg-amber-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleRiskModifier(rm.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                />
                <span className="text-xs font-medium text-slate-800 leading-snug">
                  {rm.label.en}
                </span>
              </label>
            );
          })}
        </div>

        {draft.selectedRiskModifiers.includes('allergy') && (
          <div>
            <label htmlFor="allergy-details" className="block text-xs font-semibold text-rose-800 mb-1">
              Specify Allergen &amp; Reaction Type <span className="text-rose-600">*</span>
            </label>
            <input
              id="allergy-details"
              type="text"
              value={draft.allergyDetails}
              onChange={(e) => onUpdateField('allergyDetails', e.target.value)}
              placeholder="e.g., Penicillin (urticaria), Lignocaine, Contrast dye"
              className="w-full rounded-lg border border-rose-300 bg-rose-50/40 px-3 py-2 text-sm text-slate-900 focus:border-rose-600 focus:outline-none"
            />
          </div>
        )}

        <div>
          <label htmlFor="clinical-assessment" className="block text-xs font-medium text-slate-700 mb-1">
            Clinical Assessment / Vitals / Findings (Doctor Record)
          </label>
          <textarea
            id="clinical-assessment"
            rows={3}
            value={draft.clinicalAssessmentNote}
            onChange={(e) => onUpdateField('clinicalAssessmentNote', e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
          />
        </div>
      </section>

      {/* Mandatory Friction Checklists for Procedure Consent & DAMA */}
      {isHighRiskEncounter && (
        <section className="rounded-xl border border-amber-300 bg-amber-50/50 p-4 sm:p-5 space-y-5">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                04. Mandatory Medico-Legal Verification &amp; Friction Gate
              </h2>
              <p className="text-xs text-slate-700">
                High-risk encounter: all mandatory verification and disclosure checkboxes must be
                explicitly confirmed before PDF export is unlocked.
              </p>
            </div>
          </div>

          {preProcedureChecks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Pre-Procedure Safety Checks
              </h3>
              {currentTemplate?.preProcedureChecks &&
                currentTemplate.preProcedureChecks.length > 0 && (
                  <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1 pb-1">
                    {currentTemplate.preProcedureChecks.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              <div className="space-y-2">
                {preProcedureChecks.map((check) => {
                  const checked = draft.checkedPreProcedureIds.includes(check.id);
                  return (
                    <label
                      key={check.id}
                      className={`flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-lg border p-3 transition-colors ${
                        checked
                          ? 'border-teal-600 bg-white'
                          : 'border-amber-200 bg-white/90 hover:bg-white'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onTogglePreProcedureCheck(check.id)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700"
                      />
                      <span className="text-xs font-medium text-slate-900">{check.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {legalDisclosureChecks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                {draft.encounterType === EncounterType.DAMA_REFUSAL
                  ? 'DAMA Capacity & Grave Risk Disclosures'
                  : 'Informed Consent Legal Disclosures'}
              </h3>
              <div className="space-y-2">
                {legalDisclosureChecks.map((check) => {
                  const checked = draft.checkedDisclosureIds.includes(check.id);
                  return (
                    <label
                      key={check.id}
                      className={`flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-lg border p-3 transition-colors ${
                        checked
                          ? 'border-teal-600 bg-white'
                          : 'border-amber-200 bg-white/90 hover:bg-white'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleDisclosureCheck(check.id)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700"
                      />
                      <span className="text-xs font-medium text-slate-900">{check.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {currentTemplate?.specificRisks && currentTemplate.specificRisks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Condition / Procedure-Specific Complications Explained
              </h3>
              <div className="space-y-2">
                {currentTemplate.specificRisks.map((risk, idx) => {
                  const checked = draft.checkedSpecificRiskIndices.includes(idx);
                  return (
                    <label
                      key={risk.en}
                      className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-3"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleSpecificRiskIndex(idx)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700"
                      />
                      <span className="text-xs text-slate-800">{risk.en}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Red-Flag Checklist & Medication Regimen */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            {isHighRiskEncounter ? '05.' : '04.'} Emergency Red Flags, Medications &amp; Follow-Up
          </h2>
          <p className="text-xs text-slate-500">
            Selected red flags populate both the clinician safety-net record and the bold bilingual warning box.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Emergency Red-Flag Symptoms Explained</span>
          </h3>
          {currentTemplate?.redFlags.map((rf, idx) => {
            const checked = draft.checkedRedFlagIndices.includes(idx);
            return (
              <label
                key={rf.en}
                className={`flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 ${
                  checked ? 'border-rose-300 bg-rose-50/50' : 'border-slate-200 bg-white'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleRedFlagIndex(idx)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-rose-700"
                />
                <span className="text-xs font-medium text-slate-800">{rf.en}</span>
              </label>
            );
          })}
        </div>

        <div className="border-t border-slate-100 pt-4">
          <MedicationBuilder
            medications={draft.medications}
            onAdd={onAddMedication}
            onUpdate={onUpdateMedication}
            onRemove={onRemoveMedication}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label htmlFor="followup-days" className="block text-xs font-medium text-slate-700 mb-1">
              Custom Follow-up (Days, optional)
            </label>
            <input
              id="followup-days"
              type="text"
              value={draft.customFollowUpDays}
              onChange={(e) => onUpdateField('customFollowUpDays', e.target.value)}
              placeholder="e.g., 2"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-8">
            <label htmlFor="emergency-phone" className="block text-xs font-medium text-slate-700 mb-1">
              24x7 Casualty / Emergency Contact Number
            </label>
            <input
              id="emergency-phone"
              type="text"
              value={draft.clinician.emergencyPhone}
              onChange={(e) => onUpdateClinician({ emergencyPhone: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Signatures & Physical Upload */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-4 w-4 text-teal-700" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900">
            {isHighRiskEncounter ? '06.' : '05.'} Signatures &amp; Physical Sheet Audit Capture
          </h2>
        </div>
        <SignaturePad
          signatures={draft.signatures}
          showWitness={isHighRiskEncounter}
          onUpdateSignature={onUpdateSignature}
        />
      </section>
    </div>
  );
}
