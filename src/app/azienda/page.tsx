import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Azienda",
  description:
    "Società Agricola Franchina a Carmagnola: azienda 4.0, stoccaggio cereali, mangimi equini di alta gamma.",
};

const facts = [
  {
    title: "4.0 ecosostenibile",
    text: "Oltre 11 anni di energia da fonti rinnovabili. Meccanizzazione all’avanguardia per semine e lavorazioni di precisione.",
  },
  {
    title: "Mappatura dei fondi",
    text: "Ogni particella è cartografata. L’irrigazione è misurata, non approssimata. Il chicco sa da dove viene.",
  },
  {
    title: "Stoccaggio da leader",
    text: "Chi ci conosce in Piemonte ci chiama per i silos. Umidità, pulizia, lotti: la stessa disciplina passa nei sacchi da scuderia.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <div className="relative h-[50vh] min-h-[360px] bg-deep">
        <Image
          src="/images/farm-fields.png"
          alt="Campi Franchina, Carmagnola"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-deep/45" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 lg:px-8">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
            Carmagnola · TO
          </p>
          <h1 className="font-serif mt-2 max-w-3xl text-5xl text-ivory sm:text-6xl">
            {company.legalName}
          </h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="font-serif text-4xl text-forest">
            Dalla terra al mangime, senza perdere il chicco.
          </h2>
          <p className="mt-6 leading-relaxed text-muted">
            Non siamo un blender industriale che compra materie prime anonime.
            Siamo un’azienda agricola: coltiviamo cereali, legumi e oleaginose,
            li stocchiamo, li selezioniamo. La linea Equine Nutrition nasce da
            questa ossessione — la stessa che i recensori chiamano
            professionalità e cura dei particolari.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Il mercato del mangime da élite è belga, olandese, tedesco, inglese.
            Cavalor, Pavo, St. Hippolyt, Spillers, Saracen. Franchina entra in
            quella conversazione con un vantaggio che loro non hanno: i campi a
            quattro minuti dal silo, in provincia di Torino.
          </p>
        </div>
        <div className="relative aspect-[4/5]">
          <Image
            src="/images/horse-portrait.png"
            alt="Cavallo da sport"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="bg-cream/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 lg:px-8">
          {facts.map((f) => (
            <div key={f.title}>
              <h3 className="font-serif text-2xl text-forest">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <h2 className="font-serif text-3xl text-forest">Vieni in azienda</h2>
        <p className="mt-4 max-w-xl text-muted">
          Ritiro sacchi, visita ai silos, consulenza razione. {company.hours}.
        </p>
        <address className="mt-6 not-italic text-forest">
          {company.address}
          <br />
          {company.city}
          <br />
          <a href={company.phoneHref} className="underline decoration-wheat">
            {company.phone}
          </a>
        </address>
        <div className="mt-8 aspect-[16/9] overflow-hidden border border-line">
          <iframe
            title="Mappa Franchina Carmagnola"
            src="https://maps.google.com/maps?q=Strada%20della%20Divisa%2042%20Carmagnola&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="h-full w-full"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
