import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { deleteProduct, getProductById, saveProduct, type ProductInput } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Props) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const product = getProductById(Number(id));
  return product ? NextResponse.json(product) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PUT(request: Request, { params }: Props) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = (await request.json()) as Record<string, unknown>;
  const arr = (v: unknown) => Array.isArray(v) ? v.map(String) : typeof v === "string" && v.trim() ? v.split(",").map((s) => s.trim()).filter(Boolean) : [];
  const existing = getProductById(Number(id));
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const input: ProductInput = {
    id: existing.id,
    name: String(body.name ?? existing.name),
    description: String(body.description ?? existing.description),
    price: Number(body.price ?? existing.price),
    compare_at_price: body.compare_at_price ? Number(body.compare_at_price) : null,
    category_id: body.category_id ? Number(body.category_id) : null,
    images: body.images !== undefined ? arr(body.images) : existing.images,
    colors: body.colors !== undefined ? arr(body.colors) : existing.colors,
    sizes: body.sizes !== undefined ? arr(body.sizes) : existing.sizes,
    stock: Number(body.stock ?? existing.stock),
    is_new: body.is_new === true || body.is_new === 1 || body.is_new === "on",
    is_bestseller: body.is_bestseller === true || body.is_bestseller === 1 || body.is_bestseller === "on",
    active: body.active !== false && body.active !== 0 && body.active !== "off",
  };
  return NextResponse.json(saveProduct(input));
}

export async function DELETE(_request: Request, { params }: Props) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  deleteProduct(Number(id));
  return NextResponse.json({ ok: true });
}
