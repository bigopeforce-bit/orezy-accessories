import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { deleteCategory, saveCategory } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Props) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = (await request.json()) as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  if (!name) return NextResponse.json({ error: "Category name is required" }, { status: 400 });
  return NextResponse.json(saveCategory({
    id: Number(id),
    name,
    slug: body.slug ? String(body.slug) : undefined,
    description: String(body.description ?? ""),
    image: String(body.image ?? ""),
    active: body.active === false ? 0 : 1,
  }));
}

export async function DELETE(_request: Request, { params }: Props) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  deleteCategory(Number(id));
  return NextResponse.json({ ok: true });
}
