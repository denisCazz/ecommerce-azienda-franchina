import type { Metadata } from "next";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contatto",
  description: "Contatta Società Agricola Franchina per ordini e consulenza nutrizionale.",
};

export default function ContactPage() {
  return (
    <div className="pt-28">
      <div className="mx-auto grid max-w-5xl gap-16 px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
            Scuderia e privato
          </p>
          <h1 className="font-serif mt-2 text-5xl text-forest">Parliamone</h1>
          <p className="mt-6 leading-relaxed text-muted">
            Ordini pallet, razioni su misura, ritiro in sede. Per le scuderie
            prepariamo listini e lotti dedicati.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Telefono
              </dt>
              <dd className="mt-1">
                <a href={company.phoneHref} className="text-forest">
                  {company.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Email
              </dt>
              <dd className="mt-1">{company.email}</dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Sede
              </dt>
              <dd className="mt-1">
                {company.legalName}
                <br />
                {company.address}
                <br />
                {company.city}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Orari
              </dt>
              <dd className="mt-1">{company.hours}</dd>
            </div>
          </dl>
        </div>
        <form className="space-y-4 border border-line p-6">
          <label className="block text-sm">
            Nome
            <input className="mt-1 w-full border border-line bg-ivory px-3 py-3" />
          </label>
          <label className="block text-sm">
            Email
            <input type="email" className="mt-1 w-full border border-line bg-ivory px-3 py-3" />
          </label>
          <label className="block text-sm">
            Messaggio
            <textarea rows={5} className="mt-1 w-full border border-line bg-ivory px-3 py-3" />
          </label>
          <p className="text-xs text-muted">
            Form dimostrativo: in produzione colleghiamo Resend o una casella
            aziendale.
          </p>
          <button
            type="button"
            className="w-full bg-forest py-3.5 text-[11px] tracking-[0.22em] uppercase text-ivory"
          >
            Invia (demo)
          </button>
        </form>
      </div>
    </div>
  );
}
