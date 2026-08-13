import { NextResponse } from "next/server";
import {
  checkCredentials,
  createSessionToken,
  sessionCookie,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    username?: string;
    password?: string;
  } | null;

  if (!body?.username || !body.password) {
    return NextResponse.json({ error: "Credenziali mancanti" }, { status: 400 });
  }

  if (!checkCredentials(body.username.trim(), body.password)) {
    return NextResponse.json({ error: "Utente o password non validi" }, { status: 401 });
  }

  const token = await createSessionToken();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie(token));
  return response;
}
