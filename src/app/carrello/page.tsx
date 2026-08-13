"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING = 15000;

export default function CartPage() {
  const { lines, setQty, remove, subtotalCents, hydrated } = useCart();
  const shipping =
    subtotalCents === 0 || subtotalCents >= FREE_SHIPPING ? 0 : 2400;
  const total = subtotalCents + shipping;

  return (
    <div className="pt-28">
      <div className="mx-auto max-w-5xl px-5 py-12 lg:px-8">
        <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
          Ordine
        </p>
        <h1 className="font-serif mt-2 text-5xl text-forest">Carrello</h1>

        {!hydrated ? (
          <p className="mt-10 text-muted">Caricamento…</p>
        ) : lines.length === 0 ? (
          <div className="mt-12 border border-line p-12 text-center">
            <p className="text-muted">Il carrello è vuoto.</p>
            <Link
              href="/negozio"
              className="mt-6 inline-block bg-forest px-8 py-3 text-[11px] tracking-[0.22em] uppercase text-ivory"
            >
              Vai al negozio
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
            <ul className="divide-y divide-line border-y border-line">
              {lines.map(({ product, qty, lineCents }) => (
                <li key={product.slug} className="flex gap-4 py-6">
                  <div className="relative h-28 w-20 shrink-0 bg-deep">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/prodotto/${product.slug}`}
                      className="font-serif text-2xl text-forest"
                    >
                      {product.shortName}
                    </Link>
                    <p className="text-sm text-muted">
                      Sacco {product.weightKg} kg
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          className="h-9 w-9"
                          onClick={() => setQty(product.slug, qty - 1)}
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm">{qty}</span>
                        <button
                          type="button"
                          className="h-9 w-9"
                          onClick={() => setQty(product.slug, qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-forest">{formatPrice(lineCents)}</p>
                        <button
                          type="button"
                          onClick={() => remove(product.slug)}
                          className="text-xs text-muted underline"
                        >
                          Rimuovi
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit border border-line p-6">
              <h2 className="font-serif text-2xl text-forest">Riepilogo</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotale</dt>
                  <dd>{formatPrice(subtotalCents)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Spedizione Italia</dt>
                  <dd>
                    {shipping === 0 ? "Inclusa / ritiro" : formatPrice(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-base text-forest">
                  <dt>Totale</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-muted">
                Spedizione gratuita da {formatPrice(FREE_SHIPPING)}. Ritiro in
                azienda sempre gratuito.
              </p>
              <Link
                href="/checkout"
                className="mt-6 block bg-forest py-3.5 text-center text-[11px] tracking-[0.22em] uppercase text-ivory hover:bg-sage"
              >
                Procedi al checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
