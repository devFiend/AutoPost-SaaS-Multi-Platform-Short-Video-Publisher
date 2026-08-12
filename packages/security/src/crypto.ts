import crypto from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12; // 96-bit IV for GCM

function getEncryptionKey(): Buffer {
  const secretHex = process.env.ENCRYPTION_KEY || '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
  if (secretHex.length < 64) {
    // Fallback or pad to 32 bytes
    return crypto.createHash('sha256').update(secretHex).digest();
  }
  return Buffer.from(secretHex.slice(0, 64), 'hex');
}

/**
 * Encrypts cleartext using AES-256-GCM.
 * Output format: `ivHex:authTagHex:encryptedHex`
 */
export function encryptToken(text: string): string {
  if (!text) return text;
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  const authTag = cipher.getAuthTag().toString('hex');
  return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

/**
 * Decrypts a formatted cipher string `ivHex:authTagHex:encryptedHex`.
 */
export function decryptToken(encryptedString: string): string {
  if (!encryptedString) return encryptedString;
  const parts = encryptedString.split(':');
  if (parts.length !== 3) {
    throw new Error('Invalid encrypted token payload structure.');
  }

  const [ivHex, authTagHex, encryptedHex] = parts;
  const key = getEncryptionKey();
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');

  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);

  let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
  decrypted += decipher.final('utf8');

  return decrypted;
}

/**
 * Generates a stable sha256 idempotency key for publishing attempts.
 */
export function generateIdempotencyKey(postDestinationId: string, attemptGroupId: string = 'v1'): string {
  return crypto
    .createHash('sha256')
    .update(`${postDestinationId}:${attemptGroupId}`)
    .digest('hex');
}
