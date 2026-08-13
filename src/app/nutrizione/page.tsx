import type { Metadata } from "next";
import Link from "next/link";
import { energyLevels, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Guida alla nutrizione",
  description:
    "Come scegliere il mangime Franchina: cinque livelli energetici sul modello Cavalor e Pavo.",
};

export default function NutritionPage() {
  return (
    <div className="pt-28">
      <div className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
        <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
          Metodo
        </p>
        <h1 className="font-serif mt-2 text-5xl text-forest sm:text-6xl">
          Non un mangime. Un livello.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          I cataloghi di riferimento — Cavalor, Pavo, St. Hippolyt, Spillers,
          Saracen — non vendono “mangime per cavalli”. Vendono razioni per un
          carico di lavoro. Franchina fa lo stesso, con i cereali di Carmagnola.
        </p>

        <div className="mt-14 space-y-10">
          {energyLevels.map((level) => {
            const match = products.filter((p) => p.level === level.level);
            return (
              <article
                key={level.level}
                className="grid gap-6 border-t border-line pt-8 md:grid-cols-[140px_1fr]"
              >
                <p className="font-serif text-6xl text-wheat">{level.level}</p>
                <div>
                  <h2 className="font-serif text-3xl text-forest">
                    {level.title}
                  </h2>
                  <p className="mt-1 text-xs tracking-[0.2em] uppercase text-muted">
                    {level.work}
                  </p>
                  <p className="mt-4 leading-relaxed text-muted">
                    {level.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {match.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/prodotto/${p.slug}`}
                        className="border border-line px-3 py-1.5 text-sm text-forest hover:border-forest"
                      >
                        {p.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-16 grid gap-8 border border-line p-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl text-forest">Regole d’oro</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Foraggio sempre prima del concentrato, almeno 1,5% del peso vivo.</li>
              <li>Acqua pulita a volontà. Sale in blocco o elettroliti dopo il sudore.</li>
              <li>Cambi di dieta in 7–10 giorni, mescolando vecchio e nuovo.</li>
              <li>Più pasti piccoli, mai un unico sacco nel truogolo.</li>
              <li>Cavalli metabolici: partire da Equilibrio o Balancer Oro, col veterinario.</li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-forest">
              Perché soffiato ed estruso
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              L’amido crudo è poco digeribile nell’intestino tenue del cavallo e
              fermenta nel cieco: coliche, ulcere, acidosi. Cavalor lo chiama
              “smart starch”: soffiando ed estrudendo i cereali Franchina si
              gelatinizza fino al 90% dell’amido. Più energia da meno chili, meno
              rischio. È questo, non il marketing, che definisce un mangime di
              alta gamma.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
