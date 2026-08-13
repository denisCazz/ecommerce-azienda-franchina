import { NextResponse } from "next/server";
import { getLiveCatalog } from "@/lib/store";

export async function GET() {
  const products = await getLiveCatalog();
  return NextResponse.json({ products });
}
