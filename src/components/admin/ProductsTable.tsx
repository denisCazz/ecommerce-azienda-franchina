"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { categoryLabels } from "@/lib/products";
import type { LiveProduct } from "@/lib/store-types";

export function ProductsTable({ products }: { products: LiveProduct[] }) {
  const router = useRouter();
  const [saving, setSaving] = useState<string | null>(null);

  async function patch(slug: string, body: Record<string, unknown>) {
    setSaving(slug);
    await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, ...body }),
    });
    setSaving(null);
    router.refresh();
  }

  return (
    <div className="overflow-x-auto border border-ivory/10">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-ivory/5 text-[10px] uppercase tracking-[0.18em] text-ivory/45">
          <tr>
            <th className="px-4 py-3 font-normal">Prodotto</th>
            <th className="px-4 py-3 font-normal">Prezzo €</th>
            <th className="px-4 py-3 font-normal">Scorte</th>
            <th className="px-4 py-3 font-normal">Vetrina</th>
            <th className="px-4 py-3 font-normal">Online</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ivory/10">
          {products.map((product) => (
            <tr key={product.slug} className="align-middle">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-10 shrink-0 overflow-hidden bg-black">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-ivory">{product.shortName}</p>
                    <p className="text-xs text-ivory/40">
                      {categoryLabels[product.category]} · {product.weightKg} kg
                      {saving === product.slug ? " · salvataggio…" : ""}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  defaultValue={(product.priceCents / 100).toFixed(2)}
                  onBlur={(e) => {
                    const cents = Math.round(Number(e.target.value) * 100);
                    if (!Number.isFinite(cents) || cents === product.priceCents) return;
                    void patch(product.slug, { priceCents: cents });
                  }}
                  className="w-24 border border-ivory/15 bg-transparent px-2 py-1.5 text-ivory"
                />
                <p className="mt-1 text-[10px] text-ivory/35">
                  {formatPrice(product.priceCents)}
                </p>
              </td>
              <td className="px-4 py-3">
                <input
                  type="number"
                  min={0}
                  defaultValue={product.stock}
                  onBlur={(e) => {
                    const stock = Math.round(Number(e.target.value));
                    if (!Number.isFinite(stock) || stock === product.stock) return;
                    void patch(product.slug, { stock });
                  }}
                  className={`w-20 border bg-transparent px-2 py-1.5 ${
                    product.stock <= 10
                      ? "border-gold text-gold"
                      : "border-ivory/15 text-ivory"
                  }`}
                />
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    void patch(product.slug, { featured: !product.featured })
                  }
                  className={`text-xs uppercase tracking-widest ${
                    product.featured ? "text-gold" : "text-ivory/35"
                  }`}
                >
                  {product.featured ? "Sì" : "No"}
                </button>
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    void patch(product.slug, { active: !product.active })
                  }
                  className={`text-xs uppercase tracking-widest ${
                    product.active ? "text-moss" : "text-ivory/35"
                  }`}
                >
                  {product.active ? "Pubblicato" : "Nascosto"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
