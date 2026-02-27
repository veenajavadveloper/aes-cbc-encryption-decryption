import * as crypto from "crypto";

/**
 * AES-256 requires 32 byte key
 * CBC requires 16 byte IV
 */

const ALGORITHM = "aes-256-cbc";
const KEY_LENGTH = 32;
const IV_LENGTH = 16;

export interface EncryptionResult {
    iv: string;
    encryptedData: string;
}

/**
 * Generate AES-256 key
 */
export function generateKey(): Buffer {
    return crypto.randomBytes(KEY_LENGTH);
}

/**
 * Encrypt data
 */
export function encrypt(
    plaintext: string,
    key: Buffer
): EncryptionResult {

    const iv = crypto.randomBytes(IV_LENGTH);

    const cipher = crypto.createCipheriv(
        ALGORITHM,
        key,
        iv
    );

    let encrypted = cipher.update(
        plaintext,
        "utf8",
        "hex"
    );

    encrypted += cipher.final("hex");

    return {
        iv: iv.toString("hex"),
        encryptedData: encrypted
    };
}

/**
 * Decrypt data
 */
export function decrypt(
    encryptedData: string,
    ivHex: string,
    key: Buffer
): string {

    const iv = Buffer.from(ivHex, "hex");

    const decipher = crypto.createDecipheriv(
        ALGORITHM,
        key,
        iv
    );

    let decrypted = decipher.update(
        encryptedData,
        "hex",
        "utf8"
    );

    decrypted += decipher.final("utf8");

    return decrypted;
}