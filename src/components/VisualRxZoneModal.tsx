import { ArrowRight, Plus, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { MANDATORY_CHECKLIST_ITEMS, RISK_MODIFIERS } from '../data/riskModifiers';
import { getTemplatesByEncounterType } from '../data/templates';
import { VISUAL_RX_ZONES } from '../data/visualRxPresets';
import {
  AttendantRelation,
  ClinicalTemplate,
  EncounterDraft,
  EncounterType,
  MedicationEntry,
  RegionalLanguage,
  SignatureBundle,
} from '../types/clinical';
import {
  AnatomicalDiagramType,
  DiagnosticOptionRow,
  DifferentialBranch,
  EducationBranchItem,
  VisualRxData,
  VisualRxZoneId,
} from '../types/visualRx';
import { CollapsibleBox } from './CollapsibleBox';
import { MedicationBuilder } from './MedicationBuilder';
import { SignaturePad } from './SignaturePad';
import { VisualRxCanvas } from './VisualRxCanvas';

interface VisualRxZoneModalProps {
  activeZone: VisualRxZoneId | null;
  onClose: () => void;
  onSelectZone: (zone: VisualRxZoneId) => void;
  draft: EncounterDraft;
  currentTemplate?: ClinicalTemplate;
  rxData: VisualRxData;
  onSetEncounterType: (type: EncounterType) => void;
  onSelectTemplate: (templateId: string) => void;
  onSetLanguage: (lang: RegionalLanguage) => void;
  onUpdatePatient: (patch: Partial<EncounterDraft['patient']>) => void;
  onUpdateAttendant: (patch: Partial<EncounterDraft['attendant']>) => void;
  onUpdateClinician: (patch: Partial<EncounterDraft['clinician']>) => void;
  onToggleRiskModifier: (id: string) => void;
  onToggleRedFlagIndex: (idx: number) => void;
  onTogglePreProcedureCheck: (id: string) => void;
  onToggleDisclosureCheck: (id: string) => void;
  onUpdateSignature: (patch: Partial<SignatureBundle>) => void;
  onUpdateDraftField: <
    K extends keyof Pick<EncounterDraft, 'allergyDetails' | 'clinicalAssessmentNote' | 'customFollowUpDays'>
  >(
    key: K,
    val: EncounterDraft[K]
  ) => void;
  onUpdateRxField: <K extends keyof VisualRxData>(field: K, val: VisualRxData[K]) => void;
  onAddExamBullet: () => void;
  onUpdateExamBullet: (idx: number, val: string) => void;
  onRemoveExamBullet: (idx: number) => void;
  onUpdateDifferentialBranch: (id: string, patch: Partial<DifferentialBranch>) => void;
  onAddDiagnosticOption: () => void;
  onUpdateDiagnosticOption: (id: string, patch: Partial<DiagnosticOptionRow>) => void;
  onRemoveDiagnosticOption: (id: string) => void;
  onAddEducationBranch: () => void;
  onUpdateEducationBranch: (id: string, patch: Partial<EducationBranchItem>) => void;
  onRemoveEducationBranch: (id: string) => void;
  onAddMedication: () => void;
  onUpdateMedication: (id: string, patch: Partial<MedicationEntry>) => void;
  onRemoveMedication: (id: string) => void;
}

export function VisualRxZoneModal({
  activeZone,
  onClose,
  onSelectZone,
  draft,
  currentTemplate,
  rxData,
  onSetEncounterType,
  onSelectTemplate,
  onSetLanguage,
  onUpdatePatient,
  onUpdateAttendant,
  onUpdateClinician,
  onToggleRiskModifier,
  onToggleRedFlagIndex,
  onTogglePreProcedureCheck,
  onToggleDisclosureCheck,
  onUpdateSignature,
  onUpdateDraftField,
  onUpdateRxField,
  onAddExamBullet,
  onUpdateExamBullet,
  onRemoveExamBullet,
  onUpdateDifferentialBranch,
  onAddDiagnosticOption,
  onUpdateDiagnosticOption,
  onRemoveDiagnosticOption,
  onAddEducationBranch,
  onUpdateEducationBranch,
  onRemoveEducationBranch,
  onAddMedication,
  onUpdateMedication,
  onRemoveMedication,
}: VisualRxZoneModalProps) {
  useEffect(() => {
    if (!activeZone) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeZone, onClose]);

  if (!activeZone) return null;

  const zoneIndex = VISUAL_RX_ZONES.findIndex((z) => z.id === activeZone);
  const activeMeta = VISUAL_RX_ZONES[zoneIndex] ?? VISUAL_RX_ZONES[0];
  const nextZone = VISUAL_RX_ZONES[(zoneIndex + 1) % VISUAL_RX_ZONES.length];

  const templatesForType = getTemplatesByEncounterType(draft.encounterType);
  const preChecks = MANDATORY_CHECKLIST_ITEMS.filter(
    (i) => i.requiredForTypes.includes(draft.encounterType) && i.category === 'pre_procedure'
  );
  const disclosureChecks = MANDATORY_CHECKLIST_ITEMS.filter(
    (i) =>
      i.requiredForTypes.includes(draft.encounterType) &&
      (i.category === 'legal_disclosure' || i.category === 'dama_capacity')
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 md:items-center md:p-6 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="zone-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90dvh] w-full max-w-2xl lg:max-w-3xl flex-col overflow-hidden rounded-t-2xl md:rounded-xl border border-slate-200 bg-white shadow-xl pb-safe">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="zone-modal-title" className="text-base font-bold text-slate-900">
              {activeMeta.title}
            </h2>
            <p className="text-xs text-slate-500">{activeMeta.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close section editor"
            className="inline-flex min-h-[44px] min-w-[44px] lg:min-h-[38px] lg:min-w-[38px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
          {/* ZONE 1: Letterhead */}
          {activeZone === 'letterhead' && (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-doctor" className="block text-xs font-medium text-slate-700 mb-1">
                    Clinician Name
                  </label>
                  <input
                    id="modal-doctor"
                    type="text"
                    value={draft.clinician.doctorName}
                    onChange={(e) => onUpdateClinician({ doctorName: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="modal-facility" className="block text-xs font-medium text-slate-700 mb-1">
                    Hospital / Clinic Name
                  </label>
                  <input
                    id="modal-facility"
                    type="text"
                    value={draft.clinician.facilityName}
                    onChange={(e) => onUpdateClinician({ facilityName: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
              </div>

              <CollapsibleBox
                title="Customize Credentials, Suite Address & Helpline"
                hint="Qualification, room address, and emergency phone"
              >
                <div className="space-y-3">
                  <div>
                    <label htmlFor="modal-qual" className="block text-xs font-medium text-slate-700 mb-1">
                      Qualifications / Specialty
                    </label>
                    <input
                      id="modal-qual"
                      type="text"
                      value={draft.clinician.qualification}
                      onChange={(e) => onUpdateClinician({ qualification: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base lg:text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-address" className="block text-xs font-medium text-slate-700 mb-1">
                      Suite / Clinic Address
                    </label>
                    <input
                      id="modal-address"
                      type="text"
                      value={rxData.facilityAddress}
                      onChange={(e) => onUpdateRxField('facilityAddress', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base lg:text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-phone" className="block text-xs font-medium text-slate-700 mb-1">
                      Telephone / Emergency Helpline
                    </label>
                    <input
                      id="modal-phone"
                      type="text"
                      value={draft.clinician.emergencyPhone}
                      onChange={(e) => onUpdateClinician({ emergencyPhone: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums"
                    />
                  </div>
                </div>
              </CollapsibleBox>
            </>
          )}

          {/* ZONE 2: Patient Strip & Chief Concern */}
          {activeZone === 'demographics' && (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label htmlFor="modal-pt-name" className="block text-xs font-medium text-slate-700 mb-1">
                    Patient Name
                  </label>
                  <input
                    id="modal-pt-name"
                    type="text"
                    value={draft.patient.fullName}
                    onChange={(e) => onUpdatePatient({ fullName: e.target.value })}
                    placeholder="e.g., Ma. Teresa"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="modal-pt-age" className="block text-xs font-medium text-slate-700 mb-1">
                    Age
                  </label>
                  <input
                    id="modal-pt-age"
                    type="number"
                    min={0}
                    max={125}
                    value={draft.patient.age}
                    onChange={(e) => onUpdatePatient({ age: e.target.value })}
                    placeholder="56"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="modal-pt-sex" className="block text-xs font-medium text-slate-700 mb-1">
                    Sex
                  </label>
                  <select
                    id="modal-pt-sex"
                    value={draft.patient.sex}
                    onChange={(e) =>
                      onUpdatePatient({ sex: e.target.value as 'Male' | 'Female' | 'Other' })
                    }
                    className="w-full min-h-[44px] lg:min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-base lg:text-sm"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="modal-concern" className="block text-xs font-medium text-slate-700 mb-1">
                  Chief Concern &amp; Duration
                </label>
                <textarea
                  id="modal-concern"
                  rows={2}
                  value={rxData.chiefConcern}
                  onChange={(e) => onUpdateRxField('chiefConcern', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>

              <CollapsibleBox
                title="More Identifiers, Attendant & Bilingual Handout Language"
                hint="UHID, visit date, attendant name, and Hindi/Kannada/Tamil/Marathi"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="modal-uhid" className="block text-xs font-medium text-slate-700 mb-1">
                      UHID / OPD Reg No.
                    </label>
                    <input
                      id="modal-uhid"
                      type="text"
                      value={draft.patient.uhid}
                      onChange={(e) => onUpdatePatient({ uhid: e.target.value })}
                      placeholder="UHID-2026-001"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-date" className="block text-xs font-medium text-slate-700 mb-1">
                      Visit Date
                    </label>
                    <input
                      id="modal-date"
                      type="date"
                      value={rxData.visitDate}
                      onChange={(e) => onUpdateRxField('visitDate', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-attendant" className="block text-xs font-medium text-slate-700 mb-1">
                      Attendant Name
                    </label>
                    <input
                      id="modal-attendant"
                      type="text"
                      value={draft.attendant.name}
                      onChange={(e) => onUpdateAttendant({ name: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-relation" className="block text-xs font-medium text-slate-700 mb-1">
                      Relationship
                    </label>
                    <select
                      id="modal-relation"
                      value={draft.attendant.relationship}
                      onChange={(e) =>
                        onUpdateAttendant({ relationship: e.target.value as AttendantRelation })
                      }
                      className="w-full min-h-[44px] lg:min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-base lg:text-sm"
                    >
                      {Object.values(AttendantRelation).map((rel) => (
                        <option key={rel} value={rel}>
                          {rel}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="modal-lang" className="block text-xs font-medium text-slate-700 mb-1">
                      Patient Handout Regional Language
                    </label>
                    <select
                      id="modal-lang"
                      value={draft.language}
                      onChange={(e) => onSetLanguage(e.target.value as RegionalLanguage)}
                      className="w-full min-h-[44px] lg:min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base lg:text-sm font-medium text-teal-900"
                    >
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.code === RegionalLanguage.ENGLISH
                            ? 'English'
                            : `${lang.englishName} (${lang.nativeName})`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </CollapsibleBox>
            </>
          )}

          {/* ZONE 3: Physical Exam Sketch & Differential Tree */}
          {activeZone === 'exam_reasoning' && (
            <>
              <div>
                <label htmlFor="modal-impression" className="block text-xs font-medium text-slate-700 mb-1">
                  Primary Clinical Impression
                </label>
                <input
                  id="modal-impression"
                  type="text"
                  value={rxData.primaryImpression}
                  onChange={(e) => onUpdateRxField('primaryImpression', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-teal-700 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">
                    Physical Exam Findings
                  </span>
                  <button
                    type="button"
                    onClick={onAddExamBullet}
                    className="inline-flex min-h-[44px] lg:min-h-[34px] cursor-pointer items-center gap-1 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Finding</span>
                  </button>
                </div>
                {rxData.examBullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => onUpdateExamBullet(idx, e.target.value)}
                      className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-base lg:text-xs text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveExamBullet(idx)}
                      aria-label={`Remove finding ${idx + 1}`}
                      className="inline-flex min-h-[44px] min-w-[44px] lg:min-h-[34px] lg:min-w-[34px] items-center justify-center rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4 lg:h-3.5 lg:w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>

              <div>
                <label htmlFor="modal-vitals" className="block text-xs font-medium text-slate-700 mb-1">
                  Vitals Summary
                </label>
                <input
                  id="modal-vitals"
                  type="text"
                  value={rxData.vitalsSummary}
                  onChange={(e) => onUpdateRxField('vitalsSummary', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900"
                />
              </div>

              <CollapsibleBox
                title="Customize Anatomical Diagram & Freehand Sketch"
                hint="Switch neck, chest, abdomen, limb SVG or draw directly"
              >
                <div className="space-y-3">
                  <div>
                    <label htmlFor="modal-diagram-type" className="block text-xs font-medium text-slate-700 mb-1">
                      Anatomical Diagram Template
                    </label>
                    <select
                      id="modal-diagram-type"
                      value={rxData.diagramType}
                      onChange={(e) =>
                        onUpdateRxField('diagramType', e.target.value as AnatomicalDiagramType)
                      }
                      className="w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="neck_thyroid">Neck &amp; Thyroid Gland</option>
                      <option value="chest_thorax">Thorax / Heart &amp; Lungs</option>
                      <option value="abdomen">Abdomen (4 Quadrants)</option>
                      <option value="limb_joint">Limb / Joint</option>
                      <option value="freehand_only">Blank Freehand Sketch</option>
                    </select>
                  </div>
                  <VisualRxCanvas
                    diagramType={rxData.diagramType}
                    sketchDataUrl={rxData.sketchDataUrl}
                    onChangeSketch={(url) => onUpdateRxField('sketchDataUrl', url)}
                    interactive={true}
                  />
                </div>
              </CollapsibleBox>

              <CollapsibleBox
                title="Customize Differential Branching & Takeaway"
                hint="Edit the visual Cancer vs Not Cancer / differential nodes"
              >
                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {rxData.differentialBranches.map((branch) => (
                      <div key={branch.id} className="rounded-lg border border-slate-200 p-2 space-y-1.5">
                        <input
                          type="text"
                          value={branch.label}
                          onChange={(e) =>
                            onUpdateDifferentialBranch(branch.id, { label: e.target.value })
                          }
                          className="w-full rounded border border-slate-300 px-2 py-1 text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={branch.probabilityNote}
                          onChange={(e) =>
                            onUpdateDifferentialBranch(branch.id, {
                              probabilityNote: e.target.value,
                            })
                          }
                          placeholder="Probability note"
                          className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="modal-conclusion" className="block text-xs font-medium text-slate-700 mb-1">
                      Reasoning Conclusion
                    </label>
                    <input
                      id="modal-conclusion"
                      type="text"
                      value={rxData.reasoningConclusion}
                      onChange={(e) => onUpdateRxField('reasoningConclusion', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                    />
                  </div>
                </div>
              </CollapsibleBox>
            </>
          )}

          {/* ZONE 4: Options Matrix & Medico-Legal Risk Modifiers */}
          {activeZone === 'options_matrix' && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Diagnostic / Treatment Options
                </span>
                <button
                  type="button"
                  onClick={onAddDiagnosticOption}
                  className="inline-flex min-h-[44px] lg:min-h-[34px] cursor-pointer items-center gap-1 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Option</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {rxData.diagnosticOptions.map((opt) => (
                  <div
                    key={opt.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={opt.optionName}
                        onChange={(e) =>
                          onUpdateDiagnosticOption(opt.id, { optionName: e.target.value })
                        }
                        className="flex-1 rounded border border-slate-300 bg-white px-2.5 py-2 text-base lg:text-xs font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => onRemoveDiagnosticOption(opt.id)}
                        aria-label={`Remove option ${opt.optionName}`}
                        className="inline-flex min-h-[44px] min-w-[44px] lg:min-h-[34px] lg:min-w-[34px] items-center justify-center rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4 lg:h-3.5 lg:w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={opt.benefit}
                        onChange={(e) =>
                          onUpdateDiagnosticOption(opt.id, { benefit: e.target.value })
                        }
                        placeholder="Benefit"
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      />
                      <input
                        type="text"
                        value={opt.risk}
                        onChange={(e) =>
                          onUpdateDiagnosticOption(opt.id, { risk: e.target.value })
                        }
                        placeholder="Risk"
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      />
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-teal-900">
                      <input
                        type="checkbox"
                        checked={opt.isRecommended}
                        onChange={(e) =>
                          onUpdateDiagnosticOption(opt.id, { isRecommended: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-teal-700"
                      />
                      <span>Recommended Option</span>
                    </label>
                  </div>
                ))}
              </div>

              <CollapsibleBox
                title="Customize Cost, Availability & Shared Decision Note"
                hint="Edit Cost / Availability columns and family preference text"
              >
                <div className="space-y-2.5">
                  {rxData.diagnosticOptions.map((opt) => (
                    <div key={opt.id} className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={opt.cost}
                        onChange={(e) =>
                          onUpdateDiagnosticOption(opt.id, { cost: e.target.value })
                        }
                        placeholder={`${opt.optionName} Cost`}
                        className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={opt.availability}
                        onChange={(e) =>
                          onUpdateDiagnosticOption(opt.id, { availability: e.target.value })
                        }
                        placeholder={`${opt.optionName} Availability`}
                        className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="modal-pref" className="block text-xs font-medium text-slate-700 mb-1">
                      Shared Decision Note
                    </label>
                    <input
                      id="modal-pref"
                      type="text"
                      value={rxData.patientPreferenceNote}
                      onChange={(e) => onUpdateRxField('patientPreferenceNote', e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </CollapsibleBox>

              <CollapsibleBox
                title="Patient Risk Modifiers & Procedure Consent / DAMA Mode"
                hint="Flag anticoagulants, allergies, diabetes, or switch consent/DAMA checklist"
              >
                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {RISK_MODIFIERS.map((rm) => {
                      const checked = draft.selectedRiskModifiers.includes(rm.id);
                      return (
                        <label
                          key={rm.id}
                          className="flex cursor-pointer items-start gap-2 rounded border border-slate-200 p-2 text-xs"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleRiskModifier(rm.id)}
                            className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-teal-700"
                          />
                          <span>{rm.label.en}</span>
                        </label>
                      );
                    })}
                  </div>
                  {draft.selectedRiskModifiers.includes('allergy') && (
                    <input
                      type="text"
                      value={draft.allergyDetails}
                      onChange={(e) => onUpdateDraftField('allergyDetails', e.target.value)}
                      placeholder="Specify allergen & reaction"
                      className="w-full rounded border border-rose-300 bg-rose-50/40 px-3 py-1.5 text-xs"
                    />
                  )}
                  <div className="border-t border-slate-200 pt-2 space-y-2">
                    <label htmlFor="modal-enc-type" className="block text-xs font-semibold text-slate-800">
                      Bilingual Handout Mode (for Consent / DAMA)
                    </label>
                    <select
                      id="modal-enc-type"
                      value={draft.encounterType}
                      onChange={(e) => onSetEncounterType(e.target.value as EncounterType)}
                      className="w-full min-h-[36px] rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                    >
                      <option value={EncounterType.OPD_DISCHARGE}>Routine OPD Discharge</option>
                      <option value={EncounterType.PROCEDURE_CONSENT}>Procedure Informed Consent</option>
                      <option value={EncounterType.DAMA_REFUSAL}>High-Risk Refusal / DAMA</option>
                    </select>
                    <select
                      value={draft.templateId}
                      onChange={(e) => onSelectTemplate(e.target.value)}
                      aria-label="Clinical Handout Template"
                      className="w-full min-h-[36px] rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {templatesForType.map((t) => (
                        <option key={t.id} value={t.id}>
                          [{t.category}] {t.title.en}
                        </option>
                      ))}
                    </select>

                    {preChecks.map((check) => (
                      <label key={check.id} className="flex items-start gap-2 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={draft.checkedPreProcedureIds.includes(check.id)}
                          onChange={() => onTogglePreProcedureCheck(check.id)}
                          className="mt-0.5 h-3.5 w-3.5"
                        />
                        <span>{check.label}</span>
                      </label>
                    ))}
                    {disclosureChecks.map((check) => (
                      <label key={check.id} className="flex items-start gap-2 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={draft.checkedDisclosureIds.includes(check.id)}
                          onChange={() => onToggleDisclosureCheck(check.id)}
                          className="mt-0.5 h-3.5 w-3.5"
                        />
                        <span>{check.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CollapsibleBox>
            </>
          )}

          {/* ZONE 5: Concept Map & Medications */}
          {activeZone === 'rx_education' && (
            <>
              <MedicationBuilder
                medications={draft.medications}
                onAdd={onAddMedication}
                onUpdate={onUpdateMedication}
                onRemove={onRemoveMedication}
              />

              <div>
                <label htmlFor="modal-rx-notes" className="block text-xs font-medium text-slate-700 mb-1">
                  Follow-Up &amp; Advice Note
                </label>
                <textarea
                  id="modal-rx-notes"
                  rows={2}
                  value={rxData.additionalRxNotes}
                  onChange={(e) => onUpdateRxField('additionalRxNotes', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                />
              </div>

              <CollapsibleBox
                title="Customize Disorder Concept Map"
                hint="Edit patient-friendly disease classification branches"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={rxData.educationTitle}
                      onChange={(e) => onUpdateRxField('educationTitle', e.target.value)}
                      aria-label="Visual Disorder Concept Map Title"
                      className="flex-1 rounded border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                    />
                    <button
                      type="button"
                      onClick={onAddEducationBranch}
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-300 px-2 py-1 text-xs font-medium"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      <span>Add Branch</span>
                    </button>
                  </div>
                  {rxData.educationBranches.map((ed) => (
                    <div key={ed.id} className="rounded border border-slate-200 p-2 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={ed.category}
                          onChange={(e) =>
                            onUpdateEducationBranch(ed.id, { category: e.target.value })
                          }
                          className="flex-1 rounded border border-slate-300 px-2 py-1 text-xs font-semibold"
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveEducationBranch(ed.id)}
                          aria-label={`Remove branch ${ed.category}`}
                          className="rounded p-1 text-slate-400 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={ed.subItems}
                        onChange={(e) =>
                          onUpdateEducationBranch(ed.id, { subItems: e.target.value })
                        }
                        className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                      />
                      <input
                        type="text"
                        value={ed.clinicalNote}
                        onChange={(e) =>
                          onUpdateEducationBranch(ed.id, { clinicalNote: e.target.value })
                        }
                        className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </CollapsibleBox>

              {currentTemplate && (
                <CollapsibleBox
                  title="Customize Bilingual Emergency Red Flags"
                  hint="Select warning signs printed on the patient handout"
                >
                  <div className="space-y-1.5">
                    {currentTemplate.redFlags.map((rf, idx) => (
                      <label key={rf.en} className="flex items-start gap-2 text-xs text-slate-800">
                        <input
                          type="checkbox"
                          checked={draft.checkedRedFlagIndices.includes(idx)}
                          onChange={() => onToggleRedFlagIndex(idx)}
                          className="mt-0.5 h-3.5 w-3.5"
                        />
                        <span>{rf.en}</span>
                      </label>
                    ))}
                  </div>
                </CollapsibleBox>
              )}
            </>
          )}

          {/* ZONE 6: Sign-Off & License */}
          {activeZone === 'signoff' && (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-sign-doc" className="block text-xs font-medium text-slate-700 mb-1">
                    Clinician Name
                  </label>
                  <input
                    id="modal-sign-doc"
                    type="text"
                    value={draft.clinician.doctorName}
                    onChange={(e) => onUpdateClinician({ doctorName: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base lg:text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="modal-sign-reg" className="block text-xs font-medium text-slate-700 mb-1">
                    NMC / State Council License #
                  </label>
                  <input
                    id="modal-sign-reg"
                    type="text"
                    value={draft.clinician.nmcRegNumber}
                    onChange={(e) => onUpdateClinician({ nmcRegNumber: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-base lg:text-xs text-slate-900"
                  />
                </div>
              </div>

              <CollapsibleBox
                title="Capture Digital Signatures & Wet-Ink Sheet Photo"
                hint="Stylus / mouse sign-off for clinician, patient, witness, or paper upload"
                defaultOpen={true}
              >
                <SignaturePad
                  signatures={draft.signatures}
                  showWitness={draft.encounterType !== EncounterType.OPD_DISCHARGE}
                  onUpdateSignature={onUpdateSignature}
                />
              </CollapsibleBox>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={() => onSelectZone(nextZone.id)}
            className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <span>Next: {nextZone.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center rounded-lg bg-teal-700 px-5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
