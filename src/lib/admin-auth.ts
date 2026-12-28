import { createHash, createHmac, timingSafeEqual } from "crypto";
import { segretoCodice } from "@/lib/codice";

export type Ruolo = "admin" | "operatore";

export const ADMIN_COOKIE = "franchina_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

// Nessun valore di riserva: senza queste variabili l'area riservata resta chiusa.
// L'operatore è facoltativo e gestisce solo gli ordini.
function account() {
  return [
    { ruolo: "admin" as const, utente: process.env.ADMIN_USER || "admin", password: process.env.ADMIN_PASSWORD },
    {
      ruolo: "operatore" as const,
      utente: process.env.OPERATORE_USER || "operatore",
      password: process.env.OPERATORE_PASSWORD,
    },
  ];
}

export function accessoConfigurato() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET);
}

function uguali(a: string, b: string) {
  const digest = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(digest(a), digest(b));
}

// La password entra nella firma (per l'admin anche ADMIN_TOTP): cambiandola si chiudono le sessioni aperte.
function firma(payload: string, ruolo: Ruolo) {
  const password = account().find((a) => a.ruolo === ruolo)?.password;
  if (!process.env.ADMIN_SECRET || !password) return null;
  return createHmac("sha256", process.env.ADMIN_SECRET).update(`${payload}|${password}${ruolo === "admin" ? segretoCodice() : ""}`).digest("hex");
}

export function checkCredentials(utente: string, password: string): Ruolo | null {
  if (!accessoConfigurato()) return null;
  const trovato = account().find(
    (a) => a.password && uguali(utente.trim().toLowerCase(), a.utente.toLowerCase()) && uguali(password, a.password),
  );
  return trovato?.ruolo ?? null;
}

export function createSessionToken(ruolo: Ruolo) {
  const payload = `${ruolo}.${Date.now() + MAX_AGE * 1000}`;
  return `${payload}.${firma(payload, ruolo)}`;
}

/** Il ruolo della sessione, o null se manca, è scaduta o non è valida. */
export function ruoloSessione(token: string | undefined | null): Ruolo | null {
  const [ruolo, exp, sig] = (token ?? "").split(".");
  if ((ruolo !== "admin" && ruolo !== "operatore") || !sig) return null;
  const attesa = firma(`${ruolo}.${exp}`, ruolo);
  if (!attesa || !uguali(sig, attesa)) return null;
  return Number(exp) > Date.now() ? ruolo : null;
}

export function sessionCookie(token: string) {
  return {
    name: ADMIN_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  };
}

export function clearSessionCookie() {
  return { ...sessionCookie(""), maxAge: 0 };
}
