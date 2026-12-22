import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, ruoloSessione, type Ruolo } from "@/lib/admin-auth";

export async function ruoloCorrente() {
  return ruoloSessione((await cookies()).get(ADMIN_COOKIE)?.value);
}

/** Per le pagine: rimanda al login, o agli ordini se la pagina è solo per l'admin. */
export async function requirePage(richiesto?: "admin"): Promise<Ruolo> {
  const ruolo = await ruoloCorrente();
  if (!ruolo) redirect("/admin/login");
  if (richiesto === "admin" && ruolo !== "admin") redirect("/admin/ordini");
  return ruolo;
}

/** Per le API: la risposta di errore da restituire, o null se l'accesso è consentito. */
export async function negato(richiesto?: "admin") {
  const ruolo = await ruoloCorrente();
  if (!ruolo) return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  if (richiesto === "admin" && ruolo !== "admin") {
    return NextResponse.json({ error: "Operazione riservata all'amministratore" }, { status: 403 });
  }
  return null;
}
