import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPerKg, formatPrice } from "@/lib/format";
import { categoryLabels } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/prodotto/${product.slug}`}
      className="group flex flex-col bg-ivory"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-deep">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 bg-ivory/90 px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase text-forest">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 border border-t-0 border-line px-4 py-4">
        <p className="text-[10px] tracking-[0.22em] uppercase text-muted">
          {categoryLabels[product.category]}
          {product.level ? ` · Livello ${product.level}` : ""} · {product.weightKg} kg
        </p>
        <h3 className="font-serif text-2xl leading-tight text-forest">
          {product.shortName}
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{product.subtitle}</p>
        <p className="mt-auto pt-3 text-sm text-forest">
          <span className="font-medium">{formatPrice(product.priceCents)}</span>
          <span className="ml-2 text-muted">
            {formatPerKg(product.priceCents, product.weightKg)}
          </span>
        </p>
      </div>
    </Link>
  );
}
