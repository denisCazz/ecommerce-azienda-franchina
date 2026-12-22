import { NextResponse } from "next/server";
import { negato } from "@/lib/admin-guard";
import { getLiveCatalog, readStore } from "@/lib/store";

export async function GET() {
  const errore = await negato("admin");
  if (errore) return errore;
  const [catalog, store] = await Promise.all([getLiveCatalog({ includeHidden: true }), readStore()]);
  const revenue = store.orders
    .filter((o) => o.status !== "annullato")
    .reduce((sum, o) => sum + o.totalCents, 0);
  const open = store.orders.filter((o) => o.status === "nuovo" || o.status === "preparazione");
  const lowStock = catalog.filter((p) => p.stock <= 10);

  return NextResponse.json({
    products: catalog,
    orders: store.orders,
    stats: {
      revenue,
      orders: store.orders.length,
      open: open.length,
      lowStock: lowStock.length,
    },
  });
}
