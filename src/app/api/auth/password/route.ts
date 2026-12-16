import { NextResponse } from "next/server";
import { getSessionAdmin } from "@/lib/auth";
import { updateAdminPassword } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { getAdminByEmail } from "@/lib/db";

export async function POST(request: Request) {
  const admin = await getSessionAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { current, next } = (await request.json()) as { current?: string; next?: string };
  if (!current || !next || next.length < 8) {
    return NextResponse.json({ error: "Enter your current password and a new password of at least 8 characters" }, { status: 400 });
  }
  const record = getAdminByEmail(admin.email);
  if (!record || !verifyPassword(current, record.password_hash)) {
    return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
  }
  updateAdminPassword(admin.id, hashPassword(next));
  return NextResponse.json({ ok: true });
}
