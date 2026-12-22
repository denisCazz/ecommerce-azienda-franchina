import { NextResponse } from "next/server";
import { negato } from "@/lib/admin-guard";
import { getLiveCatalog, updateProduct } from "@/lib/store";
import { products } from "@/lib/products";

export async function GET() {
  const errore = await negato("admin");
  if (errore) return errore;
  const catalog = await getLiveCatalog({ includeHidden: true });
  return NextResponse.json({ products: catalog });
}

export async function PATCH(request: Request) {
  const errore = await negato("admin");
  if (errore) return errore;
  const body = (await request.json().catch(() => null)) as {
    slug?: string;
    priceCents?: number;
    stock?: number;
    active?: boolean;
    featured?: boolean;
  } | null;

  if (!body?.slug || !products.some((p) => p.slug === body.slug)) {
    return NextResponse.json({ error: "Prodotto non trovato" }, { status: 404 });
  }

  const patch: {
    priceCents?: number;
    stock?: number;
    active?: boolean;
    featured?: boolean;
  } = {};

  if (typeof body.priceCents === "number" && body.priceCents >= 0) {
    patch.priceCents = Math.round(body.priceCents);
  }
  if (typeof body.stock === "number" && body.stock >= 0) {
    patch.stock = Math.round(body.stock);
  }
  if (typeof body.active === "boolean") patch.active = body.active;
  if (typeof body.featured === "boolean") patch.featured = body.featured;

  await updateProduct(body.slug, patch);
  const catalog = await getLiveCatalog({ includeHidden: true });
  return NextResponse.json({
    product: catalog.find((p) => p.slug === body.slug),
  });
}
