import type { Metadata } from "next";
import { requirePage } from "@/lib/admin-guard";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { getLiveCatalog } from "@/lib/store";

export const metadata: Metadata = { title: "Prodotti admin" };
export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  await requirePage("admin");
  const products = await getLiveCatalog({ includeHidden: true });

  return (
    <div>
      <p className="text-[11px] tracking-[0.28em] uppercase text-gold">
        Catalogo
      </p>
      <h1 className="font-serif mt-2 text-4xl">Prodotti</h1>
      <p className="mt-3 max-w-2xl text-sm text-ivory/55">
        Modifica prezzo e scorte, nascondi una referenza dal negozio o mettila in
        evidenza in home. Il cambio è immediato sul sito.
      </p>
      <div className="mt-8">
        <ProductsTable products={products} />
      </div>
    </div>
  );
}
