import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { addOrder, getLiveCatalog } from "@/lib/store";
import type { Order } from "@/lib/store-types";

const FREE_SHIPPING = 15000;
const SHIPPING_CENTS = 2400;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    method?: "pickup" | "ship";
    items?: { slug: string; qty: number }[];
  } | null;

  const testo = (v: unknown) => typeof v === "string" && v.trim() !== "";
  if (!body || !testo(body.name) || !testo(body.email) || !testo(body.phone) || !Array.isArray(body.items) || !body.items.length) {
    return NextResponse.json({ error: "Dati ordine incompleti" }, { status: 400 });
  }

  const method = body.method === "ship" ? "ship" : "pickup";
  if (method === "ship" && !testo(body.address)) {
    return NextResponse.json({ error: "Indirizzo richiesto" }, { status: 400 });
  }

  // Lo stesso prodotto su più righe conta come una riga sola, anche per la scorta
  const quantities = new Map<string, number>();
  for (const item of body.items) {
    if (!item || typeof item.slug !== "string" || !Number.isInteger(item.qty) || item.qty < 1) {
      return NextResponse.json({ error: "Quantità non valida" }, { status: 400 });
    }
    quantities.set(item.slug, (quantities.get(item.slug) ?? 0) + item.qty);
  }

  const catalog = await getLiveCatalog();
  const lines: Order["items"] = [];

  for (const [slug, qty] of quantities) {
    const product = catalog.find((p) => p.slug === slug);
    if (!product) {
      return NextResponse.json(
        { error: `Prodotto non disponibile: ${slug}` },
        { status: 400 },
      );
    }
    if (product.stock < qty) {
      return NextResponse.json(
        { error: `Scorta insufficiente per ${product.shortName}` },
        { status: 400 },
      );
    }
    lines.push({
      slug: product.slug,
      name: product.name,
      qty,
      priceCents: product.priceCents,
    });
  }

  const subtotalCents = lines.reduce((sum, l) => sum + l.priceCents * l.qty, 0);
  const shippingCents =
    method === "ship" && subtotalCents < FREE_SHIPPING ? SHIPPING_CENTS : 0;

  const order: Order = {
    // La parte casuale distingue due ordini arrivati nello stesso millisecondo
    id: `FR-${Date.now().toString(36).toUpperCase()}${randomBytes(2).toString("hex").toUpperCase()}`,
    createdAt: new Date().toISOString(),
    name: body.name!.trim(),
    email: body.email!.trim(),
    phone: body.phone!.trim(),
    address: testo(body.address) ? body.address!.trim() : undefined,
    method,
    items: lines,
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents,
    status: "nuovo",
  };

  if (!(await addOrder(order))) {
    return NextResponse.json({ error: "Scorta insufficiente, controlla il carrello" }, { status: 409 });
  }
  return NextResponse.json({ order });
}
