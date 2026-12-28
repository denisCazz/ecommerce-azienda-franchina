import "server-only";

import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";
import { products, type Product } from "@/lib/products";
import type { LiveProduct, Order, ProductOverride, StoreData } from "@/lib/store-types";

const STORE_PATH = path.join(process.cwd(), "data", "store.json");

const defaultProducts: Record<string, ProductOverride> = Object.fromEntries(
  products.map((p) => [
    p.slug,
    {
      priceCents: p.priceCents,
      stock: p.slug === "prestazione" ? 8 : p.slug === "balancer-oro" ? 12 : 36,
      active: true,
      featured: Boolean(p.featured),
    },
  ]),
);

// Le modifiche passano una alla volta: due ordini insieme leggerebbero lo stesso file e uno dei due sparirebbe.
// Vale per un solo processo, com'è oggi il deploy.
const globalForStore = globalThis as unknown as { storeQueue?: Promise<unknown> };

function exclusive<T>(work: () => Promise<T>): Promise<T> {
  const run = (globalForStore.storeQueue ?? Promise.resolve()).then(work, work);
  globalForStore.storeQueue = run.catch(() => {});
  return run;
}

// Solo un file che non c'è ancora vale "negozio vuoto". Uno illeggibile deve fermare tutto:
// ripartire da zero cancellerebbe gli ordini alla prima scrittura.
export async function readStore(): Promise<StoreData> {
  let raw: string;
  try {
    raw = await readFile(STORE_PATH, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { products: { ...defaultProducts }, orders: [] };
  }
  let parsed: StoreData;
  try {
    parsed = JSON.parse(raw) as StoreData;
  } catch {
    throw new Error(`Archivio del negozio illeggibile: ${STORE_PATH}`);
  }
  return {
    products: { ...defaultProducts, ...parsed.products },
    orders: parsed.orders ?? [],
  };
}

// Scrive a parte e poi sostituisce: chi legge non trova mai un file a metà.
async function writeStore(data: StoreData) {
  await mkdir(path.dirname(STORE_PATH), { recursive: true });
  const tmp = `${STORE_PATH}.tmp`;
  await writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await rename(tmp, STORE_PATH);
}

export function mergeProduct(product: Product, override?: ProductOverride): LiveProduct {
  return {
    ...product,
    priceCents: override?.priceCents ?? product.priceCents,
    featured: override?.featured ?? product.featured,
    stock: override?.stock ?? 36,
    active: override?.active ?? true,
  };
}

export async function getLiveCatalog(options?: { includeHidden?: boolean }) {
  const store = await readStore();
  const list = products.map((p) => mergeProduct(p, store.products[p.slug]));
  if (options?.includeHidden) return list;
  return list.filter((p) => p.active);
}

export async function getLiveProduct(slug: string, options?: { includeHidden?: boolean }) {
  const catalog = await getLiveCatalog(options);
  return catalog.find((p) => p.slug === slug);
}

export async function updateProduct(slug: string, patch: ProductOverride) {
  return exclusive(async () => {
    const store = await readStore();
    store.products[slug] = { ...store.products[slug], ...patch };
    await writeStore(store);
    return store.products[slug];
  });
}

// Torna null se nel frattempo la scorta è finita.
export async function addOrder(order: Order) {
  return exclusive(async () => {
    const store = await readStore();
    for (const item of order.items) {
      const current = store.products[item.slug] ?? {};
      const stock = (current.stock ?? 36) - item.qty;
      if (stock < 0) return null;
      store.products[item.slug] = { ...current, stock };
    }
    store.orders.unshift(order);
    await writeStore(store);
    return order;
  });
}

export async function updateOrderStatus(id: string, status: Order["status"]) {
  return exclusive(async () => {
    const store = await readStore();
    const order = store.orders.find((o) => o.id === id);
    if (!order) return null;
    order.status = status;
    await writeStore(store);
    return order;
  });
}
