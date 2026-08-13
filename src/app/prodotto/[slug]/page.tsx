import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { FeedingCalculator } from "@/components/FeedingCalculator";
import { ProductCard } from "@/components/ProductCard";
import { formatPerKg, formatPrice } from "@/lib/format";
import { categoryLabels } from "@/lib/products";
import { getLiveCatalog, getLiveProduct } from "@/lib/store";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getLiveProduct(slug);
  if (!product) return { title: "Prodotto" };
  return {
    title: product.name,
    description: product.subtitle,
  };
}

const analysisRows = [
  { key: "energyUfc", label: "Energia (UFC)", unit: "" },
  { key: "protein", label: "Proteina grezza", unit: "%" },
  { key: "fat", label: "Grassi grezzi", unit: "%" },
  { key: "fibre", label: "Fibra grezza", unit: "%" },
  { key: "ash", label: "Ceneri", unit: "%" },
  { key: "sugar", label: "Zuccheri", unit: "%" },
  { key: "starch", label: "Amido", unit: "%" },
  { key: "calcium", label: "Calcio", unit: "%" },
  { key: "phosphorus", label: "Fosforo", unit: "%" },
  { key: "magnesium", label: "Magnesio", unit: "%" },
  { key: "vitE", label: "Vitamina E", unit: " mg/kg" },
] as const;

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getLiveProduct(slug);
  if (!product) notFound();
  const catalog = await getLiveCatalog();
  const related = catalog
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => {
      const cat = Number(b.category === product.category) - Number(a.category === product.category);
      if (cat !== 0) return cat;
      return Number(b.level === product.level) - Number(a.level === product.level);
    })
    .slice(0, 3);

  return (
    <div className="pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 lg:grid-cols-2 lg:px-8">
        <div className="relative aspect-[3/4] bg-deep lg:sticky lg:top-28 lg:self-start">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-wheat">
            {categoryLabels[product.category]} · {product.form}
            {product.level ? ` · Livello ${product.level}` : ""}
          </p>
          <h1 className="font-serif mt-3 text-5xl text-forest">{product.name}</h1>
          <p className="mt-3 text-lg text-muted">{product.subtitle}</p>
          <p className="mt-6 text-3xl text-forest">
            {formatPrice(product.priceCents)}
            <span className="ml-3 text-base text-muted">
              sacco {product.weightKg} kg · {formatPerKg(product.priceCents, product.weightKg)}
            </span>
          </p>
          <p className="mt-2 text-xs text-muted">
            IVA inclusa · {product.stock > 0 ? `${product.stock} sacchi disponibili` : "Esaurito"}
          </p>

          {product.stock > 0 ? (
            <AddToCartButton slug={product.slug} className="mt-8" />
          ) : (
            <p className="mt-8 border border-line px-4 py-3 text-sm text-muted">
              Prodotto al momento non disponibile.
            </p>
          )}

          <p className="mt-8 leading-relaxed text-muted">{product.description}</p>

          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="border border-line px-4 py-3 text-sm text-forest"
              >
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <h2 className="font-serif text-2xl text-forest">Ideale per</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {product.suitedFor.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <FeedingCalculator product={product} />
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="font-serif text-3xl text-forest">Analisi</h2>
          <table className="mt-6 w-full text-sm">
            <tbody>
              {analysisRows.map((row) => (
                <tr key={row.key} className="border-b border-line">
                  <td className="py-2.5 text-muted">{row.label}</td>
                  <td className="py-2.5 text-right text-forest">
                    {product.analysis[row.key]}
                    {row.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-forest">Ingredienti</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            {product.ingredients.join(", ")}.
          </p>
          <p className="mt-6 text-xs text-muted">
            Composizione indicativa per la demo. I lotti reali riportano
            etichetta FEED e numero di lotto Franchina.
          </p>
        </div>
      </div>

      <section className="border-t border-line bg-cream/40 py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-3xl text-forest">Abbinalo con</h2>
            <Link
              href="/negozio"
              className="text-[11px] tracking-[0.2em] uppercase text-forest underline decoration-wheat underline-offset-4"
            >
              Catalogo
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
