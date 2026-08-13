"use client";

import { useRouter } from "next/navigation";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/store-types";

export function OrderStatusForm({
  id,
  status,
}: {
  id: string;
  status: OrderStatus;
}) {
  const router = useRouter();

  return (
    <label className="block text-sm text-ivory/70">
      Stato
      <select
        defaultValue={status}
        onChange={async (e) => {
          await fetch("/api/admin/orders", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, status: e.target.value }),
          });
          router.refresh();
        }}
        className="mt-1 w-full border border-ivory/15 bg-deep px-3 py-2 text-ivory"
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}
