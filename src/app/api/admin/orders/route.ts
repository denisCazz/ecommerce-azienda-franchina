import { NextResponse } from "next/server";
import { negato } from "@/lib/admin-guard";
import { readStore, updateOrderStatus } from "@/lib/store";
import type { OrderStatus } from "@/lib/store-types";
import { ORDER_STATUSES } from "@/lib/store-types";

export async function GET() {
  const errore = await negato();
  if (errore) return errore;
  const store = await readStore();
  return NextResponse.json({ orders: store.orders });
}

export async function PATCH(request: Request) {
  const errore = await negato();
  if (errore) return errore;
  const body = (await request.json().catch(() => null)) as {
    id?: string;
    status?: OrderStatus;
  } | null;

  if (!body?.id || !body.status) {
    return NextResponse.json({ error: "Dati mancanti" }, { status: 400 });
  }
  if (!ORDER_STATUSES.some((s) => s.id === body.status)) {
    return NextResponse.json({ error: "Stato non valido" }, { status: 400 });
  }

  const order = await updateOrderStatus(body.id, body.status);
  if (!order) {
    return NextResponse.json({ error: "Ordine non trovato" }, { status: 404 });
  }
  return NextResponse.json({ order });
}
