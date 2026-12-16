import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { listProducts, saveProduct, type ProductInput } from "@/lib/db";

export async function GET() {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(listProducts({}, true));
}

function parse(input: Record<string, unknown>): ProductInput {
  const arr = (v: unknown) => Array.isArray(v) ? v.map(String) : typeof v === "string" && v.trim() ? v.split(",").map((s: string) => s.trim()).filter(Boolean) : [];
  return {
    id: typeof input.id === "number" ? input.id : undefined,
    name: String(input.name ?? "").trim(),
    description: String(input.description ?? ""),
    price: Number(input.price) || 0,
    compare_at_price: input.compare_at_price ? Number(input.compare_at_price) : null,
    category_id: input.category_id ? Number(input.category_id) : null,
    images: arr(input.images),
    colors: arr(input.colors),
    sizes: arr(input.sizes),
    stock: Number(input.stock) || 0,
    is_new: input.is_new === true || input.is_new === 1 || input.is_new === "on",
    is_bestseller: input.is_bestseller === true || input.is_bestseller === 1 || input.is_bestseller === "on",
    active: input.active !== false && input.active !== 0 && input.active !== "off",
  };
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  const input = parse(body);
  if (!input.name || input.price <= 0) return NextResponse.json({ error: "Name and a valid price are required" }, { status: 400 });
  return NextResponse.json(saveProduct(input), { status: 201 });
}
