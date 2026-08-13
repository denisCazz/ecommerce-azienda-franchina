                             "use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export function AddToCartButton({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <div className="flex items-center border border-line">
        <button
          type="button"
          className="h-12 w-12 text-lg text-forest"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Diminuisci"
        >
          −
        </button>
        <span className="w-8 text-center text-sm">{qty}</span>
        <button
          type="button"
          className="h-12 w-12 text-lg text-forest"
          onClick={() => setQty((q) => q + 1)}
          aria-label="Aumenta"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          add(slug, qty);
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1800);
        }}
        className="h-12 flex-1 bg-forest px-8 text-[11px] tracking-[0.22em] uppercase text-ivory transition hover:bg-sage min-w-[180px]"
      >
        {added ? "Aggiunto al carrello" : "Aggiungi al carrello"}
      </button>
    </div>
  );
}
