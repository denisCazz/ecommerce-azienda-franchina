import type { Metadata } from "next";
import { requirePage } from "@/lib/admin-guard";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderStatusForm } from "@/components/admin/OrderStatusForm";
import { formatPrice } from "@/lib/format";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Ordine ${id}` };
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("it-IT", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date(iso));
}

export default async function AdminOrderDetailPage({ params }: Props) {
  await requirePage();
  const { id } = await params;
  const store = await readStore();
  const order = store.orders.find((o) => o.id === id);
  if (!order) notFound();

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/ordini"
        className="text-[11px] uppercase tracking-widest text-gold"
      >
        ← Ordini
      </Link>
      <h1 className="font-serif mt-3 text-4xl">{order.id}</h1>
      <p className="mt-2 text-sm text-ivory/50">{formatDate(order.createdAt)}</p>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div className="border border-ivory/10 p-5">
          <p className="text-[10px] uppercase tracking-widest text-ivory/40">
            Cliente
          </p>
          <p className="mt-2 text-ivory">{order.name}</p>
          <p className="text-sm text-ivory/55">{order.email}</p>
          <p className="text-sm text-ivory/55">{order.phone}</p>
        </div>
        <div className="border border-ivory/10 p-5">
          <p className="text-[10px] uppercase tracking-widest text-ivory/40">
            Consegna
          </p>
          <p className="mt-2 text-ivory">
            {order.method === "pickup" ? "Ritiro in azienda" : "Spedizione"}
          </p>
          {order.address && (
            <p className="mt-1 text-sm text-ivory/55">{order.address}</p>
          )}
          <div className="mt-4">
            <OrderStatusForm id={order.id} status={order.status} />
          </div>
        </div>
      </div>

      <ul className="mt-8 divide-y divide-ivory/10 border border-ivory/10">
        {order.items.map((item) => (
          <li key={item.slug} className="flex justify-between px-4 py-3 text-sm">
            <span>
              {item.name} × {item.qty}
            </span>
            <span>{formatPrice(item.priceCents * item.qty)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between text-ivory">
        <span>Spedizione</span>
        <span>
          {order.shippingCents === 0 ? "Inclusa" : formatPrice(order.shippingCents)}
        </span>
      </p>
      <p className="mt-2 flex justify-between font-serif text-2xl">
        <span>Totale</span>
        <span>{formatPrice(order.totalCents)}</span>
      </p>
    </div>
  );
}
