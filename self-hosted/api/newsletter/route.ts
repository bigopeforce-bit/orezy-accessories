import { NextResponse } from "next/server";
import { addNewsletter } from "@/lib/db";

export async function POST(request: Request) {
  const { email } = (await request.json()) as { email?: string };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "A valid email address is required" }, { status: 400 });
  }
  addNewsletter(email);
  return NextResponse.json({ ok: true });
}
