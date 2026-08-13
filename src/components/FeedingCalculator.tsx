"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/products";

export function FeedingCalculator({ product }: { product: Product }) {
  const [weight, setWeight] = useState(550);

  const ration = useMemo(() => {
    const min = ((product.feedMinG * weight) / 100 / 1000);
    const max = ((product.feedMaxG * weight) / 100 / 1000);
    const forage = (weight * 0.015);
    return { min, max, forage };
  }, [product, weight]);

  return (
    <div className="border border-line bg-cream/40 p-6">
      <p className="text-[11px] tracking-[0.22em] uppercase text-muted">
        Calcolo razione
      </p>
      <h3 className="font-serif mt-1 text-2xl text-forest">
        Quanti chili al giorno?
      </h3>
      <label className="mt-5 block text-sm text-muted">
        Peso vivo del cavallo: <span className="text-forest">{weight} kg</span>
      </label>
      <input
        type="range"
        min={250}
        max={700}
        step={10}
        value={weight}
        onChange={(e) => setWeight(Number(e.target.value))}
        className="mt-3 w-full accent-forest"
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-[10px] tracking-[0.18em] uppercase text-muted">Minimo</p>
          <p className="font-serif text-3xl text-forest">
            {ration.min.toFixed(1)} kg
          </p>
        </div>
        <div>
          <p className="text-[10px] tracking-[0.18em] uppercase text-muted">Massimo</p>
          <p className="font-serif text-3xl text-forest">
            {ration.max.toFixed(1)} kg
          </p>
        </div>
        <div>
          <p className="text-[10px] tracking-[0.18em] uppercase text-muted">
            Foraggio min.
          </p>
          <p className="font-serif text-3xl text-forest">
            {ration.forage.toFixed(1)} kg
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Indicazioni sul modello Cavalor: {product.feedMinG}–{product.feedMaxG} g
        ogni 100 kg di peso vivo, suddivisi in più pasti dopo il foraggio. Acqua
        sempre a disposizione. Ogni transizione va fatta in 7–10 giorni.
      </p>
    </div>
  );
}
