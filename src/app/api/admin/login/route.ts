import { NextResponse } from "next/server";
import { accessoConfigurato, checkCredentials, createSessionToken, sessionCookie } from "@/lib/admin-auth";
import { erroreCodice, segretoCodice } from "@/lib/codice";

const MAX_TENTATIVI = 8;
const FINESTRA_MS = 10 * 60_000;
const falliti = new Map<string, number[]>();

export async function POST(request: Request) {
  if (!accessoConfigurato()) {
    console.error("Area riservata chiusa: mancano ADMIN_PASSWORD o ADMIN_SECRET");
    return NextResponse.json({ error: "Accesso non configurato" }, { status: 503 });
  }

  const adesso = Date.now();
  // L'ultimo indirizzo è quello aggiunto dal nostro proxy; i precedenti li può scrivere il client.
  const ip = request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "local";
  if (falliti.size > 5000) falliti.clear();
  const recenti = (falliti.get(ip) ?? []).filter((t) => adesso - t < FINESTRA_MS);
  if (recenti.length >= MAX_TENTATIVI) {
    return NextResponse.json({ error: "Troppi tentativi: riprova tra qualche minuto" }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as { username?: unknown; password?: unknown; codice?: unknown } | null;
  if (typeof body?.username !== "string" || typeof body.password !== "string" || !body.password) {
    return NextResponse.json({ error: "Credenziali mancanti" }, { status: 400 });
  }

  const ruolo = checkCredentials(body.username, body.password);
  if (!ruolo) {
    falliti.set(ip, [...recenti, adesso]);
    return NextResponse.json({ error: "Utente o password non validi" }, { status: 401 });
  }

  falliti.delete(ip);
  // Password giusta: all'admin la pagina chiede il codice del telefono e rimanda tutto insieme.
  if (ruolo === "admin" && segretoCodice()) {
    const errore = body.codice ? erroreCodice(String(body.codice)) : "";
    if (errore !== null) return NextResponse.json({ error: errore, codice: true }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie(createSessionToken(ruolo)));
  return response;
}
