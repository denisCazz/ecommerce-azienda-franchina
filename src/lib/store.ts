import "server-only";

import { mkdir, readFile, writeFile } from "fs/promises";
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

const seedOrders: Order[] = [
  {
    id: "FR-8K2M9Q",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    name: "Giulia Ferrero",
    email: "giulia.ferrero@scuderiaalto.it",
    phone: "333 120 4481",
    address: "Via delle Scuderie 14, 10024 Moncalieri TO",
    method: "ship",
    items: [
      { slug: "prestazione", name: "Franchina Prestazione", qty: 8, priceCents: 4490 },
      { slug: "mash-recupero", name: "Franchina Mash Recupero", qty: 4, priceCents: 2790 },
    ],
    subtotalCents: 47080,
    shippingCents: 0,
    totalCents: 47080,
    status: "preparazione",
  },
  {
    id: "FR-3P1C7A",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    name: "Marco Allasia",
    email: "marco.allasia@gmail.com",
    phone: "347 889 1022",
    method: "pickup",
    items: [
      { slug: "equilibrio", name: "Franchina Equilibrio", qty: 2, priceCents: 2990 },
      { slug: "avena-nera", name: "Avena Nera Carmagnola", qty: 3, priceCents: 1690 },
    ],
    subtotalCents: 11050,
    shippingCents: 0,
    totalCents: 11050,
    status: "nuovo",
  },
  {
    id: "FR-9D4T2L",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    name: "Scuderia La Divisa",
    email: "ordini@ladivisa.it",
    phone: "011 971 2201",
    address: "Strada Poirino 8, 10022 Carmagnola TO",
    method: "ship",
    items: [
      { slug: "sport-mix", name: "Franchina Sport Mix", qty: 12, priceCents: 3590 },
      { slug: "fibre-campo", name: "Franchina Fibre Campo", qty: 6, priceCents: 3290 },
    ],
    subtotalCents: 62820,
    shippingCents: 0,
    totalCents: 62820,
    status: "spedito",
  },
];

function emptyStore(): StoreData {
  return { products: defaultProducts, orders: seedOrders };
}

async function ensureStore() {
  await mkdir(path.dirname(STORE_PATH), { recursive: true });
  try {
    await readFile(STORE_PATH, "utf8");
  } catch {
    await writeFile(STORE_PATH, JSON.stringify(emptyStore(), null, 2), "utf8");
  }
}

export async function readStore(): Promise<StoreData> {
  await ensureStore();
  const raw = await readFile(STORE_PATH, "utf8");
  try {
    const parsed = JSON.parse(raw) as StoreData;
    return {
      products: { ...defaultProducts, ...parsed.products },
      orders: parsed.orders ?? [],
    };
  } catch {
    return emptyStore();
  }
}

export async function writeStore(data: StoreData) {
  await mkdir(path.dirname(STORE_PATH), { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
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
  const store = await readStore();
  store.products[slug] = { ...store.products[slug], ...patch };
  await writeStore(store);
  return store.products[slug];
}

export async function addOrder(order: Order) {
  const store = await readStore();
  store.orders.unshift(order);
  for (const item of order.items) {
    const current = store.products[item.slug] ?? {};
    const stock = Math.max(0, (current.stock ?? 36) - item.qty);
    store.products[item.slug] = { ...current, stock };
  }
  await writeStore(store);
  return order;
}

export async function updateOrderStatus(id: string, status: Order["status"]) {
  const store = await readStore();
  const order = store.orders.find((o) => o.id === id);
  if (!order) return null;
  order.status = status;
  await writeStore(store);
  return order;
}
