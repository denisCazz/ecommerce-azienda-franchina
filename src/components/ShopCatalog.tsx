"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { categories, type Category, type Product } from "@/lib/products";

type Props = {
  products: Product[];
  initialCategoria?: string;
  initialLivello?: string;
};

export function ShopCatalog({ products, initialCategoria, initialLivello }: Props) {
  const [categoria, setCategoria] = useState<Category | "tutti">(
    (categories.some((c) => c.id === initialCategoria)
      ? initialCategoria
      : "tutti") as Category | "tutti",
  );
  const [livello, setLivello] = useState<string>(initialLivello ?? "tutti");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catOk = categoria === "tutti" || p.category === categoria;
      const lvlOk =
        livello === "tutti" || (p.level !== null && String(p.level) === livello);
      return catOk && lvlOk;
    });
  }, [categoria, livello, products]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategoria(c.id)}
              className={`px-4 py-2 text-[11px] tracking-[0.16em] uppercase ${
                categoria === c.id
                  ? "bg-forest text-ivory"
                  : "border border-line text-forest hover:border-forest"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <label className="text-sm text-muted">
          Livello energetico{" "}
          <select
            value={livello}
            onChange={(e) => setLivello(e.target.value)}
            className="ml-2 border border-line bg-ivory px-3 py-2 text-forest"
          >
            <option value="tutti">Tutti</option>
            <option value="1">1 · Equilibrio</option>
            <option value="2">2 · Struttura</option>
            <option value="3">3 · Sport</option>
            <option value="4">4 · Endurance</option>
            <option value="5">5 · Prestazione</option>
          </select>
        </label>
      </div>

      <p className="mt-8 text-sm text-muted">
        {filtered.length}{" "}
        {filtered.length === 1 ? "referenza" : "referenze"}
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="py-16 text-center text-muted">
          Nessun prodotto per questi filtri.
        </p>
      )}
    </div>
  );
}
