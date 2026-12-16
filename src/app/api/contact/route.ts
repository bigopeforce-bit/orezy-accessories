import { NextResponse } from "next/server";
import { addMessage } from "@/lib/db";

export async function POST(request: Request) {
  const body = (await request.json()) as { name?: string; email?: string; phone?: string; subject?: string; message?: string };
  if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
    return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return NextResponse.json({ error: "Enter a valid email address" }, { status: 400 });
  }
  addMessage({ name: body.name, email: body.email, phone: body.phone, subject: body.subject, message: body.message });
  return NextResponse.json({ ok: true });
}
