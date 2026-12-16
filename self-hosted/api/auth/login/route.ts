import { NextResponse } from "next/server";
import { getAdminByEmail } from "@/lib/db";
import { createSessionToken, sessionCookie } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";

export async function POST(request: Request) {
  const { email, password } = (await request.json()) as { email?: string; password?: string };
  if (!email || !password) return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  const admin = getAdminByEmail(email);
  if (!admin || !verifyPassword(password, admin.password_hash)) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true, admin: { id: admin.id, name: admin.name, email: admin.email } });
  response.cookies.set(sessionCookie.name, createSessionToken(admin.id), sessionCookie.options);
  return response;
}
