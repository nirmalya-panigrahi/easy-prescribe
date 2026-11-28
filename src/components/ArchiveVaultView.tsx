import {
  FileCheck2,
  KeyRound,
  Lock,
  Search,
  ShieldAlert,
  Trash2,
  Unlock,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { EncounterDraft, EncounterType, FinalizedEncounterRecord } from '../types/clinical';

interface ArchiveVaultViewProps {
  vaultExists: boolean;
  isUnlocked: boolean;
  records: FinalizedEncounterRecord[];
  isBusy: boolean;
  error: string | null;
  onUnlockOrCreate: (passphrase: string) => Promise<boolean>;
  onLock: () => void;
  onDeleteRecord: (recordId: string) => Promise<void>;
  onPurgeVault: () => void;
  onLoadRecordIntoEditor: (draft: EncounterDraft) => void;
}

export function ArchiveVaultView({
  vaultExists,
  isUnlocked,
  records,
  isBusy,
  error,
  onUnlockOrCreate,
  onLock,
  onDeleteRecord,
  onPurgeVault,
  onLoadRecordIntoEditor,
}: ArchiveVaultViewProps) {
  const [passphrase, setPassphrase] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | EncounterType>('ALL');
  const [confirmPurge, setConfirmPurge] = useState(false);

  const handleSubmitPassphrase = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await onUnlockOrCreate(passphrase);
    if (ok) {
      setPassphrase('');
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (filterType !== 'ALL' && rec.draft.encounterType !== filterType) {
        return false;
      }
      if (!q) return true;
      return (
        rec.draft.patient.fullName.toLowerCase().includes(q) ||
        rec.draft.patient.uhid.toLowerCase().includes(q) ||
        rec.recordId.toLowerCase().includes(q) ||
        rec.clinicianNoteSnapshot.diagnosisOrProcedure.toLowerCase().includes(q)
      );
    });
  }, [records, searchQuery, filterType]);

  if (!isUnlocked) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-800">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {vaultExists
                ? 'Unlock Local Encrypted Clinical Archive'
                : 'Initialize Local Encrypted Clinical Archive'}
            </h2>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Patient records are encrypted in browser storage using{' '}
              <span className="font-mono font-semibold">AES-256-GCM</span> with a key derived
              via <span className="font-mono font-semibold">PBKDF2-SHA256</span>. No plaintext
              PHI is stored on disk or transmitted to external servers.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmitPassphrase} className="space-y-4">
          <div>
            <label
              htmlFor="vault-passphrase"
              className="block text-xs font-semibold text-slate-800 mb-1"
            >
              {vaultExists ? 'Enter Archive Passphrase' : 'Create Workstation Passphrase (min 4 chars)'}
            </label>
            <div className="relative">
              <KeyRound
                className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="vault-passphrase"
                type="password"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Enter workstation passphrase"
                required
                minLength={4}
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs font-medium text-rose-900"
            >
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
            >
              <Unlock className="h-4 w-4" aria-hidden="true" />
              <span>
                {isBusy
                  ? 'Decrypting…'
                  : vaultExists
                  ? 'Unlock Archive'
                  : 'Create & Unlock Vault'}
              </span>
            </button>

            {vaultExists && (
              <div className="flex items-center gap-2">
                {!confirmPurge ? (
                  <button
                    type="button"
                    onClick={() => setConfirmPurge(true)}
                    className="text-xs font-medium text-rose-700 hover:underline cursor-pointer"
                  >
                    Reset / Purge Vault
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onPurgeVault();
                        setConfirmPurge(false);
                      }}
                      className="rounded-md bg-rose-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-800 cursor-pointer"
                    >
                      Confirm Permanent Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmPurge(false)}
                      className="text-xs text-slate-600 hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Encrypted Local Record Archive
            </h2>
            <p className="text-xs text-slate-500">
              {records.length} finalized record(s) · AES-256-GCM encrypted in browser storage
            </p>
          </div>
          <button
            type="button"
            onClick={onLock}
            className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lock Vault</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-7 relative">
            <Search
              className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Patient Name, UHID, Record ID, or Diagnosis..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
          <div className="md:col-span-5">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'ALL' | EncounterType)}
              aria-label="Filter archive by encounter type"
              className="w-full min-h-[44px] lg:min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base lg:text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              <option value="ALL">All Encounter Types</option>
              <option value={EncounterType.OPD_DISCHARGE}>OPD Discharges</option>
              <option value={EncounterType.PROCEDURE_CONSENT}>Procedure Consents</option>
              <option value={EncounterType.DAMA_REFUSAL}>DAMA / High-Risk Refusals</option>
            </select>
          </div>
        </div>
      </div>

      {filteredRecords.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
          <FileCheck2 className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-900">
            {records.length === 0
              ? 'No Archived Encounters Yet'
              : 'No Matching Archived Records'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {records.length === 0
              ? 'Complete an encounter in Workspace, verify mandatory checks, and click "Lock & Archive" in Dual Preview to store an immutable timestamped record.'
              : 'Adjust your search query or encounter filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRecords.map((rec) => (
            <div
              key={rec.recordId}
              className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {rec.recordId}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {rec.clinicianNoteSnapshot.timestampIst}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-teal-800">
                    {rec.clinicianNoteSnapshot.encounterTypeLabel}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 truncate">
                  {rec.draft.patient.fullName} ({rec.draft.patient.age}y/{rec.draft.patient.sex}) ·{' '}
                  <span className="font-mono text-xs font-medium text-slate-600">
                    {rec.draft.patient.uhid}
                  </span>
                </h3>
                <p className="text-xs text-slate-700 truncate">
                  {rec.clinicianNoteSnapshot.diagnosisOrProcedure}
                </p>
                <p className="font-mono text-[10px] text-slate-500 truncate">
                  SHA-256: {rec.integrityHash}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onLoadRecordIntoEditor(rec.draft)}
                  className="inline-flex min-h-[44px] lg:min-h-[38px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                >
                  Clone / Re-Open
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteRecord(rec.recordId)}
                  aria-label={`Delete record ${rec.recordId}`}
                  className="inline-flex min-h-[44px] min-w-[44px] lg:min-h-[38px] lg:min-w-[38px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          Archive data is stored locally on this workstation browser. Export immutable PDFs for
          hospital MRD filing and perform regular workstation backups.
        </p>
      </div>
    </div>
  );
}
