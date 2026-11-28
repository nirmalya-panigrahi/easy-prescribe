import { describe, expect, it } from 'vitest';
import { createInitialDraft } from '../hooks/useEncounterDraft';
import { EncounterType, FinalizedEncounterRecord } from '../types/clinical';
import {
  computeRecordIntegrityHash,
  decryptRecordsFromVault,
  encryptRecordsToVault,
} from '../utils/cryptoArchive';
import { buildDualDocuments } from '../utils/documentBuilder';

function buildSampleRecord(): FinalizedEncounterRecord {
  const draft = createInitialDraft(EncounterType.OPD_DISCHARGE, 'opd_dengue_watch');
  draft.patient.fullName = 'Kiran Rao';
  draft.patient.age = '29';
  draft.patient.uhid = 'UHID-9001';
  const { clinicianDoc, patientDoc } = buildDualDocuments(draft, new Date('2026-11-27T10:00:00Z'));

  return {
    recordId: 'SM-2026-TEST1',
    createdAtIso: '2026-11-27T10:00:00.000Z',
    integrityHash: 'ABCD1234',
    draft,
    clinicianNoteSnapshot: clinicianDoc,
    patientSheetSnapshot: patientDoc,
  };
}

describe('cryptoArchive AES-GCM & SHA-256 integrity', () => {
  it('Blue Pill: encrypts and decrypts clinical records accurately with matching passphrase', async () => {
    const sample = buildSampleRecord();
    const vaultJson = await encryptRecordsToVault([sample], 'ClinicPass#2026');

    expect(vaultJson).not.toContain('Kiran Rao');
    expect(vaultJson).not.toContain('UHID-9001');

    const decrypted = await decryptRecordsFromVault(vaultJson, 'ClinicPass#2026');
    expect(decrypted).toHaveLength(1);
    expect(decrypted[0].draft.patient.fullName).toBe('Kiran Rao');
    expect(decrypted[0].recordId).toBe('SM-2026-TEST1');
  });

  it('Blue Pill: produces deterministic uppercase SHA-256 record integrity digests', async () => {
    const sample = buildSampleRecord();
    const h1 = await computeRecordIntegrityHash(sample);
    const h2 = await computeRecordIntegrityHash(sample);
    expect(h1).toBe(h2);
    expect(h1).toMatch(/^[0-9A-F]{64}$/);
  });

  it('Red Pill: rejects wrong passphrase on decryption', async () => {
    const sample = buildSampleRecord();
    const vaultJson = await encryptRecordsToVault([sample], 'CorrectPass99');
    await expect(decryptRecordsFromVault(vaultJson, 'WrongPass11')).rejects.toThrow(
      /Incorrect passphrase/i
    );
  });

  it('Red Pill: rejects tampered ciphertext or malformed vault payload', async () => {
    const sample = buildSampleRecord();
    const vaultJson = await encryptRecordsToVault([sample], 'CorrectPass99');
    const parsed = JSON.parse(vaultJson) as { ciphertextBase64: string };
    parsed.ciphertextBase64 = 'AAAA' + parsed.ciphertextBase64.slice(4);

    await expect(
      decryptRecordsFromVault(JSON.stringify(parsed), 'CorrectPass99')
    ).rejects.toThrow();

    await expect(decryptRecordsFromVault('not-json', 'CorrectPass99')).rejects.toThrow(
      /Corrupted/i
    );
  });

  it('Red Pill: rejects weak/short passphrases under 4 characters', async () => {
    await expect(encryptRecordsToVault([], '12')).rejects.toThrow(/at least 4/i);
  });
});
