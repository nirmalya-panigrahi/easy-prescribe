import { Eye, EyeOff, Printer, RotateCcw, ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';
import { VISUAL_RX_PRESETS } from '../data/visualRxPresets';
import {
  ClinicalTemplate,
  EncounterDraft,
  EncounterType,
  MedicationEntry,
  RegionalLanguage,
  SignatureBundle,
} from '../types/clinical';
import {
  DiagnosticOptionRow,
  DifferentialBranch,
  EducationBranchItem,
  VisualRxData,
  VisualRxZoneId,
} from '../types/visualRx';
import { VisualRxPad } from './VisualRxPad';
import { VisualRxZoneModal } from './VisualRxZoneModal';

interface VisualRxPageProps {
  draft: EncounterDraft;
  currentTemplate?: ClinicalTemplate;
  rxData: VisualRxData;
  activeZone: VisualRxZoneId | null;
  hiddenZones: VisualRxZoneId[];
  padRef: React.RefObject<HTMLDivElement | null>;
  isArchiveUnlocked: boolean;
  onSaveToArchive: () => Promise<void>;
  onOpenArchiveTab: () => void;
  onSelectZone: (zone: VisualRxZoneId | null) => void;
  onHideZone: (zone: VisualRxZoneId) => void;
  onRestoreAllZones: () => void;
  onSelectPreset: (presetId: string) => void;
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

export function VisualRxPage({
  draft,
  currentTemplate,
  rxData,
  activeZone,
  hiddenZones,
  padRef,
  isArchiveUnlocked,
  onSaveToArchive,
  onOpenArchiveTab,
  onSelectZone,
  onHideZone,
  onRestoreAllZones,
  onSelectPreset,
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
}: VisualRxPageProps) {
  const [showReferencePad, setShowReferencePad] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const handleSaveClick = async () => {
    setSaveMessage(null);
    if (!isArchiveUnlocked) {
      onOpenArchiveTab();
      return;
    }
    try {
      await onSaveToArchive();
      setSaveMessage('Saved to encrypted archive.');
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : 'Could not save record.');
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      {/* Minimal Prescription Bar (no duplicate Export PDF) */}
      <div className="no-print rounded-xl border border-slate-200 bg-white px-4 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-sm font-bold text-slate-900">
            Visual Prescription Sheet
          </h1>
          <p className="text-xs text-slate-500">
            Tap or click any section to edit details, or remove sections you do not need.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Visual Prescription Preset"
            value={rxData.presetId}
            onChange={(e) => onSelectPreset(e.target.value)}
            className="min-h-[44px] lg:min-h-[38px] w-full sm:w-auto rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm lg:text-xs font-semibold text-slate-900 focus:border-teal-700 focus:outline-none"
          >
            {VISUAL_RX_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </select>

          {hiddenZones.length > 0 && (
            <button
              type="button"
              onClick={onRestoreAllZones}
              className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restore ({hiddenZones.length})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowReferencePad((prev) => !prev)}
            className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
          >
            {showReferencePad ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hide Reference</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reference Pad</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSaveClick}
            className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span>{isArchiveUnlocked ? 'Save Record' : 'Archive Setup'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="no-print rounded-lg border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-medium text-teal-900">
          {saveMessage}
        </div>
      )}

      {/* Optional Reference Image Drawer */}
      {showReferencePad && (
        <div className="no-print rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Reference Prescription Pad Layout
            </h2>
            <button
              type="button"
              onClick={() => setShowReferencePad(false)}
              className="text-xs font-semibold text-slate-600 hover:underline cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="flex justify-center rounded-lg border border-slate-200 bg-slate-50 p-2">
            <img
              src="/assets/aistudio/image_5de95701.png"
              alt="Sample structured handwritten clinical prescription pad"
              className="max-h-80 rounded object-contain"
            />
          </div>
        </div>
      )}

      {/* Centered Single Visual Prescription Pad */}
      <div ref={padRef} className="print-only-container">
        <VisualRxPad
          draft={draft}
          rxData={rxData}
          activeZone={activeZone}
          hiddenZones={hiddenZones}
          onSelectZone={(zone) => onSelectZone(zone)}
          onHideZone={onHideZone}
        />
      </div>

      {/* Modal Box Opening on Zone Click */}
      <VisualRxZoneModal
        activeZone={activeZone}
        onClose={() => onSelectZone(null)}
        onSelectZone={(zone) => onSelectZone(zone)}
        draft={draft}
        currentTemplate={currentTemplate}
        rxData={rxData}
        onSetEncounterType={onSetEncounterType}
        onSelectTemplate={onSelectTemplate}
        onSetLanguage={onSetLanguage}
        onUpdatePatient={onUpdatePatient}
        onUpdateAttendant={onUpdateAttendant}
        onUpdateClinician={onUpdateClinician}
        onToggleRiskModifier={onToggleRiskModifier}
        onToggleRedFlagIndex={onToggleRedFlagIndex}
        onTogglePreProcedureCheck={onTogglePreProcedureCheck}
        onToggleDisclosureCheck={onToggleDisclosureCheck}
        onUpdateSignature={onUpdateSignature}
        onUpdateDraftField={onUpdateDraftField}
        onUpdateRxField={onUpdateRxField}
        onAddExamBullet={onAddExamBullet}
        onUpdateExamBullet={onUpdateExamBullet}
        onRemoveExamBullet={onRemoveExamBullet}
        onUpdateDifferentialBranch={onUpdateDifferentialBranch}
        onAddDiagnosticOption={onAddDiagnosticOption}
        onUpdateDiagnosticOption={onUpdateDiagnosticOption}
        onRemoveDiagnosticOption={onRemoveDiagnosticOption}
        onAddEducationBranch={onAddEducationBranch}
        onUpdateEducationBranch={onUpdateEducationBranch}
        onRemoveEducationBranch={onRemoveEducationBranch}
        onAddMedication={onAddMedication}
        onUpdateMedication={onUpdateMedication}
        onRemoveMedication={onRemoveMedication}
      />
    </div>
  );
}
