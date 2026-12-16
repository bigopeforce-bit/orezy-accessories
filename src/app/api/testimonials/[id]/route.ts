import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { deleteTestimonial, saveTestimonial } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Props) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = (await request.json()) as Record<string, unknown>;
  return NextResponse.json(saveTestimonial({
    id: Number(id), name: String(body.name ?? ""), quote: String(body.quote ?? ""),
    role: String(body.role ?? ""), avatar: String(body.avatar ?? ""), active: body.active === false ? 0 : 1,
  }));
}

export async function DELETE(_request: Request, { params }: Props) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  deleteTestimonial(Number(id));
  return NextResponse.json({ ok: true });
}
