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

  if (!body?.name || !body.email || !body.phone || !body.items?.length) {
    return NextResponse.json({ error: "Dati ordine incompleti" }, { status: 400 });
  }

  const method = body.method === "ship" ? "ship" : "pickup";
  if (method === "ship" && !body.address?.trim()) {
    return NextResponse.json({ error: "Indirizzo richiesto" }, { status: 400 });
  }

  const catalog = await getLiveCatalog();
  const lines: Order["items"] = [];

  for (const item of body.items) {
    const product = catalog.find((p) => p.slug === item.slug);
    const qty = Math.round(item.qty);
    if (!product || qty < 1) {
      return NextResponse.json(
        { error: `Prodotto non disponibile: ${item.slug}` },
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
    id: `FR-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    name: body.name.trim(),
    email: body.email.trim(),
    phone: body.phone.trim(),
    address: body.address?.trim() || undefined,
    method,
    items: lines,
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents,
    status: "nuovo",
  };

  await addOrder(order);
  return NextResponse.json({ order });
}
