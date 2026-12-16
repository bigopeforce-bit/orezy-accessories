import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { getSettings, saveSettings } from "@/lib/db";
import type { SiteSettings } from "@/lib/types";

export async function GET() {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(getSettings());
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as SiteSettings;
  if (!body?.brand || !body?.contact) return NextResponse.json({ error: "Invalid settings" }, { status: 400 });
  saveSettings(body);
  return NextResponse.json({ ok: true });
}
