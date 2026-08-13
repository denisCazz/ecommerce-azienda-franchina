import Link from "next/link";
import { company } from "@/lib/company";
import { categories } from "@/lib/products";

export function Footer() {
  return (
    <footer className="bg-deep text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <p className="text-[10px] tracking-[0.35em] uppercase text-gold">
            Società Agricola
          </p>
          <p className="font-serif mt-2 text-4xl">Franchina</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70">
            Azienda 4.0 ecosostenibile a Carmagnola. Cereali coltivati, mappati e
            stoccati in Piemonte, trasformati in mangimi per cavalli al livello
            dei grandi nomi europei — Cavalor, Pavo, St. Hippolyt — con filiera
            corta e tracciabilità di ogni chicco.
          </p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-gold">
            Catalogo
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/75">
            {categories
              .filter((c) => c.id !== "tutti")
              .map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/negozio?categoria=${c.id}`}
                    className="hover:text-ivory"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-gold">
            Azienda
          </p>
          <address className="mt-4 space-y-2 text-sm not-italic text-ivory/75">
            <p>{company.legalName}</p>
            <p>
              {company.address}
              <br />
              {company.city}
            </p>
            <p>
              <a href={company.phoneHref} className="hover:text-ivory">
                {company.phone}
              </a>
            </p>
            <p>{company.hours}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-ivory/45 sm:flex-row sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {company.legalName}. Demo e-commerce.</p>
          <p>
            Prezzi IVA inclusa · Ritiro in azienda o consegna in Italia ·{" "}
            <Link href="/admin/login" className="hover:text-ivory/70">
              Area riservata
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
