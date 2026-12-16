import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { listCategories, reorderCategories, saveCategory } from "@/lib/db";

export async function GET() {
  return NextResponse.json(listCategories());
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  if (!name) return NextResponse.json({ error: "Category name is required" }, { status: 400 });
  return NextResponse.json(saveCategory({
    name,
    slug: body.slug ? String(body.slug) : undefined,
    description: String(body.description ?? ""),
    image: String(body.image ?? ""),
    active: body.active === false ? 0 : 1,
  }), { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as { ids?: number[] };
  if (Array.isArray(body.ids)) reorderCategories(body.ids.map(Number));
  return NextResponse.json({ ok: true });
}
