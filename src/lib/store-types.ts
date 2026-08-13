import type { Product } from "@/lib/products";

export type LiveProduct = Product & {
  stock: number;
  active: boolean;
};

export type ProductOverride = {
  priceCents?: number;
  stock?: number;
  active?: boolean;
  featured?: boolean;
};

export type OrderStatus =
  | "nuovo"
  | "preparazione"
  | "spedito"
  | "ritirato"
  | "annullato";

export type OrderItem = {
  slug: string;
  name: string;
  qty: number;
  priceCents: number;
};

export type Order = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  method: "pickup" | "ship";
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  status: OrderStatus;
};

export type StoreData = {
  products: Record<string, ProductOverride>;
  orders: Order[];
};

export const ORDER_STATUSES: { id: OrderStatus; label: string }[] = [
  { id: "nuovo", label: "Nuovo" },
  { id: "preparazione", label: "In preparazione" },
  { id: "spedito", label: "Spedito" },
  { id: "ritirato", label: "Ritirato" },
  { id: "annullato", label: "Annullato" },
];
