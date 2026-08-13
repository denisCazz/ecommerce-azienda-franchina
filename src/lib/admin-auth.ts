const COOKIE = "franchina_admin";
const SECRET = process.env.ADMIN_SECRET ?? "franchina-demo-admin-secret";
const USER = process.env.ADMIN_USER ?? "admin";
const PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";
const MAX_AGE = 60 * 60 * 24 * 7;

function toHex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(payload: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  return toHex(sig);
}

export function checkCredentials(username: string, password: string) {
  return username === USER && password === PASSWORD;
}

export async function createSessionToken() {
  const exp = Date.now() + MAX_AGE * 1000;
  const payload = String(exp);
  const sig = await sign(payload);
  return `${payload}.${sig}`;
}

export async function isValidSession(token: string | undefined | null) {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const exp = Number(payload);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = await sign(payload);
  return expected === sig;
}

export function sessionCookie(token: string) {
  return {
    name: COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  };
}

export function clearSessionCookie() {
  return {
    name: COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  };
}

export { COOKIE as ADMIN_COOKIE };
