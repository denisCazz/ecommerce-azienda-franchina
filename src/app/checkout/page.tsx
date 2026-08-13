"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { company } from "@/lib/company";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING = 15000;

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotalCents, clear, hydrated } = useCart();
  const [method, setMethod] = useState<"pickup" | "ship">("pickup");
  const [submitting, setSubmitting] = useState(false);

  const shipping = method === "ship" && subtotalCents < FREE_SHIPPING ? 2400 : 0;
  const total = subtotalCents + shipping;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lines.length === 0) return;
    setSubmitting(true);
    const data = new FormData(e.currentTarget);
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.get("name"),
        email: data.get("email"),
        phone: data.get("phone"),
        address: data.get("address"),
        method,
        items: lines.map((l) => ({ slug: l.product.slug, qty: l.qty })),
      }),
    });
    const payload = (await response.json().catch(() => null)) as {
      order?: { id: string; name: string; email: string; method: string; totalCents: number };
      error?: string;
    } | null;
    if (!response.ok || !payload?.order) {
      setSubmitting(false);
      window.alert(payload?.error ?? "Ordine non riuscito");
      return;
    }
    sessionStorage.setItem(
      "franchina-order",
      JSON.stringify({
        id: payload.order.id,
        name: payload.order.name,
        email: payload.order.email,
        method: payload.order.method,
        total: payload.order.totalCents,
      }),
    );
    clear();
    router.push("/checkout/conferma");
  }

  if (!hydrated) {
    return (
      <div className="pt-40 text-center text-muted">Caricamento…</div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 pt-40 text-center">
        <p className="text-muted">Nessun articolo nel carrello.</p>
      </div>
    );
  }

  return (
    <div className="pt-28">
      <div className="mx-auto grid max-w-5xl gap-12 px-5 py-12 lg:grid-cols-2 lg:px-8">
        <form onSubmit={onSubmit} className="space-y-5">
          <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
            Checkout demo
          </p>
          <h1 className="font-serif text-5xl text-forest">I tuoi dati</h1>
          <p className="text-sm text-muted">
            Pagamento simulato: nessun addebito. In produzione useremo Stripe
            Checkout.
          </p>
          <label className="block text-sm">
            Nome e cognome
            <input
              required
              name="name"
              className="mt-1 w-full border border-line bg-ivory px-3 py-3"
            />
          </label>
          <label className="block text-sm">
            Email
            <input
              required
              type="email"
              name="email"
              className="mt-1 w-full border border-line bg-ivory px-3 py-3"
            />
          </label>
          <label className="block text-sm">
            Telefono
            <input
              required
              name="phone"
              className="mt-1 w-full border border-line bg-ivory px-3 py-3"
            />
          </label>
          <fieldset className="space-y-2">
            <legend className="text-sm">Consegna</legend>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={method === "pickup"}
                onChange={() => setMethod("pickup")}
              />
              Ritiro in azienda · {company.address}, {company.city} · gratuito
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={method === "ship"}
                onChange={() => setMethod("ship")}
              />
              Spedizione Italia · {subtotalCents >= FREE_SHIPPING ? "gratuita" : "€ 24,00"}
            </label>
          </fieldset>
          {method === "ship" && (
            <label className="block text-sm">
              Indirizzo
              <textarea
                required
                name="address"
                rows={3}
                className="mt-1 w-full border border-line bg-ivory px-3 py-3"
              />
            </label>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-forest py-3.5 text-[11px] tracking-[0.22em] uppercase text-ivory hover:bg-sage disabled:opacity-60"
          >
            {submitting ? "Invio…" : `Conferma ordine · ${formatPrice(total)}`}
          </button>
        </form>

        <aside className="h-fit border border-line p-6">
          <h2 className="font-serif text-2xl text-forest">Ordine</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {lines.map((l) => (
              <li key={l.product.slug} className="flex justify-between gap-4">
                <span>
                  {l.product.shortName} × {l.qty}
                </span>
                <span>{formatPrice(l.lineCents)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex justify-between border-t border-line pt-4 text-forest">
            <span>Totale</span>
            <span>{formatPrice(total)}</span>
          </p>
        </aside>
      </div>
    </div>
  );
}
