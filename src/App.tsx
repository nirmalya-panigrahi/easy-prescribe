import { useRef, useState } from 'react';
import { ArchiveVaultView } from './components/ArchiveVaultView';
import { HeaderNav, WorkspaceTab } from './components/HeaderNav';
import { VisualRxA4Sheet } from './components/VisualRxA4Sheet';
import { VisualRxPage } from './components/VisualRxPage';
import { useEncounterDraft } from './hooks/useEncounterDraft';
import { useEncryptedArchive } from './hooks/useEncryptedArchive';
import { useVisualRx } from './hooks/useVisualRx';
import { exportDualDocumentsToPdf } from './utils/pdfExport';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('visual_rx');
  const [isExporting, setIsExporting] = useState(false);
  const [showA4ExportSheet, setShowA4ExportSheet] = useState(false);
  const [exportStatusMessage, setExportStatusMessage] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const visualRxPadRef = useRef<HTMLDivElement | null>(null);
  const a4ExportRef = useRef<HTMLDivElement | null>(null);

  const {
    draft,
    currentTemplate,
    setEncounterType,
    selectTemplate,
    setLanguage,
    updatePatient,
    updateAttendant,
    updateClinician,
    toggleRiskModifier,
    toggleRedFlagIndex,
    togglePreProcedureCheck,
    toggleDisclosureCheck,
    addMedication,
    updateMedication,
    removeMedication,
    updateSignature,
    updateField,
    loadDraftFromRecord,
  } = useEncounterDraft();

  const {
    rxData,
    activeZone,
    hiddenZones,
    setActiveZone,
    hideZone,
    restoreAllZones,
    selectPreset,
    updateRxField,
    addExamBullet,
    updateExamBullet,
    removeExamBullet,
    updateDifferentialBranch,
    addDiagnosticOption,
    updateDiagnosticOption,
    removeDiagnosticOption,
    updateEducationBranch,
    addEducationBranch,
    removeEducationBranch,
  } = useVisualRx();

  const {
    vaultExists,
    isUnlocked,
    records,
    isBusy: archiveBusy,
    error: archiveError,
    unlockOrCreateVault,
    lockVault,
    saveFinalizedRecord,
    deleteRecord,
    purgeVault,
  } = useEncryptedArchive();

  const handleExportPdf = async () => {
    setExportStatusMessage(null);

    if (activeTab !== 'visual_rx') {
      setActiveTab('visual_rx');
      setExportStatusMessage({
        type: 'error',
        text: 'Switched to Visual Rx — click Export PDF once the sheet is visible.',
      });
      return;
    }

    setIsExporting(true);
    setShowA4ExportSheet(true);
    try {
      await new Promise<void>((resolve) => {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        } else {
          setTimeout(resolve, 0);
        }
      });

      const safeName = (draft.patient.fullName || 'patient')
        .trim()
        .replace(/[^a-zA-Z0-9_-]+/g, '_');
      const fileName = `EasyPrescribe_VisualRx_${safeName}_${rxData.visitDate}.pdf`;

      await exportDualDocumentsToPdf({
        clinicianElement: a4ExportRef.current ?? visualRxPadRef.current,
        patientElement: null,
        fileName,
        fitSinglePage: true,
      });

      setExportStatusMessage({
        type: 'success',
        text: `Prescription PDF downloaded (${fileName}).`,
      });
    } catch (err) {
      setExportStatusMessage({
        type: 'error',
        text:
          err instanceof Error
            ? `PDF export failed: ${err.message}. Use Print as a fallback.`
            : 'PDF export failed. Use Print as a fallback.',
      });
    } finally {
      setShowA4ExportSheet(false);
      setIsExporting(false);
    }
  };

  const handleSaveToArchive = async () => {
    await saveFinalizedRecord(draft);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setExportStatusMessage(null);
          setActiveTab(tab);
        }}
        language={draft.language}
        onSelectLanguage={setLanguage}
        onExportPdf={handleExportPdf}
        isExporting={isExporting}
        archiveCount={records.length}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6 space-y-4">
        {exportStatusMessage && (
          <div
            role="status"
            className={`no-print flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-xs font-medium ${
              exportStatusMessage.type === 'error'
                ? 'border-rose-300 bg-rose-50 text-rose-900'
                : 'border-teal-300 bg-teal-50 text-teal-900'
            }`}
          >
            <span>{exportStatusMessage.text}</span>
            <button
              type="button"
              onClick={() => setExportStatusMessage(null)}
              className="cursor-pointer font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {activeTab === 'visual_rx' && (
          <VisualRxPage
            draft={draft}
            currentTemplate={currentTemplate}
            rxData={rxData}
            activeZone={activeZone}
            hiddenZones={hiddenZones}
            padRef={visualRxPadRef}
            isArchiveUnlocked={isUnlocked}
            onSaveToArchive={handleSaveToArchive}
            onOpenArchiveTab={() => setActiveTab('archive')}
            onSelectZone={setActiveZone}
            onHideZone={hideZone}
            onRestoreAllZones={restoreAllZones}
            onSelectPreset={selectPreset}
            onSetEncounterType={setEncounterType}
            onSelectTemplate={selectTemplate}
            onSetLanguage={setLanguage}
            onUpdatePatient={updatePatient}
            onUpdateAttendant={updateAttendant}
            onUpdateClinician={updateClinician}
            onToggleRiskModifier={toggleRiskModifier}
            onToggleRedFlagIndex={toggleRedFlagIndex}
            onTogglePreProcedureCheck={togglePreProcedureCheck}
            onToggleDisclosureCheck={toggleDisclosureCheck}
            onUpdateSignature={updateSignature}
            onUpdateDraftField={updateField}
            onUpdateRxField={updateRxField}
            onAddExamBullet={addExamBullet}
            onUpdateExamBullet={updateExamBullet}
            onRemoveExamBullet={removeExamBullet}
            onUpdateDifferentialBranch={updateDifferentialBranch}
            onAddDiagnosticOption={addDiagnosticOption}
            onUpdateDiagnosticOption={updateDiagnosticOption}
            onRemoveDiagnosticOption={removeDiagnosticOption}
            onAddEducationBranch={addEducationBranch}
            onUpdateEducationBranch={updateEducationBranch}
            onRemoveEducationBranch={removeEducationBranch}
            onAddMedication={addMedication}
            onUpdateMedication={updateMedication}
            onRemoveMedication={removeMedication}
          />
        )}

        {activeTab === 'archive' && (
          <ArchiveVaultView
            vaultExists={vaultExists}
            isUnlocked={isUnlocked}
            records={records}
            isBusy={archiveBusy}
            error={archiveError}
            onUnlockOrCreate={unlockOrCreateVault}
            onLock={lockVault}
            onDeleteRecord={deleteRecord}
            onPurgeVault={purgeVault}
            onLoadRecordIntoEditor={(loadedDraft) => {
              loadDraftFromRecord(loadedDraft);
              setActiveTab('visual_rx');
            }}
          />
        )}
      </main>

      {showA4ExportSheet && (
        <div className="no-print fixed left-[-99999px] top-0 pointer-events-none bg-white">
          <VisualRxA4Sheet
            ref={a4ExportRef}
            draft={draft}
            rxData={rxData}
            hiddenZones={hiddenZones}
          />
        </div>
      )}

      <footer className="no-print border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Easy Prescribe · Visual Consultation &amp; Prescription Pad</span>
          <span>
            Verify clinical &amp; consent wording prior to live hospital deployment.
          </span>
        </div>
      </footer>
    </div>
  );
}
