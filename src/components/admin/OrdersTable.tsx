"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/format";
import { ORDER_STATUSES, type Order, type OrderStatus } from "@/lib/store-types";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function OrdersTable({ orders }: { orders: Order[] }) {
  const router = useRouter();

  async function setStatus(id: string, status: OrderStatus) {
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    router.refresh();
  }

  return (
    <div className="overflow-x-auto border border-ivory/10">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-ivory/5 text-[10px] uppercase tracking-[0.18em] text-ivory/45">
          <tr>
            <th className="px-4 py-3 font-normal">Ordine</th>
            <th className="px-4 py-3 font-normal">Cliente</th>
            <th className="px-4 py-3 font-normal">Totale</th>
            <th className="px-4 py-3 font-normal">Stato</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ivory/10">
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="px-4 py-3">
                <Link href={`/admin/ordini/${order.id}`} className="text-ivory hover:text-gold">
                  {order.id}
                </Link>
                <p className="text-xs text-ivory/40">{formatDate(order.createdAt)}</p>
              </td>
              <td className="px-4 py-3">
                <p>{order.name}</p>
                <p className="text-xs text-ivory/40">
                  {order.method === "pickup" ? "Ritiro" : "Spedizione"} · {order.email}
                </p>
              </td>
              <td className="px-4 py-3">{formatPrice(order.totalCents)}</td>
              <td className="px-4 py-3">
                <select
                  value={order.status}
                  onChange={(e) => void setStatus(order.id, e.target.value as OrderStatus)}
                  className="border border-ivory/15 bg-deep px-2 py-1.5 text-ivory"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
