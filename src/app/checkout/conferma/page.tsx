"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";

type Order = {
  id: string;
  name: string;
  email: string;
  method: string;
  total: number;
};

export default function ConfirmationPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("franchina-order");
      if (raw) setOrder(JSON.parse(raw) as Order);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-5 pt-36 pb-24 text-center">
      <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
        Demo completata
      </p>
      <h1 className="font-serif mt-3 text-5xl text-forest">Ordine ricevuto</h1>
      {order ? (
        <>
          <p className="mt-6 text-muted">
            Grazie {order.name}. Il numero d’ordine è{" "}
            <span className="text-forest">{order.id}</span>.
            {order.method === "pickup"
              ? " Ti aspettiamo in azienda per il ritiro."
              : " La spedizione parte dai silos di Carmagnola."}
          </p>
          <p className="mt-2 text-sm text-muted">
            Totale {formatPrice(order.total)} · conferma a {order.email}
          </p>
        </>
      ) : (
        <p className="mt-6 text-muted">Nessun ordine in sessione.</p>
      )}
      <Link
        href="/negozio"
        className="mt-10 inline-block bg-forest px-8 py-3.5 text-[11px] tracking-[0.22em] uppercase text-ivory"
      >
        Torna al negozio
      </Link>
    </div>
  );
}
