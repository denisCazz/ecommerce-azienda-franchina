import type { Metadata } from "next";
import { requirePage } from "@/lib/admin-guard";
import Link from "next/link";
import { getLiveCatalog, readStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { ORDER_STATUSES } from "@/lib/store-types";

export const metadata: Metadata = { title: "Dashboard admin" };
export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export default async function AdminDashboardPage() {
  await requirePage("admin");
  const [catalog, store] = await Promise.all([
    getLiveCatalog({ includeHidden: true }),
    readStore(),
  ]);

  const activeOrders = store.orders.filter((o) => o.status !== "annullato");
  const revenue = activeOrders.reduce((sum, o) => sum + o.totalCents, 0);
  const open = store.orders.filter(
    (o) => o.status === "nuovo" || o.status === "preparazione",
  );
  const lowStock = catalog.filter((p) => p.stock <= 10);

  const stats = [
    { label: "Fatturato ordini", value: formatPrice(revenue) },
    { label: "Ordini totali", value: String(store.orders.length) },
    { label: "Da evadere", value: String(open.length) },
    { label: "Scorte basse", value: String(lowStock.length) },
  ];

  return (
    <div>
      <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
        Panoramica
      </p>
      <h1 className="font-serif mt-2 text-4xl">Dashboard</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border border-ivory/10 bg-deep p-5">
            <p className="text-[10px] tracking-[0.2em] uppercase text-ivory/45">
              {s.label}
            </p>
            <p className="font-serif mt-2 text-3xl text-ivory">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        <section>
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-2xl">Ultimi ordini</h2>
            <Link
              href="/admin/ordini"
              className="text-[11px] uppercase tracking-widest text-gold"
            >
              Tutti
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-ivory/10 border border-ivory/10">
            {store.orders.slice(0, 6).map((order) => (
              <li key={order.id}>
                <Link
                  href={`/admin/ordini/${order.id}`}
                  className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-ivory/5"
                >
                  <div>
                    <p className="text-sm text-ivory">{order.name}</p>
                    <p className="text-xs text-ivory/45">
                      {order.id} · {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{formatPrice(order.totalCents)}</p>
                    <p className="text-[10px] uppercase tracking-widest text-gold">
                      {ORDER_STATUSES.find((s) => s.id === order.status)?.label}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-2xl">Scorte</h2>
            <Link
              href="/admin/prodotti"
              className="text-[11px] uppercase tracking-widest text-gold"
            >
              Catalogo
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-ivory/10 border border-ivory/10">
            {lowStock.length === 0 && (
              <li className="px-4 py-6 text-sm text-ivory/45">
                Nessun prodotto sotto le 10 unità.
              </li>
            )}
            {lowStock.map((p) => (
              <li
                key={p.slug}
                className="flex items-center justify-between px-4 py-3"
              >
                <span className="text-sm">{p.shortName}</span>
                <span className="text-sm text-gold">{p.stock} sacchi</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
