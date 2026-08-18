import { EncryptJWT, SignJWT, jwtDecrypt, jwtVerify, type JWTPayload } from "jose";

function getSecretSource() {
  return process.env.AUTH_SECRET ?? "quill-dev-secret-change-in-production-32chars";
}

export async function getSecretKey() {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(getSecretSource()),
  );
  return new Uint8Array(digest);
}

export async function signPayload(payload: JWTPayload, expiresIn = "14d") {
  const key = await getSecretKey();
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(key);
}

export async function verifyToken<T extends JWTPayload>(token: string) {
  const key = await getSecretKey();
  const { payload } = await jwtVerify(token, key);
  return payload as T;
}

export async function encryptPayload(payload: JWTPayload) {
  const key = await getSecretKey();
  return new EncryptJWT(payload)
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setIssuedAt()
    .encrypt(key);
}

export async function decryptPayload<T extends JWTPayload>(token: string) {
  const key = await getSecretKey();
  const { payload } = await jwtDecrypt(token, key);
  return payload as T;
}
