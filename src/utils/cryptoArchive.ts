import { FinalizedEncounterRecord } from '../types/clinical';

const ARCHIVE_STORAGE_KEY = 'sakshimed_encrypted_archive_v1';

interface EncryptedVaultPayload {
  version: 1;
  saltBase64: string;
  ivBase64: string;
  ciphertextBase64: string;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function getSubtleCrypto(): SubtleCrypto {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.subtle) {
    return globalThis.crypto.subtle;
  }
  throw new Error('Web Crypto API is unavailable in this environment.');
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const subtle = getSubtleCrypto();
  const encoder = new TextEncoder();
  const keyMaterial = await subtle.importKey(
    'raw',
    encoder.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function computeRecordIntegrityHash(payload: unknown): Promise<string> {
  const subtle = getSubtleCrypto();
  const encoded = new TextEncoder().encode(JSON.stringify(payload));
  const digest = await subtle.digest('SHA-256', encoded);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return hex.toUpperCase();
}

export async function encryptRecordsToVault(
  records: FinalizedEncounterRecord[],
  passphrase: string
): Promise<string> {
  if (!passphrase || passphrase.length < 4) {
    throw new Error('Archive passphrase must be at least 4 characters.');
  }

  const subtle = getSubtleCrypto();
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const plaintext = new TextEncoder().encode(JSON.stringify(records));

  const ciphertext = await subtle.encrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    plaintext
  );

  const vault: EncryptedVaultPayload = {
    version: 1,
    saltBase64: bytesToBase64(salt),
    ivBase64: bytesToBase64(iv),
    ciphertextBase64: bytesToBase64(new Uint8Array(ciphertext)),
  };

  return JSON.stringify(vault);
}

export async function decryptRecordsFromVault(
  serializedVault: string,
  passphrase: string
): Promise<FinalizedEncounterRecord[]> {
  if (!passphrase) {
    throw new Error('Passphrase is required to unlock archive.');
  }

  let parsed: EncryptedVaultPayload;
  try {
    parsed = JSON.parse(serializedVault) as EncryptedVaultPayload;
  } catch {
    throw new Error('Corrupted encrypted archive format.');
  }

  if (!parsed || parsed.version !== 1 || !parsed.saltBase64 || !parsed.ivBase64 || !parsed.ciphertextBase64) {
    throw new Error('Unsupported or corrupted archive header.');
  }

  const subtle = getSubtleCrypto();
  const salt = base64ToBytes(parsed.saltBase64);
  const iv = base64ToBytes(parsed.ivBase64);
  const ciphertext = base64ToBytes(parsed.ciphertextBase64);
  const key = await deriveAesKey(passphrase, salt);

  try {
    const decrypted = await subtle.decrypt(
      { name: 'AES-GCM', iv: iv as BufferSource },
      key,
      ciphertext as BufferSource
    );
    const jsonText = new TextDecoder().decode(decrypted);
    const records = JSON.parse(jsonText) as FinalizedEncounterRecord[];
    return Array.isArray(records) ? records : [];
  } catch {
    throw new Error('Incorrect passphrase or tampered archive data.');
  }
}

export function hasStoredVault(): boolean {
  try {
    return Boolean(localStorage.getItem(ARCHIVE_STORAGE_KEY));
  } catch {
    return false;
  }
}

export function readStoredVaultRaw(): string | null {
  try {
    return localStorage.getItem(ARCHIVE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function writeStoredVaultRaw(serializedVault: string): void {
  localStorage.setItem(ARCHIVE_STORAGE_KEY, serializedVault);
}

export function purgeStoredVault(): void {
  localStorage.removeItem(ARCHIVE_STORAGE_KEY);
}
