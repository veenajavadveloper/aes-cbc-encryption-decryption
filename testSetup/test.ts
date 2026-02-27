import { generateKey, encrypt, decrypt } from "../src/index.ts";

// genrate key
    const key = generateKey();

    console.log("genrating Key in hex:", key.toString("hex"));

    console.log( ' === TEST CBC ENCRYPTION===== ');

    const plaintext = "AES-256-CBC Encryption";

    console.log("Plaintext:", plaintext);

    const encrypted = encrypt(plaintext, key);

    console.log("Encrypted:", encrypted.encryptedData);
    console.log("IV:", encrypted.iv);

    const decrypted = decrypt(
        encrypted.encryptedData,
        encrypted.iv,
        key
    );

    console.log("Decrypted:", decrypted);

