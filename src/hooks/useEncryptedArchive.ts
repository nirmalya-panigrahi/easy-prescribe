import { useCallback, useEffect, useState } from 'react';
import { EncounterDraft, FinalizedEncounterRecord } from '../types/clinical';
import {
  computeRecordIntegrityHash,
  decryptRecordsFromVault,
  encryptRecordsToVault,
  hasStoredVault,
  purgeStoredVault,
  readStoredVaultRaw,
  writeStoredVaultRaw,
} from '../utils/cryptoArchive';
import { buildDualDocuments } from '../utils/documentBuilder';

export function useEncryptedArchive() {
  const [vaultExists, setVaultExists] = useState<boolean>(() => hasStoredVault());
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [activePassphrase, setActivePassphrase] = useState<string>('');
  const [records, setRecords] = useState<FinalizedEncounterRecord[]>([]);
  const [isBusy, setIsBusy] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setVaultExists(hasStoredVault());
  }, []);

  const unlockOrCreateVault = useCallback(async (passphrase: string): Promise<boolean> => {
    setIsBusy(true);
    setError(null);
    try {
      const existingRaw = readStoredVaultRaw();
      if (existingRaw) {
        const decrypted = await decryptRecordsFromVault(existingRaw, passphrase);
        setRecords(decrypted);
        setActivePassphrase(passphrase);
        setIsUnlocked(true);
        setVaultExists(true);
        return true;
      } else {
        const initialVault = await encryptRecordsToVault([], passphrase);
        writeStoredVaultRaw(initialVault);
        setRecords([]);
        setActivePassphrase(passphrase);
        setIsUnlocked(true);
        setVaultExists(true);
        return true;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to unlock encrypted archive.');
      return false;
    } finally {
      setIsBusy(false);
    }
  }, []);

  const lockVault = useCallback(() => {
    setIsUnlocked(false);
    setActivePassphrase('');
    setRecords([]);
    setError(null);
  }, []);

  const saveFinalizedRecord = useCallback(
    async (draft: EncounterDraft): Promise<FinalizedEncounterRecord> => {
      if (!isUnlocked || !activePassphrase) {
        throw new Error('Unlock the encrypted archive with your passphrase before saving.');
      }

      setIsBusy(true);
      setError(null);
      try {
        const now = new Date();
        const { clinicianDoc, patientDoc } = buildDualDocuments(draft, now);
        const recordId = `SM-${now.getFullYear()}-${Math.random()
          .toString(36)
          .slice(2, 7)
          .toUpperCase()}`;

        const unsignedPayload = {
          recordId,
          createdAtIso: now.toISOString(),
          draft,
          clinicianNoteSnapshot: clinicianDoc,
          patientSheetSnapshot: patientDoc,
        };

        const integrityHash = await computeRecordIntegrityHash(unsignedPayload);
        const finalized: FinalizedEncounterRecord = {
          ...unsignedPayload,
          integrityHash,
        };

        const updated = [finalized, ...records];
        const encrypted = await encryptRecordsToVault(updated, activePassphrase);
        writeStoredVaultRaw(encrypted);
        setRecords(updated);
        setVaultExists(true);
        return finalized;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to encrypt and archive record.';
        setError(msg);
        throw err;
      } finally {
        setIsBusy(false);
      }
    },
    [activePassphrase, isUnlocked, records]
  );

  const deleteRecord = useCallback(
    async (recordId: string) => {
      if (!isUnlocked || !activePassphrase) return;
      setIsBusy(true);
      setError(null);
      try {
        const updated = records.filter((r) => r.recordId !== recordId);
        const encrypted = await encryptRecordsToVault(updated, activePassphrase);
        writeStoredVaultRaw(encrypted);
        setRecords(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update archive.');
      } finally {
        setIsBusy(false);
      }
    },
    [activePassphrase, isUnlocked, records]
  );

  const purgeVault = useCallback(() => {
    purgeStoredVault();
    setRecords([]);
    setActivePassphrase('');
    setIsUnlocked(false);
    setVaultExists(false);
    setError(null);
  }, []);

  return {
    vaultExists,
    isUnlocked,
    records,
    isBusy,
    error,
    unlockOrCreateVault,
    lockVault,
    saveFinalizedRecord,
    deleteRecord,
    purgeVault,
  };
}
