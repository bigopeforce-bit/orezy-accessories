import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminById } from "./db";
import type { Admin } from "./types";

const COOKIE_NAME = "orezy_admin_session";
const SECRET = process.env.SESSION_SECRET || "orezy-local-dev-secret-change-in-production";

function sign(payload: string) {
  return crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
}

export function createSessionToken(adminId: number) {
  const payload = Buffer.from(
    JSON.stringify({ id: adminId, exp: Date.now() + 1000 * 60 * 60 * 12 })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string): number | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as { id: number; exp: number };
    if (!data.id || data.exp < Date.now()) return null;
    return data.id;
  } catch {
    return null;
  }
}

export const sessionCookie = {
  name: COOKIE_NAME,
  options: {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  },
};

export async function getSessionAdmin(): Promise<Admin | null> {
  const store = await cookies();
  const id = verifySessionToken(store.get(COOKIE_NAME)?.value);
  return id ? getAdminById(id) ?? null : null;
}

export async function requireAdmin() {
  const admin = await getSessionAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function isAdminRequest() {
  return (await getSessionAdmin()) !== null;
}
