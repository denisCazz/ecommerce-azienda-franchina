import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";
import { getLiveCatalog } from "@/lib/store";

export const metadata: Metadata = {
  title: "Negozio",
  description:
    "Catalogo mangimi Franchina: quotidiano, sport, riproduzione, mash e cereali di Carmagnola.",
};

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; livello?: string }>;
}) {
  const params = await searchParams;
  const catalog = await getLiveCatalog();

  return (
    <div className="pt-28">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <p className="text-[11px] tracking-[0.28em] uppercase text-wheat">
          Catalogo
        </p>
        <h1 className="font-serif mt-2 text-5xl text-forest">Mangimi</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Formulazioni allineate ai riferimenti europei di alta gamma. Prezzi IVA
          inclusa. Sacco da 15 o 20 kg, ritiro in azienda o consegna.
        </p>
        <div className="mt-10">
          <ShopCatalog
            products={catalog}
            initialCategoria={params.categoria}
            initialLivello={params.livello}
          />
        </div>
      </div>
    </div>
  );
}
