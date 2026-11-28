import {
  AlertCircle,
  Check,
  Copy,
  FileDown,
  Lock,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import React, { useState } from 'react';
import {
  ClinicianMedicoLegalDocument,
  EncounterDraft,
  PatientBilingualDocument,
  ValidationResult,
} from '../types/clinical';
import { formatWhatsAppSummary } from '../utils/whatsappShare';
import { ClinicianRecordView } from './ClinicianRecordView';
import { PatientBilingualSheet } from './PatientBilingualSheet';

type PreviewTab = 'patient' | 'clinician' | 'both';

interface DualPreviewPaneProps {
  draft: EncounterDraft;
  clinicianDoc: ClinicianMedicoLegalDocument;
  patientDoc: PatientBilingualDocument;
  validation: ValidationResult;
  clinicianRef: React.RefObject<HTMLDivElement | null>;
  patientRef: React.RefObject<HTMLDivElement | null>;
  isArchiveUnlocked: boolean;
  isExporting: boolean;
  lastSavedRecordId?: string;
  lastSavedHash?: string;
  onExportPdf: () => void;
  onSaveToArchive: () => Promise<void>;
  onOpenArchiveTab: () => void;
}

export function DualPreviewPane({
  draft,
  clinicianDoc,
  patientDoc,
  validation,
  clinicianRef,
  patientRef,
  isArchiveUnlocked,
  isExporting,
  lastSavedRecordId,
  lastSavedHash,
  onExportPdf,
  onSaveToArchive,
  onOpenArchiveTab,
}: DualPreviewPaneProps) {
  const [viewMode, setViewMode] = useState<PreviewTab>('both');
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const handleCopyWhatsApp = async () => {
    const summary = formatWhatsAppSummary(patientDoc, lastSavedRecordId || draft.id);
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedWhatsApp(true);
      setTimeout(() => setCopiedWhatsApp(false), 2500);
    } catch {
      setCopiedWhatsApp(false);
    }
  };

  const handleArchiveSave = async () => {
    setSaveFeedback(null);
    try {
      await onSaveToArchive();
      setSaveFeedback('Encrypted & archived locally with SHA-256 digest.');
    } catch (err) {
      setSaveFeedback(err instanceof Error ? err.message : 'Unable to save record.');
    }
  };

  return (
    <div className="space-y-4">
      {/* Control Toolbar & Validation Gate */}
      <div className="no-print rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Document Preview Mode"
            className="inline-flex rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('both')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'both'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Both Documents
            </button>
            <button
              type="button"
              onClick={() => setViewMode('clinician')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'clinician'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Clinician Legal Note
            </button>
            <button
              type="button"
              onClick={() => setViewMode('patient')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'patient'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Patient Bilingual Sheet
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyWhatsApp}
              disabled={!validation.isValidForExport}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
            >
              {copiedWhatsApp ? (
                <>
                  <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  <span>Copied for WhatsApp</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy WhatsApp Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              disabled={!validation.isValidForExport}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Sheet</span>
            </button>

            {isArchiveUnlocked ? (
              <button
                type="button"
                onClick={handleArchiveSave}
                disabled={!validation.isValidForExport}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-teal-700 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900 hover:bg-teal-100 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lock &amp; Archive</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenArchiveTab}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Unlock Archive to Save</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExportPdf}
              disabled={!validation.isValidForExport || isExporting}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isExporting ? 'Exporting…' : 'Export Dual PDF'}</span>
            </button>
          </div>
        </div>

        {/* Medico-Legal Validation Status */}
        {!validation.isValidForExport && (
          <div
            role="alert"
            className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900 space-y-1"
          >
            <div className="flex items-center gap-1.5 font-bold">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Export Blocked — Required Medico-Legal Items Incomplete:</span>
            </div>
            <ul className="list-disc pl-5 space-y-0.5">
              {validation.blockingErrors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {validation.isValidForExport && validation.warnings.length > 0 && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
            {validation.warnings.map((w) => (
              <p key={w}>{w}</p>
            ))}
          </div>
        )}

        {saveFeedback && (
          <div className="rounded-lg border border-teal-200 bg-teal-50 p-2.5 text-xs font-medium text-teal-900">
            {saveFeedback}
          </div>
        )}
      </div>

      {/* Rendered Dual Output Documents */}
      <div className="print-only-container space-y-6">
        <div
          ref={clinicianRef}
          className={viewMode === 'patient' ? 'hidden print:block' : 'block'}
        >
          <div className="no-print mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Artifact 1 · Clinician &amp; Medico-Legal Case Record
          </div>
          <ClinicianRecordView
            doc={clinicianDoc}
            signatures={draft.signatures}
            recordId={lastSavedRecordId || draft.id}
            integrityHash={lastSavedHash}
          />
        </div>

        <div
          ref={patientRef}
          className={`${viewMode === 'clinician' ? 'hidden print:block' : 'block'} ${
            viewMode === 'both' ? 'page-break-before' : ''
          }`}
        >
          <div className="no-print mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Artifact 2 · Bilingual Patient &amp; Attendant Handout / Consent Sheet
          </div>
          <PatientBilingualSheet
            doc={patientDoc}
            signatures={draft.signatures}
            recordId={lastSavedRecordId || draft.id}
          />
        </div>
      </div>
    </div>
  );
}
