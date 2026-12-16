import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { listTestimonials, saveTestimonial } from "@/lib/db";

export async function GET() {
  return NextResponse.json(listTestimonials(true));
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  if (!body.name || !body.quote) return NextResponse.json({ error: "Name and quote are required" }, { status: 400 });
  return NextResponse.json(saveTestimonial({
    name: String(body.name), quote: String(body.quote), role: String(body.role ?? ""),
    avatar: String(body.avatar ?? ""), active: body.active === false ? 0 : 1,
  }), { status: 201 });
}
