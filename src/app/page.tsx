import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { company } from "@/lib/company";
import { energyLevels } from "@/lib/products";
import { getLiveCatalog } from "@/lib/store";

export const dynamic = "force-dynamic";

const pillars = [
  {
    title: "Cereali nostri",
    text: "Coltivati, mappati e stoccati a Carmagnola. Non compriamo “qualcosa di simile”: partiamo dal chicco.",
  },
  {
    title: "Azienda 4.0",
    text: "Semine di precisione, irrigazione misurata, oltre 11 anni di energia da fonti rinnovabili.",
  },
  {
    title: "Nutrizione da élite",
    text: "Cereali soffiato-estrusi, pre/pro/postbiotici, chelati: lo stesso standard di Cavalor, Pavo, St. Hippolyt.",
  },
];

export default async function HomePage() {
  const catalog = await getLiveCatalog();
  const featured = catalog.filter((p) => p.featured);

  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden bg-deep">
        <Image
          src="/images/hero-horse.png"
          alt="Cavallo sportivo nei campi di Carmagnola"
          fill
          priority
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/45 to-deep/20" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-32 lg:px-8">
          <p className="text-[11px] tracking-[0.42em] uppercase text-gold">
            Carmagnola · Piemonte · Filiera corta
          </p>
          <h1 className="font-serif mt-4 max-w-4xl text-5xl leading-[0.95] text-ivory sm:text-7xl lg:text-8xl">
            Nutrizione da campioni.
            <span className="block text-gold">Cereali nati qui.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {company.legalName} porta in scuderia mangimi per cavalli al livello
            dei grandi marchi europei, con una differenza: coltiviamo e stocchiamo
            noi ogni chicco.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/negozio"
              className="bg-wheat px-8 py-3.5 text-[11px] tracking-[0.24em] uppercase text-deep hover:bg-gold"
            >
              Scopri il catalogo
            </Link>
            <Link
              href="/nutrizione"
              className="border border-ivory/40 px-8 py-3.5 text-[11px] tracking-[0.24em] uppercase text-ivory hover:border-gold hover:text-gold"
            >
              Trova il livello
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-3 lg:px-8">
          {pillars.map((p) => (
            <div key={p.title}>
              <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
                {p.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
              Linea sport
            </p>
            <h2 className="font-serif mt-2 text-4xl text-forest sm:text-5xl">
              I cinque livelli
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Lo stesso principio dei cataloghi Cavalor e Pavo: non un mangime
              “per tutti”, ma una scala di energia da pensione a CSI.
            </p>
          </div>
          <Link
            href="/nutrizione"
            className="text-[11px] tracking-[0.22em] uppercase text-forest underline decoration-wheat underline-offset-4"
          >
            Guida alla razione
          </Link>
        </div>
        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
          {energyLevels.map((level) => (
            <Link
              key={level.level}
              href={`/negozio?livello=${level.level}`}
              className="bg-ivory p-6 transition hover:bg-cream"
            >
              <p className="text-[10px] tracking-[0.3em] uppercase text-wheat">
                Livello {level.level}
              </p>
              <h3 className="font-serif mt-3 text-2xl text-forest">
                {level.title}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-widest text-muted">
                {level.work}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {level.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-cream/50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-4xl text-forest sm:text-5xl">
              In evidenza
            </h2>
            <Link
              href="/negozio"
              className="text-[11px] tracking-[0.22em] uppercase text-forest underline decoration-wheat underline-offset-4"
            >
              Tutto il catalogo
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 6).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/farm-fields.png"
              alt="Campi e silos Franchina a Carmagnola"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
              L’azienda
            </p>
            <h2 className="font-serif mt-3 text-4xl text-ivory sm:text-5xl">
              Dal silo al box, senza intermediari di qualità.
            </h2>
            <p className="mt-6 text-ivory/75 leading-relaxed">
              Leader nello stoccaggio cereali del Nord Italia, meccanizzazione di
              precisione, mappatura dei fondi, irrigazione misurata. I mangimi
              Franchina nascono da questa ossessione per il chicco: umidità,
              peso ettolitrico, pulizia, tracciabilità di lotto.
            </p>
            <p className="mt-4 text-ivory/75 leading-relaxed">
              {catalog.length} referenze, pensate per scuderie che oggi comprano
              Cavalor, Pavo o St. Hippolyt e vogliono lo stesso rigor scientifico
              — con i cereali del Piemonte.
            </p>
            <Link
              href="/azienda"
              className="mt-8 inline-block border border-gold/50 px-8 py-3.5 text-[11px] tracking-[0.24em] uppercase text-gold hover:bg-gold hover:text-deep"
            >
              Visita Carmagnola
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
