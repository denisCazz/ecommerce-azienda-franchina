import type { Metadata } from "next";
import { requirePage } from "@/lib/admin-guard";
import { OrdersTable } from "@/components/admin/OrdersTable";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Ordini admin" };
export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  await requirePage();
  const store = await readStore();

  return (
    <div>
      <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
        Vendite
      </p>
      <h1 className="font-serif mt-2 text-4xl">Ordini</h1>
      <p className="mt-3 text-sm text-ivory/55">
        {store.orders.length} ordini nel registro. Gli acquisti dal checkout demo
        arrivano qui.
      </p>
      <div className="mt-8">
        {store.orders.length === 0 ? (
          <p className="border border-ivory/10 px-4 py-10 text-center text-ivory/45">
            Nessun ordine.
          </p>
        ) : (
          <OrdersTable orders={store.orders} />
        )}
      </div>
    </div>
  );
}
