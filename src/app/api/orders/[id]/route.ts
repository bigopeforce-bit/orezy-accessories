import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { deleteOrder, setOrderStatus } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

async function guard() {
  return (await isAdminRequest());
}

export async function PATCH(request: Request, { params }: Props) {
  if (!(await guard())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { status } = (await request.json()) as { status?: string };
  const allowed = ["pending", "confirmed", "processing", "shipped", "delivered", "completed", "cancelled"];
  if (!status || !allowed.includes(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  setOrderStatus(Number(id), status);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Props) {
  if (!(await guard())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  deleteOrder(Number(id));
  return NextResponse.json({ ok: true });
}
