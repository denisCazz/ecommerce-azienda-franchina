import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 pt-40 pb-24 text-center">
      <h1 className="font-serif text-5xl text-forest">Pagina non trovata</h1>
      <Link
        href="/"
        className="mt-8 inline-block text-[11px] tracking-[0.22em] uppercase text-forest underline decoration-wheat underline-offset-4"
      >
        Torna alla home
      </Link>
    </div>
  );
}
